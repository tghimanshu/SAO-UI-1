# Sword Art Online (SAO) UI Demo

This project is a web-based simulation of the user interface from the anime **Sword Art Online (SAO)**. It mimics the main menu interaction (swipe down to open) and modal popups.

## Features

*   **Gesture-based Menu**: Swipe/Drag down on the screen to open the main menu options, just like in the anime. Swipe/Drag up to close it.
*   **Modal System**: Click on the "Message" icon (the third option) to trigger a modal popup.
*   **Dynamic DOM Manipulation**: The modal is constructed and appended to the DOM dynamically using JavaScript.
*   **CSS Animations**: Smooth transitions for opening menus and popups.

## Getting Started

To run the project, simply open the `index.html` file in any modern web browser.

### Installation

No installation is required. You can clone the repository and open the file directly.

```bash
git clone <repository-url>
cd <repository-directory>
# Open index.html in your browser
```

## File Structure

*   `index.html`: The main entry point containing the HTML structure.
*   `css/`: Contains the stylesheets.
    *   `main.css`: General styles for the layout.
    *   `options.css`: Styles specific to the floating menu options.
    *   `popup.css`: Styles for the modal popup.
    *   `reset.css`: CSS reset for consistency across browsers.
*   `js/`: Contains the JavaScript logic.
    *   `detect-drag.js`: Listens for global mouse drag events to control the menu.
    *   `activate-options.js`: Contains the logic to toggle the menu class based on drag direction.
    *   `modal.js`: Sets up the event listener for the message icon.
    *   `modal-append.js`: Contains functions to build and append the modal HTML structure.

## Usage

1.  **Open Menu**: Click and drag downwards anywhere on the page. The menu icons will slide down.
2.  **Close Menu**: Click and drag upwards.
3.  **Open Message**: Click the third icon (Message Icon) in the menu. A "Duel Challenge" popup will appear.
4.  **Close Message**: Click the 'X' button in the popup footer.

## Documentation

The JavaScript code is fully documented with JSDoc comments. You can review the `.js` files in the `js/` directory for detailed explanations of functions and variables.
