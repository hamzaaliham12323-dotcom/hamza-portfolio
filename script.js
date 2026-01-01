document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Scroll Animations (IntersectionObserver) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // --- 2. Filter System ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                    // Force reflow for animation to replay
                    card.classList.remove('active');
                    void card.offsetWidth;
                    card.classList.add('active');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // --- 3. Modal Logic ---
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalTech = document.getElementById('modal-tech');
    const modalDesc = document.getElementById('modal-desc');

    // Open Modal
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const imgSrc = card.querySelector('img').src;
            const title = card.getAttribute('data-title');
            const tech = card.getAttribute('data-tech');
            const desc = card.getAttribute('data-desc');

            modalImg.src = imgSrc;
            modalTitle.textContent = title;
            modalTech.textContent = tech;
            modalDesc.textContent = desc;

            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent bg scroll
        });
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore bg scroll
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});