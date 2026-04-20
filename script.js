// Function for buttons
window.sendPrompt = function(action) {
    const messages = {
        'book_now': 'Where would you like to travel today?',
        'book_seat': 'Select your preferred route to choose a seat.',
        'explore_routes': 'Here are the popular local routes in your city.',
        'download_app': 'Downloading SpotX for your device...'
    };
    alert(messages[action] || 'Action triggered: ' + action);
};

// Intersection Observer for fade-up animations
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // stop observing once visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.fade-up');
    elementsToAnimate.forEach((el, index) => {
        // Only set delay if not already set inline
        if (!el.style.getPropertyValue('--delay')) {
            el.style.setProperty('--delay', `${0.1}s`);
        }
        observer.observe(el);
    });

    // Generate random QR code cells
    const qrContainer = document.querySelector('.qr-code');
    if (qrContainer) {
        for (let i = 0; i < 49; i++) { // 7x7
            const cell = document.createElement('div');
            // Randomly assign class for QR pattern
            if (Math.random() > 0.4) {
                cell.classList.add('qr-cell');
            }
            qrContainer.appendChild(cell);
        }
        
        // Add robust corner pieces for realism
        const corners = [0, 1, 2, 6, 7, 13, 14, 20, 21, 28, 35, 42, 43, 44, 48];
        const cells = qrContainer.children;
        corners.forEach(idx => {
            if(cells[idx]) cells[idx].classList.add('qr-cell');
        });
    }
});
