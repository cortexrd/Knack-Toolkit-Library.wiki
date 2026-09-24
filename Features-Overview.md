# Features Overview

The KTL is organized around these feature categories:

-   [Loader](#loader)
-   [Core](#core)
-   [Storage](#storage)
-   [Scenes](#scenes)
-   [Views](#views)
-   [Fields](#fields)
-   [Bulk Operations](#bulk-operations)
-   [User Filters](#user-filters)
-   [Form Persistence](#form-persistence)
-   [Account](#account)
-   [User Preferences](#user-preferences) ([Quick Setup](#user-preferences-quick-setup))
-   [iFrame Window](#iframe-window)
-   [Debug Window](#debug-window)
-   [Account Logging](#account-logging)
-   [Windows Messaging](#windows-messaging)
-   [System Info](#system-info)
-   [System Colors](#system-colors)
-   [Theme Editor](#theme-editor)

# Features Details and Functions

In this section, we will go through the details of each feature categories. We will see what they can do, with the list of all available functions to you as a developer, if ever you’re interested in experimenting and developing your own advanced features.

## Loader

### Usage

This is where the KTL is initialized and where the [Dev or Prod](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Advanced-Development-Modes) mode is selected.

### Functions

-   The Loader has no exposed functions.

## Core

### Usage

This contains generic utility functions, used by most other features internally, but also available to your app.

### Functions

#### Exposed (Public API)

-   **addAppResizeSubscriber**: Registers callback for window resize events.
-   **addMinutes**: Adds minutes to a Date object.
-   **addThousandsSeparators**: Adds comma separators to numbers.
-   **addZero**: Adds leading zeros to 2 or 3-digit numbers.
-   **applyKioskMode**: Applies kiosk mode based on settings.
-   **centerElementOnScreen**: Centers element on screen dynamically.
-   **checkIfViewHasKeyword**: Checks if view has specific keyword.
-   **checkLocalhostServer**: Checks if localhost server is available.
-   **computeFutureDateTime**: Calculates future date/time from expiry string (e.g., "90d", "48h").
-   **computeTargetSelector**: Builds jQuery selector for ktlTarget option.
-   **convertDateTimeToString**: Converts Date object to formatted string.
-   **convertDateToIso**: Converts Date object to ISO format string.
-   **countKeywords**: Counts all keyword instances with summary.
-   **countOwnPropertiesRecursively**: Counts object properties recursively.
-   **createPopup**: Creates password input popup (extensible).
-   **dateInPast**: Checks if one date is before another date.
-   **enableDragElement**: Provides basic drag and drop functionality to an element.
-   **enableSortableDrag**: Makes an element draggable using the Sortable library.
-   **extractIds**: Extracts hexadecimal IDs from HTML.
-   **extractJQuerySelector**: Extracts actual jQuery selector from ktlTarget format.
-   **extractNumericValue**: Extracts numeric value from field element text.
-   **findAllKeywords**: Finds keyword instances by search term.
-   **findAllReferencesToThisScene**: Finds all views referencing a scene.
-   **findEmails**: Finds all emails in app with filters (include/exclude).
-   **findKeyWithValueInObject**: Recursively finds key with specific value in object.
-   **findLongestWord**: Returns the longest word in a string.
-   **findParentURL**: Gets parent URL by specified number of levels.
-   **findViewsByType**: Finds all views of specified type.
-   **forceDevRole**: Forces developer role for accessing dev tools.
-   **generateRandomChars**: Generates random alphanumeric string of specified length.
-   **getAccountsObjectName**: Returns the name of the accounts/users object.
-   **getCfg**: Returns the current KTL configuration object.
-   **getCleanId**: Generates a clean element ID from any string.
-   **getContrastingTextColor**: Returns contrasting text color for background.
-   **getCurrentDateTime**: Returns formatted current date/time with optional components.
-   **getDateTime**: Returns formatted date/time with custom format patterns.
-   **getFieldIdByName**: Gets field ID from field name and object ID.
-   **getFieldNameById**: Gets field name from field ID.
-   **getFormattedCurrentDateTime**: Returns current date/time in mm/dd/yyyy HH:MM:SS format.
-   **getKeywordsByType**: Returns all keyword instances of specified type.
-   **getLastDayOfMonth**: Returns the last day of a month as a string.
-   **getMenuInfo**: Retrieves top menu, menu, page and URL information.
-   **getObjectIdByName**: Returns object ID from object name.
-   **getSubstringPosition**: Returns the index of Nth occurrence of a substring.
-   **getTextFromSelector**: Gets text/value from element using Universal Selector format.
-   **getViewIdByTitle**: Finds view ID by title with optional exact match.
-   **hasRecordIdFormat**: Tests if string matches record ID format (24 hex chars).
-   **hasRoleAccess**: Checks if user has required roles (ktlRoles option).
-   **hideSelector**: Hides or shows an element matching a selector string.
-   **infoPopup**: Creates a persistent info/progress popup.
-   **injectCSS**: Injects custom CSS styles into page at run-time.
-   **insertAfter**: Inserts a DOM node after a reference node as sibling.
-   **isArraysContainSameElements**: Checks if two arrays contain same elements.
-   **isHex**: Tests if a string is valid hexadecimal.
-   **isIPFormat**: Validates IPv4 address format.
-   **isKiosk**: Checks if kiosk mode is enabled.
-   **isMoreRecent**: Compares two dates and returns true if first is more recent.
-   **keywordsToString**: Converts keywords object to formatted string.
-   **kioskMode**: Toggles or sets kiosk mode (hides header/menu).
-   **knAPI**: Knack API wrapper with retry logic for GET/PUT/POST/DELETE requests.
-   **ktlDevToolsAdjustPositionAndSave**: Adjusts dev tools position to stay in viewport.
-   **loadLib**: Loads external libraries (SecureLS, QRGenerator, JsBarcode, QRScanner).
-   **logCaller**: Logs caller information for debugging.
-   **mergeStyles**: Merges CSS style objects.
-   **modifyRatingStars**: Modifies SVG rating stars fill color.
-   **objectToString**: Converts object to JSON string representation.
-   **parseNumericValue**: Parses numeric value from text string.
-   **removeAppResizeSubscriber**: Unregisters resize event callback.
-   **removeInfoPopup**: Removes the info popup.
-   **removeTimedPopup**: Removes the timed popup.
-   **selectElementContents**: Selects all text in an element for copying.
-   **selectOption**: Modal dialog for user selection with keyboard shortcuts.
-   **setCfg**: Sets configuration options and feature flags for KTL.
-   **setContextMenuPostion**: Positions context menu without overflow.
-   **setInfoPopupText**: Updates text in the info popup.
-   **showKnackStyleMessage**: Shows Knack-styled message in view.
-   **sortMenu**: Sorts menu items alphabetically.
-   **sortUList**: Sorts a UL list items alphabetically.
-   **splitAndTrimToArray**: Splits string by separator and trims elements.
-   **splitUrl**: Parses a URL into path and query parameters object.
-   **switchKtlCode**: Switches between prod/dev/beta/local KTL versions.
-   **tablesAndFieldCounts**: Shows tables with field counts (sorted).
-   **timedPopup**: Shows a message popup that auto-dismisses after duration.
-   **toggleMode**: Deprecated - use switchKtlCode instead.
-   **universalSearch**: Searches across all views/descriptions/rules/emails.
-   **waitAndReload**: Waits for a specific delay, then reloads page.
-   **waitSelector**: Waits for a selector to become available with timeout.

#### Internal (Private)

-   **alignValues**: Helper for countKeywords formatting.
-   **checkEmailContent**: Helper for universalSearch email checking.
-   **checkTextInContent**: Helper for universalSearch text matching.
-   **closeDragElement**: Cleanup handler for drag operations.
-   **collectProperties**: Helper for objectToString property collection.
-   **convertDateTimeToIso**: Helper for knAPI datetime conversion.
-   **cssTextToObject**: Helper for mergeStyles CSS parsing.
-   **dragMouseDown**: Mouse down handler for drag functionality.
-   **elementDrag**: Mouse move handler for drag operations.
-   **handleResize**: Event handler for window resize.
-   **organizeProperties**: Helper for objectToString property organization.
-   **processEmails**: Helper for findEmails processing.
-   **replaceLinksWithText**: Helper for selectElementContents link handling.
-   **selIsValid**: Helper for waitSelector validation.

### A note about knAPI

While Inline editing is mandatory for PUT (edit) operations on a grid or search, sometimes it may not be desirable to let users modify data manually. You can disable these inline edits by adding the view title keyword **\_ni**. This allows the API calls to work properly, while disabling the mouse actions.

\* Note about security: use this keyword with caution as it only disables the user interface. Someone with coding skills and bad intentions could still modify the data using commands in the console.

## Storage

### Usage

Provides non-volatile storage utilities using the localStorage and cookies objects. It is the cornerstone of several other features.

### Functions

-   **hasLocalStorage**: Returns whether or not localStorage is supported.
-   **lsSetItem, lsGetItem, lsRemoveItem**: Saves, loads, and deletes text item in app-specific keys. By default, localStorage is used, but the “session” parameter allows using the sessionStorage instead for non-persistent data.
-   **saveUserSetting, loadUserSetting, setCookie, getCookie, deleteCookie, deleteAllCookies**: Same but using cookies.

## Fields

### Usage

Provides field-related features like auto-select all text on focus, convert from text to numeric and enforce numeric validation or uppercase letters.

### Functions

-   **setCfg**: Set all callbacks to your app, like keypress event handler and field value changed. Use the textAsNumeric array to specify which fields must be considered as numeric even though you have set them up as Short Text in Knack. This can be particularly useful in specific use cases. For example, you can dynamically change this to allow a unique Account Role to enter letters, while all others can only enter digits. It is possible to modify the radio buttons and checkboxes to have a horizontal layout by setting the horizontalRadioButtons and horizontalCheckboxes flags to true.
-   **convertNumToTel**: All numeric fields will automatically be converted to telephone type. This has no negative or perceptible impact for all users, except that it allows mobile devices to switch the keyboard to telephone type for a more convenient numeric layout and also auto-selection of all text upon focus.
-   **enforceNumeric**: Provides automatic pre-validation on those fields:
    -   all **Number** type fields
    -   any **Short Text** fields having the **\_int** or **\_num** keywords in their description
    -   all fields specified in the **textAsNumeric** array.

        If an illegal numeric value is found during typing, the submit button will be disabled (grayed out), and the field will be colorized with Knack's "pink" error indicator.

-   **addButton**: Will add a button to a specified div element. You can specify the label, style, classes and ID, and it will return a button object to which you can attach your event handlers.
-   **addCheckbox**: Similar to addButton, but for a checkbox.
-   **addRadioButton**: Similar to addButton, but for radio buttons.
-   **Barcode reader specific functions**: **addChar, clearBuffer, getBuffer, setUsingBarcode,** and **getUsingBarcode**. Useful in the context of business and industrial projects.
-   **addChznBetter**: The chznBetter object is a custom solution that fixes a few problems with the Knack dropdown object. The most annoying being the following: When you have more than 500 items in the list, the dropdown switches mode and displays a search field. But most of the time, when 3 or 4 characters are typed, the last one or two are erased, rendering the selection very tedious. We got so many complaints about this that we decided to code our own solution. As a bonus, you can now customize the delay before the search starts (common to all dropdowns), and for individual dropdowns, the threshold number of characters to type before the search starts. Defaults are 1.5 seconds delay, and 3 characters for short text fields and 4 for textAsNumeric fields. Use the ktl.fields.setCfg function to modify chznBetterSrchDelay and chznBetterThresholds to match your needs.
-   **searchChznBetterDropdown**: chznBetter's wrapper to searchDropdown. Mainly used internally, but accessible to your app in case of specific needs.
-   **inlineEditChangeStyle**: To dynamically modify of an inline edit cell, typically to make it wider to more text. Not completed, work in progress.
-   **onFieldValueChanged**: Callback to your app to process value change events for Dropdowns and Calendars. Driven by processFieldChanged function. More field types will be added eventually.
-   **getFieldFromDescription**: Returns an object with the field ID and view ID of a field containing specified text in its description.
-   **getFieldDescription**: Returns the description text from the field ID parameter.
-   **getFieldIdFromLabel**: Returns the field ID with the specified view and label. The label is the one displayed, not the field's real name. Exact match as option.
-   **getFieldKeywords**: Returns the keywords for the specified field ID.
-   **processBarcode**: When a barcode has been used to scan a linear or QR code, this function will be called for the user to validate and process the string. Two parameters can be overridden: timeout and minimum length. Defaults are 20 milliseconds and 3 characters respectively.

### Adding keywords to a field’s description to trigger features

In the Builder, when you edit a field in the schema view, there’s a Description text box, where you can put your own notes, as a developer. Now, this can also be used by the KTL to trigger special behavior. See [What are Keywords?](https://github.com/cortexrd/Knack-Toolkit-Library#what-are-keywords) For more details.

The complete keyword list can be found here: https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Keywords

## Views

### Usage

Provides view-related features.

### Functions

-   **setCfg**: To setup your parameters and callbacks to your app. Callback processViewKeywords allows you to process your own special title keywords.
-   **refreshView**: Robust view refresh function with retries and error handling. Supports most types of views including grid, details, searches, forms, rich text, and menus.
-   **refreshViewArray**: Calls refreshView for each view in the array of view IDs as parameter, and returns (resolve from promise) only when all are done refreshing.
-   **autoRefresh**: You can now add auto refresh to any view without a single line of code. It is done from the Builder, by simply adding **\_ar=30** at the end of your view's title and it will refresh itself every 30 seconds. Values from 5 (seconds) to 86500 (24 hours) are accepted. Of course, the keyword is truncated so only your title remains visible. Also, you can start and stop the process at will by setting the run parameter to true/false. Note that this will apply to all views in scene.
-   **addViewId**: Convenient for developers who want to see the view id next to or near the title.
-   **addCheckboxesToTable**: Will add checkboxes to a grid or search views, including the top one in the header to check all at once. Used by bulk operations.
-   **addTimeStampToHeader**: Useful to see when the last refresh date/time occurred and assess that your app is running smoothly.
-   **hideField**: Moves a field away from the screen to hide it or save space.
-   **searchDropdown**: Searches text in a dropdown or a multiple choices object, with these options: exact match, show popup for outcome. Currently supports 3 different states of the dropdown: single selection, less than 500 and more than 500 entries. Will auto select the found result it it is an exact match. Otherwise returns all found items and lets you manually choose from the results list. Multiple selections are more complex and will be supported eventually.
-   **findInSearchView**: Uses a Search view to find text, with exact match. Very useful to prevent duplicate entries on a connected field, for example, by doing a hidden search on that view before submitting a new connected record.
-   **removeTableColumns**: Will hide or remove columns from a grid or search view. Pass it an array of field ids, and/or array of columns indexes to remove. Also works with action links, which is useful to remove a Delete action if the logged-in role should not be allowed for example.
-   **findFirstExistingField**: Pass a list of field IDs and returns the first found in scene.
-   **findRecord**: When a grid or search view is rendered, pass its data to this function along with the field and a value to search. It returns the record found, or undefined if nothing is found.
-   **searchRecordByValue**: This is used in a Search view, where you pass the view ID and value to be searched. The field ID is used to set the value in the proper input field, when more than one. Resolves with an array of data records found.
-   **handleClickSort**: Inverts the sort order if the data type is Date/Time. In several apps, we’ve been told that too often users need to click the header twice because they want to see the most recent entries. You can also do a Ctrl+Click to sort it ascending like Knack’s default behavior.
-   **submitAndWait**: Pass a form’s view ID and an object containing pairs of field IDs and values. It will fill in the form and submit automatically, then return with a success or failure outcome. If successful, the resulting record is also returned and can be used for further processing.
-   **waitSubmitOutcome**: After submitting a form programmatically, this Promise function will wait for the outcome and resolve with the success message and reject with the failure reason.
-   **updateSubmitButtonState**: Used to perform real-time form validation, i.e. before Submit is clicked, by enabling or disabling the button based on your criteria. Pass the form’s view ID and it will enable or disable the Submit button. This status extends the existing **validity** property of the button, by adding the **invalidItemObj** object to it. When this object is empty, Submit is enabled, if it contains any key, it will be disabled.
-   **ktlProcessKeywords**: This is an internal function that is not exposed. But worth some additional explaining, nonetheless. It parses the view's title for keywords that trigger special behavior. See the list and details below.
-   **handleCalendarEventDrop**: Provides notification that a drag’n drop operation has been done on a calendar event. This can be used to sync a grid to a calendar.
-   **getDataFromRecId**: returns the data record for a given view and record ID. Works with Grid and Search views.
-   **getViewSourceName**: Returns the object’s name for the given view ID.

### Adding keywords to a view’s title or description to trigger features

You can add reserved keywords **at the end of your view’s title** **or description** to trigger special behavior. See [What are Keywords?](https://github.com/cortexrd/Knack-Toolkit-Library#what-are-keywords) For more details.

The complete keyword list can be found here: https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Keywords

## Scenes

### Usage

Provides scene-related features.

### Functions

-   **setCfg**: To set up your parameters and callbacks to your app.
-   **getCfg**: To read the idle watchdog delay value.
-   **autoFocus**: Callback to your app's handler of autoFocus. By default, Knack does not set the focus to a field. But this enables you to choose when and how to do it – your way. For your convenience, a sample snippet is included, but feel free to adapt it to your needs.
-   **renderViews**: Renders all views in the current scene.
-   **addKioskButtons**: In kiosk mode, most of the time there is no mouse or keyboard. This enables adding specific buttons, typically for navigation: Back, Done, Refresh. We've also added support for Work Shift and Messaging buttons, but they are currently disabled by default. If ever you need them, more information will be provided upon request.
-   **spinnerWatchdog**: This is a timer that checks if the app is in a waiting state. If the spinner takes more than a specified amount of time (default is 60s), you can gain back control, typically by reloading the page. When the timer waits more than 10 seconds, a countdown is displayed, providing users with a sense of duration, fostering patience. Most of the time, this solves the "infinite waiting" problem after a Submit or any page load/refresh, especially for kiosks without a keyboard, where users would otherwise have to reboot the device. After quite a bit of experimentation, we were surprised to observe that a submitted form was indeed sent successfully, but it was the screen refresh that never came back. This forced refresh solved the problem at least 90% of the time.
-   **isSpinnerWdRunning**: Returns true if page is busy and spinner is shown.
-   **flashBackground**: Simple attention getter, useful on small devices monitored from a distant area, to show status like success or failure.
-   **resetIdleWatchdog**: The idle watchdog is an “inactivity timer”. Each time a mouse click/move, or a key press is detected, this is called. After a given amount of time without activity, the idleWatchDogTimeout callback (below) in your app allows a specific action to take place.
-   **idleWatchDogTimeout**: The idle callback to your app, typically for reloading the page or logging out the user.
-   **findViewWithTitle**: Searches through each view in the current scene and returns the first view ID containing specific text in its title, with optional exact match.
-   **scrollToTop**: Scrolls the page all the way up.
-   **addVersionInfo**: Adds a version info bar that shows the app and the KTL version numbers on the page. It is possible to customize the position, visiblity and which roles can see it using the **KTL Configurator** and setting the variables under versionInfo object. The version info bar is used to trigger a popup with useful Developer on-the-fly features. This popup can also be used by other roles, by entering the PIN setup by devOptionsPin.
-   **isiFrameWnd**: returns whether the window is the top-level app, or the hidden child utility page called iFrameWnd.
-   **onSceneRender**: Callback to your app's handler of a “knack-scene-render.any” event.

### Adding keywords to a rich text view to trigger features

In the Builder, you can add a rich text view with these keywords to trigger special behavior. See [What are Keywords?](https://github.com/cortexrd/Knack-Toolkit-Library#what-are-keywords) For more details.

The page must have **only one view,** have the “Include this page in the Page Menu” flag active and be in the **top** **menu** (not in a sub-menu).

**\_ols=url** : Open Link in Same page. To redirect your browser to another URL, on the same page. In the rich text, add the keyword **\_ols=** as plain text, followed by a **link** to the website and a descriptive text (or same URL).

**\_oln=url** : Open Link in New page. To redirect your browser to another URL, in a new tab. In the rich text, add the keyword **\_oln=** as plain text, followed by a **link** to the website and a descriptive text (or same URL).

Ex: \_oln=[Support](https://ctrnd.com)

When clicked on the Support top menu, a new tab will be opened to the Cortex R&D Inc. website.

## Form Persistence

### Usage

When user types-in data in a **Add form**, values are saved to localStorage and restored in case of power outage, accidental refresh, loss of network or other mishaps. **Data is erased** when the form is **submitted** **successfully,** or user **navigates away** from page.

The Edit form is not supported as it would cause confusion as for distinguishing between the data pulled from Knack vs the stored one.

### Functions

-   **setCfg**: To define scenes and fields to exclude, i.e. that are never saved.

## User Filters

### Usage

When "Add filters" is used in grids and reports, it is possible to save each one you create to a named button by clicking on the yellow diskette save icon. The [X] icon with a pink color is to remove the active filter and see all records. Your filters are saved in localStorage and automatically included in User Prefs sync for backup and cross-device/browser transfer. To sync filters to another device, simply refresh your browser to pull the latest User Prefs. **Note**: Cross-device sync requires the [User Preferences Quick Setup](#user-preferences-quick-setup).

Each active filter will not only remember its filter parameters, but also the column selected for sorting, the sort order, and the searched text. You can rename and delete buttons at will, and you can also drag and drop the buttons to re-order them at your convenience. The button colors will have matching variations based on the app's header color. Each view remembers the last active filter when you go back to its page.

The User Filters feature is enabled by default, but you can disable it by setting the userFilters flag to false in the ktl.core.setCfg function.

Video tutorials: <https://www.youtube.com/watch?v=q68TCrgqx0E>

### Public Filters

If you are annoyed by the limitations of **Filter menus** that only have one field and without AND/OR operators, then you will find Public Filters very useful. They are the same as User Filters but created by special users, yet visible to everyone.

First, you need to perform the setup of the [iFrameWnd](#iframewnd) and the [Heartbeat Monitoring and SW Update](#heartbeat-monitoring-and-sw-update).

Then, create a **Public Filters** role and assign it to the privileged users of your choice. When they create their filters, they can right-click the assigned button to open the popup menu, where an option is shown: **Public: Yes/No**. Clicking on it will broadcast the new filter to all users. Within about 20 seconds, they will see it appear on all opened pages with that view. The Public Filters are always located to the left of the other filters with a slightly increased color and kept in the same order as the creator’s. They cannot be renamed, deleted or re-ordered by regular users.

### Functions

-   **setCfg**: When User Filters are enabled with the main flag, it is possible to use the allowUserFilters callback to your app to disable it based on specific conditions. Ex: Kiosk mode devices usually don’t have filters enabled, while all others do.

## Bulk Operations

### Usage

There are five types of bulk operations: Bulk Edit, Copy, Delete, Action, and Tags. These operations allow you to perform batch modifications, duplications, deletions, action link clicks or adding/removing tags on multiple records simultaneously.

Bulk operations can be used in both grid and search views.

Each operation can be enabled individually using a global flag - except for tags, which is triggered by the keyword _tags.

**Tip**: You can Ctrl+Click on checkboxes when selecting rows and headers to toggle them all On or Off at once.

**NOTE: The next section is due for an update (June 12, 2024)***. The methods have been streamlined using Copy/Paste and Duplicate buttons that are not yet documented.*

### Bulk Edit

This allows copying one or many fields from one record to many other records. To use this feature, you must:

1.  Make sure that the bulkEdit flag is enabled in the ktl.core.setCfg function. This is already done in the default basic setup.
2.  Create an account role named "Bulk Edit" and assign it diligently to very trustworthy and liable users.
3.  For each applicable view, enable Inline editing and be sure to disable all the fields that should be protected against unintended modifications.

**Setting up the source record**

Make sure that your desired data is visible in one of the records in the view. This will be the **source record**, i.e. the one being copied from. If all the source row fields are not exactly as you wish, you would typically choose another record, or do a few inline edits until they match your requirements.

**Selecting records to be modified**

Select all the checkboxes for the records to be modified in the first column. A highlight will indicate each selected row.

The mouse cursor will change to a **target**, indicating that you can now select the **source record**. At that point, you have two options: single or multiple fields edit.

**Single Field**

If you only want to modify one field, click on any field in the view and its content will be applied to all selected rows, same field. A pop-up message will ask for confirmation before proceeding.

**Multiple Fields**

If you want to modify several fields at once, click on the desired checkboxes in the headers of those fields, at the top of the grid. All cells that will be affected by the operation are highlighted at the intersection of the selected rows and columns.

You can click anywhere in the grid and this cell’s row will determine the source record whose data will be applied to the selected rows. A pop-up message will ask for confirmation before proceeding.

**Progress and completion**

A progress indicator will show up and a confirmation message will pop up after completion.

\*\* Important note\*\* the grid's sort+filter combination may cause your changes to disappear due to becoming out of scope. This is normal. You can prevent this by first choosing a sort+filter combination that will not cause this. Ideally set the filtering to show only a very restricted number of records, but still include the ones you need. Experimenting with only a few records at a time (less than 10) or even better “test records” is recommended as a starting point.

**Interrupting the process**

If you realize you’ve made an error, the process can be interrupted (but not undone) at any time by pressing F5 to reload the page.

**Reuse Last Source**

Once you’ve completed the first Bulk Edit operation, a new button will show up labeled “Reuse Last Source”. As its name implies, it allows applying successive Bulk Edits with the same data, over and over. Just select a new set of records with the left checkboxes and click the button. Note that the header checkboxes are not relevant and will be ignored in this case. The last data source tied to the button will remain in memory as long as the page is not refreshed. You can navigate back and forth to any pages to see something, come back to the original page and reuse that same data again. Also, as a reminder of the last operation, it is possible to peek at the data source by doing Ctrl+Click on the button.

Video tutorial:
<https://www.youtube.com/watch?v=bwMuOtBv6_E>

### Bulk Copy

This allows the creation of a desired number of records based on a source record and specified fields. To use this feature, you must:

1.  Make sure that the bulkCopy flag is enabled in the ktl.core.setCfg function. This is already done in the default basic setup.
2.  Create an account role named "Bulk Copy" and assign it diligently to very trustworthy and liable users.
3.  For each applicable view, enable Inline editing and be sure to disable all the fields that should be protected against unintended copying.

**Setting up the source record**

Make sure that your desired data is visible in one of the records in the view. This will be the **source record**, i.e. the one being copied from. For a Bulk Copy to be possible, you must select **only one row** and **at least one header**. If all the source row fields are not exactly as you wish, you would typically choose another record, or do a few inline edits until they match your requirements.

You can click on the Bulk Copy button and enter the desired number of copies. A pop-up message will ask for confirmation before proceeding.

Progress will be displayed, and it is possible to interrupt the process just like the Bulk Edit (see above).

**Finding the new records**

It is strongly recommended that an Auto Increment field is added to the view, in order to be able to find the newly created records by sorting them on this field in decrementing order. This will conveniently place all new records at the top of the view and ready for a session of manual fine-tuning.

### Bulk Delete

This allows deleting records based on manual selection or on all records resulting from a filter being applied. To use this feature, you must:

1.  Make sure that the bulkDelete flag is enabled in the ktl.core.setCfg function. This is already done in the default basic setup.
2.  Create an account role named "Bulk Delete" and assign it diligently to very trustworthy and liable users.
3.  For each applicable view, a Delete action link must be added.

You will see two buttons appear:

-   **Delete Selected**: Is enabled when at least one record is selected
-   **Delete All**: Is enabled when "Add filters" is used. The checkboxes are ignored, and the process will keep deleting records until none is left, flipping through pages automatically.

If you realize you’ve made an error, the process can be interrupted (but not undone) at any time by pressing F5 to reload the page.

Video tutorial:

<https://www.youtube.com/watch?v=gC0Nuoh4Dk4>

### Bulk Action

This allows automated clicking on any given action link, for all the selected rows in the view. To use this feature, you must:

1.  Make sure that the bulkAction flag is enabled in the ktl.core.setCfg function. This is already done in the default basic setup.
2.  Create an account role named "Bulk Action" and assign it diligently to very trustworthy and liable users – of course, all depending on the content of your actions.
3.  For each applicable view, add the desired action links.
4.  Select the rows to be processed
5.  Click on an action link to trigger the process
6.  All others will also be clicked one by one until all are done. The checkboxes will uncheck themselves along the way.

If you realize you’ve made an error, the process can be interrupted (but not undone) at any time by pressing F5 to reload the page.

### Bulk Add/Remove Tags

This allows bulk adding/removing tags to/from multiple records. Unlike other bulk operations, Tags is enabled via the `_tags` keyword in the view rather than a global flag or role.  When enabled, two buttons appear in the view: **Add Tag** and **Remove Tag**.

**Adding Tags**

1.  Select records using the bulk checkboxes (if bulk operations are enabled)
2.  Click "Add Tag"
3.  Enter a new tag or select from the dropdown of existing tags
4.  The tag is added to all selected records (duplicates are skipped)

**Removing Tags**

1.  Select records using the bulk checkboxes
2.  Click "Remove Tag"
3.  Select a tag from the dropdown (shows only tags present in selected records)
4.  The tag is removed from all selected records

**Without Bulk Checkboxes**

If bulk operations checkboxes are not enabled for the view, the buttons apply to all visible records (with a confirmation prompt).

**Tag Format**

-   Tags are stored as comma-separated values in a Paragraph Text field
-   Spaces in tags are replaced with underscores (e.g., "my tag" becomes "my_tag")
-   Comparisons are case-insensitive, but original case is preserved

For keyword details, see [_tags documentation](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Keywords#_tagsfieldidorlabel).

## Account

### Usage

Provides features for the currently logged-in account.

### Functions

-   **isDeveloper**: Check if the list of role names contains "Developer"
-   **isLoggedIn**: Returns false if Knack.getUserAttributes() is not "No user found" (not logged-in).

## User Preferences

### Usage

Provides various settings for the currently logged-in account. Some are built-in, and more can be added by your app. You can control which settings can be modified by the user and they can access them in the Account Settings page. See the [User Preferences Quick Setup](#user-preferences-quick-setup) for basic features, or the [Advanced Features Setup](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Advanced-Features#user-preferences-1) for iFrameWnd integration.

### Functions

-   **setCfg**: To set up your parameters and callbacks to your app. The allowShowPrefs() callback is where you can control what preferences you give access to specific roles. Typically, this is used to give access to more advanced flags to developers. The applyUserPrefs callback is where you can process your own custom preferences.
-   **getUserPrefs**: Reads the user preferences from localStorage.

## iFrame Window

Referred to as the **iFrameWnd**, it's a hidden utility page that is dynamically created at the bottom of the main app page. It contains various views to implement system status, user preferences, remote SW updates and logging features. You may even add your own views if you need any. The idea is to be at two places at the same time: The main app page that changes as the user navigates around, and that invisible iFrameWnd that stays with us to serve various functions in the background. When the user logs-in, the authentication token is conveniently shared with the iFrameWnd, allowing us to log-in seamlessly and do API calls. If desired, it is possible to exchange information between both windows using the powerful [wndMsg](#windows-messaging) feature.

### Usage

-   It is used to monitor the current SW version on all devices, perform remote SW updates, send UTC timestamps called *heartbeats* from devices to the system to assess sanity/presence.
-   The user preferences are also read/modified here, including various debug flags and the work shift.
-   A logging grid is used to send all logs to Knack via an API call. It contains the 5 most recent logs with a unique identifier (Log ID) to confirm the transaction.
-   To enable and configure the iFrameWnd feature, see the [iFrameWnd setup procedure](#iframewnd).

### Functions

-   **setCfg**: Called when the iFrameWnd is ready.
-   **getCfg**: Returns the iFrameWnd config about field and view IDs.
-   **showIFrame**: To show or hide the iFrameWnd.
-   **getiFrameWnd**: Returns the iFrameWnd object. Mainly used by sendAppMsg but also available to your app for any use.

## Debug Window

### Usage

Provides a window to see local logs on mobile devices where we don't have the luxury of a console log output. Useful for simple tracing/debugging without the complexity of USB tethering and the learning curve that comes with all the tools. Works on all device types (not just mobile), and the window can be moved around. The logs are stored in a ring buffer of 100 elements.

### Functions

-   **lsLog**: Adds a log to localStorage, with timestamp to millisecond resolution. These logs can be shown in the debugWnd when visible, and optionally, in the console.log if you have one.
-   **showDebugWnd**: Show or hide the debugWnd.

## Account Logging

### Usage

Provides comprehensive logging functionalities for just about anything you want to monitor, such as user activity, navigation, system status, errors, or simply traces for development and debugging. All logs are connected to a given account.

To use this feature, you must set-up the iFrameWnd and all desired logging flags to true in the ktl.core.setCfg function, then follow the [Advanced Features Setup - Account Logging](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Advanced-Features#account-logging).

All logs are always saved in localStorage, with their timestamp. This is to prevent losing any of them in case of power outage or browser crash.

Then, at certain intervals, the logs are inserted to the Account Logs object with an **API call**, and upon confirmation, they are erased from localStorage.

To minimize record consumption and API calls usage, navigation logs are agglomerated over an hour and sent only once as a single stringified object. A custom viewer then disassembles them for display in chronological order.

The logging categories are User Login, Navigation, Activity (count of keypresses and mouse clicks), Critical Events, App Errors, Server Errors, Warnings, Info and Debug.

### Functions

-   **setCfg**: Allows setting a callback logCategoryAllowed() that returns whether or not a category should be logged, based on specific conditions.
-   **clog**: Provides an enhanced version of console.log(), with custom color and bold font text.
-   **objSnapshot**: Converts an object to a string and back to an object. This is used to *freeze* the content of an object in time.
-   **addLog**: Adds a log to the localStorage for deferred processing. All log categories are not created equal. Here's how each work:
    -   Critical: Sent to Knack within 1 minute. An email is also sent to the Sysop.
    -   Login, Info, Debug, Warning, App Error, Server Error: Sent to Knack within 1 minute.
    -   Activity, Navigation: Data is accumulated in an object in localStorage, then sent as a single bundle to Knack every hour to reduce record usage and API calls.
-   **getLogArrayAge**: Used internally by iFrameWnd and returns the oldest log's date/time from array within a resolution of 1 minute.
-   **monitorActivity**: Entry point that starts the user activity logging. Every 5 seconds, the mouse clicks and key presses counters are updated in localStorage, and counters from all opened pages and tabs are merged (added) together.
-   **resetActivityCtr**: Resets mouse and keyboard activity counters.
-   **updateActivity**: Updates the keyboard and mouse activity counters in localStorage. Mainly used by KTL internally, but available to your app, for specific use.

## Windows Messaging

Provides a framework to exchange data between windows. It uses a queue and supports automatic retries and error handling. The windows can be app window, the iFrameWnd, or any other window that the app creates and needs to communicate with. For example, this is how your app can implement a heartbeat message that notifies Knack about your account (or device) being online and running properly.

### Functions

-   **setCfg:** Used to set callbacks to your app.
    -   **processFailedMessages** to handle messages that were never acknowledged.
    -   **processAppMsg** to implement your own messages.
    -   **processServerErrors** to implement your own processing of server errors.
    -   **sendAppMsg**: Experimental feature still under development. Will be used to exchange messages across different Knack apps.
-   **send**: To send a msg to a specific window. May contain a payload or not.
-   **removeAllMsgOfType**: Cleans up the msg queue of all those of a specific type.

## System Info

Retrieves information about the operating system, browser, device model, processor, whether or not we are on a mobile device, and public IP address.

This is also where the SW Update broadcast takes place.

### Functions

-   **getSysInfo**: Returns an object with the above-mentioned properties.
-   **findAllKeywords**: Scans through all views and fields and creates a catalog of keywords used with info about Scene ID, View ID and Title. This can be invoked from the browser’s console with this command: **ktlkw()**

## System Colors

Retrieves information about Knack's colors and generates a few variations for KTL features.

### Functions

-   **setCfg**: To define your own parameters for highlighting…
    -   **inlineEditBkgColor**: the color of inline-editable cells
    -   **inlineEditFontWeight**: the font weight of inline-editable cells
    -   **tableRowHoverBkgColor**: the grid’s row hover color if you want to override Knack’s default
-   **getSystemColors**: Get the sysColors object.
-   **rgbToHsl**, **hslToRgb**, **rgbToHsv**, **hsvToRgb**, **hexToRgb**: Various color conversion utilities.

## Theme Editor

### Usage

The Theme Editor allows users to customize the appearance of their Knack application with different color themes. It provides a visual interface for selecting preset themes, adjusting header colors, and customizing individual element colors.

**Opening the Theme Editor**: Access the Theme Editor from the **My Preferences** page (requires [User Preferences Quick Setup](#user-preferences-quick-setup)). There is no default keyboard shortcut—users can configure their own hotkey through the Hotkey button in the editor.

### Features

-   **Mode Selection**: Choose between Dark mode, App Preset (if configured), or Default (Knack's original theme)
-   **Preset Colors**: 12 built-in color presets for quick theme selection
-   **Header Color**: Custom color picker for the main header color
-   **Element Color Overrides**: Fine-tune individual UI elements (buttons, tables, menus, etc.)
-   **Theme Management**: Save, Load, and Share themes
    -   Save themes with custom names
    -   Load previously saved themes
    -   Export/Import themes via clipboard for sharing
-   **Undo**: Revert recent changes with Ctrl+Z

### Keyboard Shortcuts (within Theme Editor)

-   **S** - Save theme
-   **L** - Load theme
-   **H** - Share (export/import)
-   **K** - Configure hotkey
-   **C** - Cancel/Close
-   **D** - Dark mode
-   **A** - App Preset mode (if available)
-   **E** - Default mode
-   **Ctrl+Z** - Undo
-   **Escape** - Close editor

### Configuring the Hotkey

Since there is no default shortcut, users who want keyboard access to the Theme Editor must configure their own hotkey:

1.  Open the Theme Editor from My Preferences
2.  Click the **Hotkey** button (or press **K**)
3.  In the popup, click the capture box and press your desired key combination
4.  Valid combinations require a modifier key (Ctrl, Alt, Shift) or a function key (F1-F12)
5.  Click **Save** to apply, or **Disable** to remove any existing hotkey

**Recommended hotkey**: **Alt+T** — intuitive and typically doesn't conflict with OS or browser shortcuts.

The hotkey is stored in localStorage and persists across sessions.

# Setup Procedures

## User Preferences Quick Setup

### Why Two Setup Versions?

**Quick Setup (this section)**: A 5-minute setup for basic features that only need user preferences storage:
- Theme Editor
- Bookmarks
- User Filters sync across devices
- Other preference-based features

**[Advanced Features Setup](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Advanced-Features)**: A more comprehensive setup that includes the iFrameWnd and enables:
- Heartbeat Monitoring
- Remote SW Updates
- Account Logging
- Online/Offline status tracking

If you only need basic features like themes and filters, this Quick Setup is all you need.

### Step 1: Add the User Prefs Field

1. Go to your **Accounts** table in the Builder
2. Add a new field:
   - **Name**: `User Prefs`
   - **Type**: Paragraph Text
3. Leave all other settings at default

### Step 2: Create the My Preferences Page

1. Go to **Utility Pages** (at the bottom of the Pages view in the Builder)
2. Edit the **Account Settings** page
3. Add a menu:
   - **Title**: `My Settings`
   - Move it to the top of the page
4. Add a link to a new page:
   - **Title**: `My Preferences`
5. Enter the new page and add a **Form** view:
   - Updates the currently logged-in account
   - **Title**: `My Preferences`
   - **Field**: User Prefs
   - Submit rule: auto-reload

### Step 3: Add the _theme Keyword

To enable the Theme Editor button in My Preferences:

1. In the **My Preferences** view you just created
2. Edit the view title to: `My Preferences _theme`

The `_theme` keyword tells KTL to display the Theme Editor button for this view.

### That's It!

Users can now access My Preferences from Account Settings to configure their theme and other preferences. The Theme Editor will appear as a button in the view, along with a Hotkeys button. The raw User Prefs text field itself is hidden: KTL manages its content. Accounts with the **Developer** role also see the developer checkboxes (Show View ID, Show DebugWnd, etc.) on this page. To open some of those to other roles, override the `allowShowPrefs()` callback in your app's code, see [Customizing Features](https://github.com/cortexrd/Knack-Toolkit-Library/wiki/Customizing-Features).
