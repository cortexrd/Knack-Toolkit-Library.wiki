// Sync Keywords URLs to Knack Database
const fs = require('fs');
const https = require('https');
const readline = require('readline');

// Configuration
const TEST_MODE = false;  // Set to false to process all keywords
const TEST_LIMIT = 10;   // Number of keywords to process in test mode

// Pause and wait for user input
function pause(message = 'Press SPACE to continue, or Ctrl+C to cancel...') {
    return new Promise((resolve) => {
        // Check if stdin is a TTY (interactive terminal)
        if (!process.stdin.isTTY) {
            console.log('\n' + message);
            console.log('(Running in non-interactive mode, continuing automatically...)\n');
            resolve();
            return;
        }

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log(`\n${message}`);

        process.stdin.setRawMode(true);
        process.stdin.resume();
        process.stdin.once('data', (key) => {
            process.stdin.setRawMode(false);
            rl.close();

            // Check if Ctrl+C
            if (key[0] === 3) {
                console.log('\n\nProcess cancelled by user.');
                process.exit(0);
            }

            console.log('Continuing...\n');
            resolve();
        });
    });
}

// Read .env file
function loadEnv() {
    const envPath = __dirname + '\\.env';
    const envContent = fs.readFileSync(envPath, 'utf8');
    const config = {};

    envContent.split('\n').forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#')) {
            const [key, ...valueParts] = line.split('=');
            config[key.trim()] = valueParts.join('=').trim();
        }
    });

    return config;
}

const config = loadEnv();

