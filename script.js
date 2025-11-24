// Banner Carousel
document.addEventListener('DOMContentLoaded', () => {
    let bannerIndex = 0;
    const banners = document.querySelectorAll('.banner-item');

    if (banners.length > 0) {
        function showBanner() {
            banners.forEach(banner => banner.classList.remove('active'));
            banners[bannerIndex].classList.add('active');
            bannerIndex = (bannerIndex + 1) % banners.length;
        }

        setInterval(showBanner, 5000);
    }

    // Smooth scroll on load for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Modal Functions
function openModal() {
    const modal = document.getElementById('applicationModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('applicationModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('applicationModal');
    if (event.target === modal) {
        closeModal();
    }
}

// FAQ Toggle
function toggleFaq(element) {
    // Close other active items (optional, but good for UX)
    // const currentActive = document.querySelector('.faq-item.active');
    // if (currentActive && currentActive !== element) {
    //     currentActive.classList.remove('active');
    // }
    
    element.classList.toggle('active');
}

// Form Submit
function handleSubmit(event) {
    event.preventDefault();
    const btn = event.target.querySelector('.submit-btn');
    const originalText = btn.textContent;
    
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        alert('Application received! We\'ll contact you on WhatsApp within 24 hours.');
        closeModal();
        event.target.reset();
        btn.textContent = originalText;
        btn.disabled = false;
    }, 1500);
}

