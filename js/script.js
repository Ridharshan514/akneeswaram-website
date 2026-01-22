document.addEventListener('DOMContentLoaded', () => {

    // --- AOS Init (Global Motion) ---
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100
        });
    }

    // --- Hero Slider ---
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 6000;

    function nextSlide() {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    if (slides.length > 0) setInterval(nextSlide, slideInterval);

    // --- Count Up Animation (Live Statistics) ---
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const finalValue = parseInt(el.getAttribute('data-count'));
                    if (!isNaN(finalValue)) {
                        animateValue(el, 0, finalValue, 2000);
                    }
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(el => observer.observe(el));
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                // Add plus if needed
                if (end > 10) obj.innerHTML += "+";
            }
        };
        window.requestAnimationFrame(step);
    }

    // --- JOIN WITH US MODAL LOGIC ---
    const joinModal = document.getElementById('joinModal');
    // FIX: Target only BUTTONS to prevent links from triggering modal
    const joinBtns = document.querySelectorAll('button.btn-join');
    const closeBtn = document.querySelector('.close-modal');
    const joinForm = document.getElementById('joinForm');

    if (joinBtns.length > 0 && joinModal) {
        joinBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                joinModal.classList.add('active');
            });
        });

        closeBtn.addEventListener('click', () => {
            joinModal.classList.remove('active');
        });

        // Close on background click
        joinModal.addEventListener('click', (e) => {
            if (e.target === joinModal) {
                joinModal.classList.remove('active');
            }
        });

        // Form Submission Simulation
        if (joinForm) {
            joinForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('join-name').value;
                const phone = document.getElementById('join-phone').value;

                if (name && phone) {
                    alert(`Thank you ${name}! We will contact you at ${phone}.`);
                    joinForm.reset();
                    joinModal.classList.remove('active');
                }
            });
        }
    }

});

