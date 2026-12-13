/**
 * functie sluit elk type menu
 * @param {Element} toggle - de knop van het menu
 */
function closeMenu(toggle) {
	toggle.setAttribute('aria-expanded', 'false');
	toggle.getAttribute('aria-controls');
	let menu = document.getElementById(toggle.getAttribute('aria-controls'));
	if (menu.getAttribute('id').indexOf('dropdown') >= 0) {
		menu.setAttribute('hidden', '');
	}
}

/**
 * functie opent elk type menu
 * @param {Element} toggle - de knop van het menu
 */
function openMenu(toggle) {
	toggle.setAttribute('aria-expanded', 'true');
	toggle.getAttribute('aria-controls');
	let menu = document.getElementById(toggle.getAttribute('aria-controls'));
	if (menu.getAttribute('id').indexOf('dropdown') >= 0) {
		menu.removeAttribute('hidden');
	}
}

function closeExpandedDropdownToggles() {
	const dropdownToggles = siteNav.querySelectorAll('[data-has-children] > [aria-expanded="true"]');
	dropdownToggles.forEach(toggle => closeMenu(toggle));
}

function closeAllMenus() {
	menuToggle.setAttribute('aria-expanded', 'false');
	closeExpandedDropdownToggles();
}

function handleDocumentChange() {
	if (mediaQuery.matches) {
		menuToggle.setAttribute('hidden', '');
		// siteNav.removeAttribute('hidden');
	} else {
		menuToggle.removeAttribute('hidden');
	}
}

/**
 * Functie opent of sluit een menu
 * @param {Event} event
 */
function toggleMenu(event) {
	if (this.getAttribute('aria-expanded') === 'false') {
		// sluit bij openen eerst alle geopende dropdowns
		// const openDropdowns = siteNav.querySelectorAll('[data-has-children] > [aria-expanded="true"]');
		// openDropdowns.forEach(dropdown => closeMenu(dropdown));
		closeExpandedDropdownToggles();
		openMenu(event.currentTarget);
	} else {
		closeMenu(event.currentTarget);
	}
}

// De klasse script op de body betekent dat het script is geladen.
document.body.classList.add('script');
// Een media query op 768px markeert het verschil tussen mobiel en tablet
const mediaQuery = window.matchMedia('(min-width: 768px)');
mediaQuery.addEventListener('change', handleDocumentChange);

const menuToggle = document.createElement('button');
menuToggle.setAttribute('type', 'button');
menuToggle.setAttribute('aria-controls', 'site-nav');
menuToggle.setAttribute('aria-expanded', 'false');
if (mediaQuery.matches) {
	menuToggle.setAttribute('hidden', '');
}
menuToggle.addEventListener('click', toggleMenu);

const menuToggleLabel = document.createElement('span');
menuToggleLabel.classList.add('screen-reader-text');
menuToggleLabel.innerText = 'Sitenavigatie';

menuToggle.appendChild(menuToggleLabel);

const siteHeader = document.querySelector('.site-header');
siteHeader.insertBefore(menuToggle, siteHeader.firstElementChild);

const siteNav = document.querySelector('.site-nav');
// siteNav.setAttribute('visibilty', 'hidden');

const generateId = parent => parent + Math.floor(Math.random() * 999);
const icon = `
<svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
<path fill="currentColor" d="M5.293 9.707l6 6c0.391 0.391 1.024 0.391 1.414 0l6-6c0.391-0.391 0.391-1.024 0-1.414s-1.024-0.391-1.414 0l-5.293 5.293-5.293-5.293c-0.391-0.391-1.024-0.391-1.414 0s-0.391 1.024 0 1.414z"></path>
</svg>
`;
const dropdowns = document.querySelectorAll('.site-nav li > ul');
dropdowns.forEach((dropdown, index) => {
	dropdown.parentElement.setAttribute('data-has-children', '');
	let dropdownToggle = document.createElement('button');
	let dropdownLabel = dropdown.parentElement.querySelector('span');
	let dropdownId = `${ generateId('dropdown') }_${ dropdown.localName }-${ index }`;
	dropdownToggle.setAttribute('aria-controls', dropdownId);
	dropdownToggle.setAttribute('aria-expanded', 'false');
	dropdownToggle.innerText = dropdownLabel.innerHTML;
	dropdownToggle.innerHTML += icon;
	dropdownToggle.addEventListener('click', toggleMenu);
	dropdownLabel.replaceWith(dropdownToggle);
	dropdown.setAttribute('id', dropdownId);
	dropdown.setAttribute('hidden', '');
	dropdown.addEventListener('keyup', event => {
		if (event.key === 'Escape') {
			closeMenu(dropdownToggle);
			dropdownToggle.focus();
		}
	});
});

document.addEventListener('keyup', event => {
	if (event.key === 'Tab') {
		if (!siteNav.contains(document.activeElement)) {
			closeAllMenus();
		}
	}
});

window.addEventListener('click', event => {
	if (event.target !== menuToggle) {
		if (!siteNav.contains(event.target)) {
			closeAllMenus();
		}
	}
});

const currentPage = window.location.pathname;
const siteNavTopLevelLinks = document.querySelectorAll('.site-nav > ul > li > a[href]');
for (const link of siteNavTopLevelLinks) {
	link.removeAttribute('aria-current');
	if (currentPage.indexOf('index') >= 0 && link.innerHTML.toLowerCase() === 'home') {
		link.setAttribute('aria-current', 'page');
	} else if (currentPage.indexOf(link.innerHTML.toLowerCase().substring(0, 3)) >= 0) {
		link.setAttribute('aria-current', 'page');
	}
}
const siteNavDropdowns = siteNav.querySelectorAll('[data-has-children]')
for (const siteNavDropdown of siteNavDropdowns ) {
	let dropdownLinks = siteNavDropdown.querySelectorAll('a[href]');
	for (const dropdownLink of dropdownLinks) {
		if (currentPage.indexOf(dropdownLink.innerHTML.toLowerCase().substring(0, 3)) >= 0) {
			dropdownLink.setAttribute('aria-current', 'page');
			siteNavDropdown.querySelector('button').setAttribute('aria-current', 'true');
		}
	}
}
handleDocumentChange();

