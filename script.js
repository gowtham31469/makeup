// Portfolio Lightbox
document.addEventListener('DOMContentLoaded', function() {
    const portfolioItems = document.querySelectorAll('.portfolio-item img');
    
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4';
            
            const img = document.createElement('img');
            img.src = this.src;
            img.className = 'max-w-4xl max-h-[90vh] object-contain rounded-lg';
            
            const caption = document.createElement('div');
            caption.className = 'absolute bottom-4 left-0 right-0 text-center text-white';
            caption.innerHTML = `<h3 class="text-xl font-['Playfair_Display'] font-semibold">${this.alt}</h3>`;
            
            const closeButton = document.createElement('button');
            closeButton.className = 'absolute top-4 right-4 text-white text-2xl hover:text-pink-500 transition-colors';
            closeButton.innerHTML = '×';
            
            modal.appendChild(img);
            modal.appendChild(caption);
            modal.appendChild(closeButton);
            document.body.appendChild(modal);
            
            // Close modal on click
            modal.addEventListener('click', function(e) {
                if (e.target === modal || e.target === closeButton) {
                    modal.remove();
                }
            });
            
            // Close modal on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    modal.remove();
                }
            });
        });
    });
});

// Form Submission
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', formData);
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Image Loading Optimization
document.querySelectorAll('img').forEach(img => {
    // Add loading animation
    img.classList.add('loading');
    
    // Remove loading animation when image is loaded
    img.addEventListener('load', function() {
        this.classList.remove('loading');
    });
    
    // Handle loading errors
    img.addEventListener('error', function() {
        this.src = 'https://placehold.co/400x500?text=Image+Not+Found';
        this.classList.remove('loading');
    });
});

// Hero Section Slider
// Ensure this runs after DOM is loaded
window.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    let current = 0;
    let timer;

    function showSlide(idx) {
        slides.forEach((slide, i) => {
            if (i === idx) {
                slide.style.opacity = '1';
                slide.style.zIndex = '2';
                slide.style.pointerEvents = 'auto';
            } else {
                slide.style.opacity = '0';
                slide.style.zIndex = '1';
                slide.style.pointerEvents = 'none';
            }
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('bg-brand', i === idx);
            dot.classList.toggle('bg-white', i !== idx);
        });
        current = idx;
    }

    function nextSlide() {
        showSlide((current + 1) % slides.length);
    }
    function prevSlide() {
        showSlide((current - 1 + slides.length) % slides.length);
    }
    function startAutoSlide() {
        timer = setInterval(nextSlide, 4000);
    }
    function stopAutoSlide() {
        clearInterval(timer);
    }

    if (nextBtn && prevBtn && slides.length > 0) {
        nextBtn.addEventListener('click', () => { stopAutoSlide(); nextSlide(); startAutoSlide(); });
        prevBtn.addEventListener('click', () => { stopAutoSlide(); prevSlide(); startAutoSlide(); });
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => { stopAutoSlide(); showSlide(i); startAutoSlide(); });
        });
        showSlide(0);
        startAutoSlide();
    }
}); 