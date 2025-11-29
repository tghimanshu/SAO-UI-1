/**
 * @file detect-drag.js
 * @description Handles global mouse events to detect vertical drag gestures
 * and trigger the options menu activation.
 */

/**
 * Stores the starting Y-coordinate of a mouse drag event.
 * @type {number}
 */
var startY = 0;

/**
 * Stores the ending Y-coordinate of a mouse drag event.
 * @type {number}
 */
var endY = 0;

/**
 * The DOM element that listens for drag events.
 * Typically the body or a specific container.
 * @type {HTMLElement}
 */
var dragArea = document.getElementById('sao-detect-drag');

/**
 * Event listener for 'mousedown' to capture the start position of a drag.
 * Updates the global `startY` variable.
 */
dragArea.addEventListener("mousedown", function(e){
    startY = e.clientY;
}, false);

/**
 * Event listener for 'mouseup' to capture the end position of a drag.
 * Updates the global `endY` variable and calls `activateOptions`.
 */
dragArea.addEventListener("mouseup", function(e){
    endY = e.clientY;
    activateOptions(startY, endY);
}, false);
