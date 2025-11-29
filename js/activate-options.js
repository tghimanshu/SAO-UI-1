/**
 * Global state to track if the options menu is currently active.
 * @type {boolean}
 */
active = false;

/**
 * Toggles the visibility of the options menu based on the drag distance and direction.
 *
 * If the user drags downwards significantly, the options menu becomes active.
 * If the user drags upwards significantly, the options menu is hidden.
 *
 * @param {number} sY - The starting Y-coordinate of the drag event.
 * @param {number} eY - The ending Y-coordinate of the drag event.
 * @returns {void}
 */
function activateOptions(sY, eY) {
	var options = document.getElementById('sao-options');
	var dragDistance = 50;

	if ( (sY + dragDistance) < eY ) {

		if ( active == false ) {
			options.className = 'active';
			active = true;
		}

	} else if ( (sY - dragDistance) > eY ) {
		if ( active == true ) {
			options.className = '';
			active = false;
		}
	}
}
