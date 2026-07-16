/**
 * Vesta Bella Restaurant - Hero Image Slider (jQuery)
 * Creates a fade-in-out slider for the hero section of the home page.
 */

$(document).ready(function() {
    const slides = $(".slide");
    const nextBtn = $(".slider-btn.next");
    const prevBtn = $(".slider-btn.prev");
    let currentIndex = 0;
    let slideInterval;
    const intervalTime = 6000; // 6 seconds auto-transition

    // Return if slider doesn't exist on page
    if (slides.length === 0) return;

    // Show initial slide
    showSlide(currentIndex);
    startSlider();

    // Event Handlers
    nextBtn.on("click", function() {
        resetSlider();
        nextSlide();
    });

    prevBtn.on("click", function() {
        resetSlider();
        prevSlide();
    });

    // Helper functions
    function showSlide(index) {
        // Hide all slides
        slides.removeClass("active").css("opacity", 0);
        
        // Show current slide with smooth jQuery fade
        const currentSlide = slides.eq(index);
        currentSlide.addClass("active").animate({ opacity: 1 }, 800);
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(currentIndex);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    function resetSlider() {
        clearInterval(slideInterval);
        startSlider();
    }
});
