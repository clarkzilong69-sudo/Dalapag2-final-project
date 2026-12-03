# Acceptance Criteria
<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->


# Acceptance Criteria

## Feature 1: Search and Filter Directory

- AC1:  When I enter a keyword in the search bar on the directory page, only matching study spaces are displayed
- AC2: When I select filters for noise level, seating capacity, facilities, or operating hours, the list updates to show only spaces matching all selected criteria.
- AC3: When no study spaces match my search or filter criteria, a "No matching study spaces found" message is displayed.

## Feature 2: Study Space Details Modal

- AC1: When I click on a study space in the directory, a modal opens displaying its noise level, seating capacity, facilities, and operating hours.
- AC2: When I click the close button or press Escape while the modal is open, the modal closes.
- AC3: When I open the modal on a mobile screen, all details and buttons fit within the viewport without overflowing.

## Feature 3: Favorites

- AC1: When I click the Favorite button on a study space card or modal, the space is added to my Favorites list.
- AC2: When I click the Favorite button on an already-favorited study space, it is removed from the list.
- AC3: When I open the Favorites view or refresh the page, my saved favorite study spaces remain listed.

## Feature 4: Light/Dark Mode

- AC1: When I click the theme button, the website switches between light and dark mode.
- AC2: When I refresh the page, the selected theme remains saved.

## Feature 5: Responsive Navigation

- AC1: The navigation links are accessible on desktop and mobile screens.
- AC2: Navigation elements adjust to different screen sizes.