// Extract keywords from Keywords.md
function extractKeywords() {
    const filePath = __dirname + '\\Keywords.md';
    const content = fs.readFileSync(filePath, 'utf8');

    const lines = content.split(/\r?\n/);  // Handle both Unix and Windows line endings
    const headingRegex = /^##\s+(.+)$/;

    function toGitHubAnchor(headingText) {
        return headingText
            .toLowerCase()
            .replace(/\\/g, '')         // Remove backslashes
            .replace(/[=\[\],]/g, '')   // Remove =, [, ], commas
            .replace(/…/g, '')          // Remove ellipsis
            .replace(/[\.!?:;(){}]/g, '') // Remove punctuation
            .replace(/\s+/g, '-')       // Replace spaces with hyphens
            .replace(/\//g, '')         // Remove slashes
            .replace(/-$/, '')          // Remove trailing hyphen
            .replace(/^-/, '');         // Remove leading hyphen
    }

    // Extract URLs from markdown links: [text](url) or <url>
    function extractUrl(text) {
        // Match [text](url) format
        const mdLinkMatch = text.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (mdLinkMatch) return mdLinkMatch[2];

        // Match <url> format
        const angleBracketMatch = text.match(/<([^>]+)>/);
        if (angleBracketMatch) return angleBracketMatch[1];

        return null;
    }

    const keywords = [];
    const baseUrl = 'https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Keywords';

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const headingMatch = line.match(headingRegex);

        if (headingMatch) {
            const heading = headingMatch[1].trim();

            // Only process keyword headings (starting with _)
            if (heading.startsWith('_') || heading.startsWith('\\_')) {
                const baseKeyword = heading.split(/[=\[,]/)[0].replace(/\\/g, '');
                const anchor = toGitHubAnchor(heading);
                const url = `${baseUrl}#${anchor}`;

                // Look ahead for Demo and Video links until next heading
                let demoUrl = null;
                let videoUrls = [];

                let inVideoSection = false;
                for (let j = i + 1; j < lines.length; j++) {
                    const nextLine = lines[j].trim();

                    // Stop at next heading
                    if (nextLine.match(headingRegex)) break;

                    // Check for Demo link
                    if (nextLine.startsWith('Demo:')) {
                        demoUrl = extractUrl(nextLine);
                    }

                    // Check if we're entering video section
                    if (nextLine.match(/^Video tutorial(s)?:/i)) {
                        inVideoSection = true;
                        // Try to extract URL from same line (e.g., "Video tutorial: [link](url)")
                        const videoUrl = extractUrl(nextLine);
                        if (videoUrl && !nextLine.toLowerCase().includes('none')) {
                            videoUrls.push(videoUrl);
                        }
                        continue;
                    }

                    // If in video section, collect video URLs until we hit a non-URL line
                    if (inVideoSection) {
                        // Check if line contains a URL
                        const videoUrl = extractUrl(nextLine);
                        if (videoUrl) {
                            videoUrls.push(videoUrl);
                        } else if (nextLine && !nextLine.match(/^$/)) {
                            // Non-empty, non-URL line - exit video section
                            inVideoSection = false;
                        }
                    }

                    // Also check for standalone markdown video links
                    if (!inVideoSection && nextLine.match(/^\[.*\]\(.*youtube\.com.*\)/)) {
                        const videoUrl = extractUrl(nextLine);
                        if (videoUrl) {
                            videoUrls.push(videoUrl);
                        }
                    }
                }

                // Split videos: first video goes to field_63, rest go to Other Info
                const firstVideoUrl = videoUrls.length > 0 ? videoUrls[0] : null;
                const extraVideoUrls = videoUrls.length > 1 ? videoUrls.slice(1) : null;

                // Expand compound keywords (e.g., "_afs/g" -> ["_afs", "_afsg"])
                const expandedKeywords = [];

                // Pattern 1: "_afs/g" -> "_afs" and "_afsg"
                if (baseKeyword.includes('/')) {
                    const parts = baseKeyword.split('/');
                    const prefix = parts[0];
                    const suffix = parts[1];
                    expandedKeywords.push(prefix);                    // _afs
                    expandedKeywords.push(prefix + suffix);           // _afsg
                }
                // Pattern 2: "_lub and _lud" -> ["_lub", "_lud"]
                else if (baseKeyword.includes(' and ')) {
                    const parts = baseKeyword.split(' and ');
                    expandedKeywords.push(...parts);
                }
                // Single keyword
                else {
                    expandedKeywords.push(baseKeyword);
                }

                // Add each expanded keyword with the same URL, demo, and video
                expandedKeywords.forEach(keyword => {
                    keywords.push({
                        keyword: keyword.trim(),
                        url,
                        fullHeading: heading,
                        demoUrl,
                        firstVideoUrl,
                        extraVideoUrls
                    });
                });
            }
        }
    }

    return keywords;
}

// Make HTTPS request
function httpsRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    resolve(body);
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

// Login to Knack
async function login() {
    console.log('Logging in to Knack...');

    const options = {
        hostname: 'api.knack.com',
        path: `/v1/applications/${config.KNACK_APP_ID}/session`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const loginData = {
        email: config.KNACK_EMAIL,
        password: config.KNACK_PASSWORD
    };

    const response = await httpsRequest(options, loginData);

    if (response.session && response.session.user && response.session.user.token) {
        console.log('✓ Login successful');
        return response.session.user.token;
    } else {
        throw new Error('Login failed: ' + JSON.stringify(response));
    }
}

// Fetch all records from Knack
async function fetchAllRecords(token) {
    console.log('\nFetching all keyword records...');

    const viewPath = `${config.KNACK_SCENE_ID}/views/${config.KNACK_VIEW_ID_READ}`;
    const options = {
        hostname: 'api.knack.com',
        path: `/v1/pages/${viewPath}/records`,
        method: 'GET',
        headers: {
            'X-Knack-Application-Id': config.KNACK_APP_ID,
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    };

    const response = await httpsRequest(options);

    if (response.records) {
        console.log(`✓ Fetched ${response.records.length} records`);
        return response.records;
    } else {
        throw new Error('Failed to fetch records: ' + JSON.stringify(response));
    }
}

// Update a record
async function updateRecord(token, recordId, data) {
    const viewPath = `${config.KNACK_SCENE_ID}/views/${config.KNACK_VIEW_ID_READ}`;
    const options = {
        hostname: 'api.knack.com',
        path: `/v1/pages/${viewPath}/records/${recordId}`,
        method: 'PUT',
        headers: {
            'X-Knack-Application-Id': config.KNACK_APP_ID,
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    };

    return await httpsRequest(options, data);
}

// Main sync function
async function syncKeywords() {
    try {
        console.log('=== Keyword URL Sync Started ===\n');

        if (TEST_MODE) {
            console.log(`🧪 TEST MODE: Processing only first ${TEST_LIMIT} keywords\n`);
        }

        // Extract keywords from markdown
        let keywords = extractKeywords();
        console.log(`Found ${keywords.length} keywords in Keywords.md`);

        // Sort alphabetically and limit for testing
        keywords.sort((a, b) => a.keyword.localeCompare(b.keyword));

        if (TEST_MODE) {
            keywords = keywords.slice(0, TEST_LIMIT);
            console.log(`Limited to first ${TEST_LIMIT} keywords (alphabetically)\n`);

            console.log('Keywords to process:');
            keywords.forEach((kw, idx) => {
                console.log(`  ${idx + 1}. ${kw.keyword} → ${kw.url}`);
            });
        }

        await pause();

        // Create keyword lookup map with all data
        const keywordMap = new Map();
        keywords.forEach(kw => {
            keywordMap.set(kw.keyword, {
                url: kw.url,
                demoUrl: kw.demoUrl,
                firstVideoUrl: kw.firstVideoUrl,
                extraVideoUrls: kw.extraVideoUrls
            });
        });

        // Login to Knack
        const token = await login();

        await pause('Login successful. Press SPACE to fetch records...');

        // Fetch all records
        const records = await fetchAllRecords(token);

        console.log('\nFirst few records from database:');
        records.slice(0, 5).forEach(rec => {
            console.log(`  ${rec[config.KNACK_FIELD_KEYWORD]} - ${rec[config.KNACK_FIELD_DOC_URL] || '(no URL)'}`);
        });

        await pause('Records fetched. Press SPACE to start comparing and updating...');

        // Compare and update
        console.log('\n=== Comparing and Updating ===\n');

        let updatedCount = 0;
        let skippedCount = 0;
        let notFoundCount = 0;
        let alreadyCorrectCount = 0;

        // Filter records to only those in our test set (if TEST_MODE)
        let recordsToProcess = records;
        if (TEST_MODE) {
            const testKeywords = new Set(keywords.map(kw => kw.keyword));
            recordsToProcess = records.filter(rec => testKeywords.has(rec[config.KNACK_FIELD_KEYWORD]));
            console.log(`Processing ${recordsToProcess.length} records that match test keywords\n`);
        }

        // Helper function to extract URL from HTML link or return as-is
        function extractUrlFromHtml(value) {
            if (!value) return null;
            // Check if value is HTML formatted: <a href="url">text</a>
            const htmlMatch = value.match(/<a[^>]+href=["']([^"']+)["'][^>]*>/i);
            if (htmlMatch) return htmlMatch[1];
            return value;
        }

        for (const record of recordsToProcess) {
            const keywordName = record[config.KNACK_FIELD_KEYWORD];
            const currentDocUrl = extractUrlFromHtml(record[config.KNACK_FIELD_DOC_URL]);
            const currentDemoUrl = extractUrlFromHtml(record[config.KNACK_FIELD_DEMO_URL]);
            const currentVideoUrl = extractUrlFromHtml(record[config.KNACK_FIELD_VIDEO_URL]);
            const currentOtherInfo = record[config.KNACK_FIELD_OTHER_INFO_URL] || '';

            if (!keywordName) {
                console.log(`⚠ Skipping record ${record.id} - no keyword name`);
                skippedCount++;
                continue;
            }

            const keywordData = keywordMap.get(keywordName);

            if (!keywordData) {
                console.log(`⚠ Keyword "${keywordName}" not found in Keywords.md`);
                notFoundCount++;
                continue;
            }

            // Prepare Other Info update: preserve existing text and append/update extra videos
            let newOtherInfo = currentOtherInfo;
            if (keywordData.extraVideoUrls && keywordData.extraVideoUrls.length > 0) {
                // Check if "Other videos:" section already exists
                const otherVideosMatch = currentOtherInfo.match(/^([\s\S]*?)(?:Other videos:\n([\s\S]*?))?$/);

                if (otherVideosMatch) {
                    const textBeforeVideos = otherVideosMatch[1] ? otherVideosMatch[1].trimEnd() : '';
                    const existingVideos = otherVideosMatch[2] ? otherVideosMatch[2].trim().split('\n').filter(line => line.trim()) : [];
                    const newVideos = keywordData.extraVideoUrls;

                    // Compare existing videos with new videos
                    const videosChanged = existingVideos.length !== newVideos.length ||
                                         !existingVideos.every((video, index) => video === newVideos[index]);

                    if (videosChanged) {
                        // Rebuild Other Info with updated video list
                        const videoLinks = newVideos.join('\n');
                        if (textBeforeVideos) {
                            newOtherInfo = textBeforeVideos + '\n\nOther videos:\n' + videoLinks;
                        } else {
                            newOtherInfo = 'Other videos:\n' + videoLinks;
                        }
                    }
                }
            } else if (currentOtherInfo.includes('Other videos:')) {
                // Remove "Other videos:" section if there are no extra videos
                const textBeforeVideos = currentOtherInfo.split('Other videos:')[0].trimEnd();
                newOtherInfo = textBeforeVideos;
            }

            // Check what needs updating
            const needsUpdate = {
                doc: currentDocUrl !== keywordData.url,
                demo: currentDemoUrl !== keywordData.demoUrl,
                video: currentVideoUrl !== keywordData.firstVideoUrl,
                otherInfo: newOtherInfo !== currentOtherInfo
            };

            const anyNeedsUpdate = needsUpdate.doc || needsUpdate.demo || needsUpdate.video || needsUpdate.otherInfo;

            if (anyNeedsUpdate) {
                console.log(`📝 Updating "${keywordName}":`);
                console.log(`  Record ID: ${record.id}`);

                if (needsUpdate.doc) {
                    console.log(`  Documentation:`);
                    console.log(`    Old: ${currentDocUrl || '(empty)'}`);
                    console.log(`    New: ${keywordData.url}`);
                }

                if (needsUpdate.demo) {
                    console.log(`  Demo:`);
                    console.log(`    Old: ${currentDemoUrl || '(empty)'}`);
                    console.log(`    New: ${keywordData.demoUrl || '(empty)'}`);
                }

                if (needsUpdate.video) {
                    console.log(`  Video:`);
                    console.log(`    Old: ${currentVideoUrl || '(empty)'}`);
                    console.log(`    New: ${keywordData.firstVideoUrl || '(empty)'}`);
                }

                if (needsUpdate.otherInfo) {
                    console.log(`  Other Info:`);
                    console.log(`    Old: ${currentOtherInfo ? currentOtherInfo.substring(0, 60) + '...' : '(empty)'}`);
                    console.log(`    New: ${newOtherInfo ? newOtherInfo.substring(0, 60) + '...' : '(empty)'}`);
                }

                if (TEST_MODE) {
                    await pause('Press SPACE to update this record...');
                }

                const updateData = {};
                if (needsUpdate.doc) updateData[config.KNACK_FIELD_DOC_URL] = keywordData.url;
                if (needsUpdate.demo) updateData[config.KNACK_FIELD_DEMO_URL] = keywordData.demoUrl || '';
                if (needsUpdate.video) updateData[config.KNACK_FIELD_VIDEO_URL] = keywordData.firstVideoUrl || '';
                if (needsUpdate.otherInfo) updateData[config.KNACK_FIELD_OTHER_INFO_URL] = newOtherInfo;

                try {
                    await updateRecord(token, record.id, updateData);
                    console.log(`  ✓ Updated successfully\n`);
                    updatedCount++;
                } catch (error) {
                    console.log(`  ✗ Update failed: ${error.message}\n`);
                }
            } else {
                console.log(`✓ "${keywordName}" - All URLs already correct`);
                alreadyCorrectCount++;
            }
        }

        // Summary
        console.log('\n=== Sync Summary ===');
        if (TEST_MODE) {
            console.log(`Mode: TEST (first ${TEST_LIMIT} keywords alphabetically)`);
            console.log(`Records processed: ${recordsToProcess.length}`);
        } else {
            console.log(`Total records in database: ${records.length}`);
            console.log(`Records processed: ${recordsToProcess.length}`);
        }
        console.log(`Updated: ${updatedCount}`);
        console.log(`Already correct: ${alreadyCorrectCount}`);
        console.log(`Skipped (no keyword name): ${skippedCount}`);
        console.log(`Not found in Keywords.md: ${notFoundCount}`);
        console.log('\n=== Sync Complete ===');

    } catch (error) {
        console.error('\n✗ Error:', error.message);
        console.error(error);
        process.exit(1);
    }
}

// Run the sync
syncKeywords();
