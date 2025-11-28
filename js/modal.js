/**
 * @file modal.js
 * @description Sets up the interaction for the message icon to trigger the modal popup.
 */

/**
 * The DOM element representing the message icon option.
 * @type {HTMLElement}
 */
var messageIcon = document.getElementById('message-icon');

/**
 * The content to be displayed in the modal popup.
 * Index 0 is the header, and subsequent indices are paragraphs.
 * @type {string[]}
 */
var messageContent = ['Message','Heathcliff has challenged you to a duel.','Type: 1 vs 1'];

/**
 * Event listener for the message icon click.
 * Triggers the `displayMessage` function with the predefined content.
 */
messageIcon.addEventListener('click', function(){
	displayMessage(messageContent);
});
