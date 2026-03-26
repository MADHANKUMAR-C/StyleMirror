document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clothingCards = document.querySelectorAll('.clothing-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.textContent.toLowerCase();

            clothingCards.forEach(card => {
                const category = card.dataset.category || card.querySelector('.category').textContent.toLowerCase();
                
                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        // card.style.transform = 'scale(1)'; // Removed to allow hover effect
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    // card.style.transform = 'scale(0.8)'; // Removed to allow hover effect
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Modal functionality for AR Try On
    const tryArBtns = document.querySelectorAll('.try-ar-btn');
    const demoCtaBtn = document.querySelector('.demo-cta .btn');
    const tryOnPage = 'stylemirror_v4%20(3).html';

    const goToTryOn = () => {
        window.location.href = tryOnPage;
    };

    // Redirect all "Try in AR" buttons
    tryArBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            goToTryOn();
        });
    });

    // Redirect "Try Interactive Demo Now" button
    if (demoCtaBtn) {
        demoCtaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            goToTryOn();
        });
    }
});
