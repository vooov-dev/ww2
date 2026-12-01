export default function () {
	const TRANSITION_INTO = '.0s';
	const TRANSITION_OUT = '.25s';

	const root = document.documentElement;
	const mainMenu = document.getElementById('headerNav');
	const menuItemList = document.querySelectorAll('#headerNav .nav-item');

	menuItemList.forEach((menuItem) => {
		menuItem.addEventListener('mouseenter', (event) => mouseHandle(event));
		menuItem.addEventListener('mouseleave', (event) => mouseHandle(event));
	});

	function mouseHandle(event) {
		const toElement = event.relatedTarget;
		if (mainMenu.contains(toElement) && toElement !== mainMenu) {
			console.log('Into');
			root.style.setProperty('--main-menu-transition', TRANSITION_INTO);
		} else {
			root.style.setProperty('--main-menu-transition', TRANSITION_OUT);
			console.log('Out');
		}
	}
}
