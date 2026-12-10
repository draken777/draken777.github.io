// Role card: tap to reveal, hides itself after a few seconds (like the Mafia app).
(function () {
    var card = document.getElementById('roleCard');
    if (card) {
        var timer;
        card.addEventListener('click', function () {
            var revealed = card.classList.toggle('revealed');
            card.setAttribute('aria-pressed', revealed ? 'true' : 'false');
            card.setAttribute('aria-label', revealed
                ? 'Role card showing: Web developer. Press to hide.'
                : 'Role card. Press to reveal my role.');
            clearTimeout(timer);
            if (revealed) {
                timer = setTimeout(function () {
                    card.classList.remove('revealed');
                    card.setAttribute('aria-pressed', 'false');
                    card.setAttribute('aria-label', 'Role card. Press to reveal my role.');
                }, 8000);
            }
        });
    }

    // Header border once the page scrolls.
    var header = document.querySelector('.site-header');
    if (header) {
        var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
