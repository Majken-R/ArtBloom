
const menuToggle = document.querySelector('#menuToggle');
const sidebar = document.querySelector('#sidebar');
const scrim = document.querySelector('#mobileScrim');
const searchInput = document.querySelector('#searchInput');

const categoryChips = [
    ...document.querySelectorAll('.category-chip')
];

// Close mobile menu
function closeMenu() {
    sidebar.classList.remove('open');
    scrim.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
}

// Open and close mobile menu
menuToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');

    scrim.classList.toggle('show', isOpen);

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );
});

scrim.addEventListener('click', closeMenu);

// Navigation
for (const link of document.querySelectorAll('.nav-link')) {
    link.addEventListener('click', () => {
        document.querySelector('.nav-link.active')
            ?.classList.remove('active');

        link.classList.add('active');
        closeMenu();
    });
}

// Category selection
for (const chip of categoryChips) {
    chip.addEventListener('click', () => {
        const selected = chip.classList.toggle('selected');

        chip.setAttribute(
            'aria-pressed',
            String(selected)
        );
    });
}

// Category search
searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();

    for (const chip of categoryChips) {
        const matches = chip.dataset.category
            .toLowerCase()
            .includes(query);

        chip.hidden = Boolean(query) && !matches;
    }
});
