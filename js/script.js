/**
 * Vesta Bella Restaurant - Core JS Scripts
 * Handles navigation drawer, active pages state, scroll to top,
 * canvas particle effects, and interactive elements.
 */

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollToTop();
    highlightActiveLink();
    updateFooterYear();
    updateNavbarState();
});

/**
 * Responsive Mobile Navigation Toggle
 */
function initNavigation() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector("nav ul");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Close menu if user clicks outside
        document.addEventListener("click", (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            }
        });

        // Close menu on resizing past mobile break
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                menuToggle.classList.remove("active");
                navLinks.classList.remove("active");
            }
        });
    }
}

/**
 * Highlight the current active link in the navigation bar
 */
function highlightActiveLink() {
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1) || "index.html";
    
    const navItems = document.querySelectorAll("nav ul li a");
    navItems.forEach(link => {
        const href = link.getAttribute("href");
        if (href === pageName || (pageName === "index.html" && href === "")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

/**
 * Scroll to Top Button Action
 */
function initScrollToTop() {
    const scrollTopBtn = document.querySelector(".scroll-to-top");

    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        });

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
}

/**
 * Handle dynamic login/dashboard navbar state and session management
 */
function updateNavbarState() {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const navLinks = document.querySelectorAll("nav ul li a");
    
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === "dashboard.html") {
            if (!isLoggedIn) {
                link.parentElement.style.display = "none"; // Hide Dashboard tab if not logged in
            } else {
                link.parentElement.style.display = "block"; // Show Dashboard if logged in
            }
        }
        if (href === "login.html") {
            if (isLoggedIn) {
                link.textContent = "Logout";
                link.setAttribute("href", "#");
                link.classList.remove("active");
                // Remove existing click handlers and add Logout handler
                link.onclick = (e) => {
                    e.preventDefault();
                    if (confirm("Are you sure you want to log out?")) {
                        sessionStorage.removeItem("isLoggedIn");
                        alert("You have been logged out successfully.");
                        window.location.href = "index.html";
                    }
                };
            } else {
                link.textContent = "Login";
                link.setAttribute("href", "login.html");
                link.onclick = null;
            }
        }
    });
}

/**
 * Automatically update footer copyright year
 */
function updateFooterYear() {
    const yearSpan = document.getElementById("copyright-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}
