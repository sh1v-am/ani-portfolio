
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
    const pageWrapper = document.getElementById("pageWrapper");
    const navbar = document.querySelector(".navbar");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const backdrop = document.getElementById("menuBackdrop");
    const backToTop = document.getElementById("backToTop");

    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("#main-content section[id]");

    if (!pageWrapper || !navLinks || !hamburger) {
        console.error("Navigation elements are missing. Check your HTML IDs.");
        return;
    }

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    function openMenu() {
        navLinks.classList.add("active");
        backdrop?.classList.add("active");

        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", "Close navigation menu");

        const icon = hamburger.querySelector("i");
        if (icon) {
            icon.className = "fas fa-xmark";
        }

        pageWrapper.style.overflowY = "hidden";
    }

    function closeMenu() {
        navLinks.classList.remove("active");
        backdrop?.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");

        const icon = hamburger.querySelector("i");
        if (icon) {
            icon.className = "fas fa-bars";
        }

        pageWrapper.style.overflowY = "";
    }

    hamburger.addEventListener("click", () => {
        const isOpen = navLinks.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu after clicking a navigation link
    links.forEach(link => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });

    // Close menu when clicking outside
    backdrop?.addEventListener("click", closeMenu);

    // Close menu using Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close mobile menu when switching to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // =====================================
    // ACTIVE NAVIGATION HIGHLIGHT
    // =====================================

    function updateActiveLink() {
        const activationLine =
            pageWrapper.getBoundingClientRect().top +
            Math.min(150, pageWrapper.clientHeight * 0.25);

        let activeSection = sections[0]?.id;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();

            // Highlight the section containing the activation line
            if (
                rect.top <= activationLine &&
                rect.bottom > activationLine
            ) {
                activeSection = section.id;
            }
        });

        // If the page is near the bottom, activate the last section
        const atBottom =
            pageWrapper.scrollTop + pageWrapper.clientHeight >=
            pageWrapper.scrollHeight - 5;

        if (atBottom && sections.length) {
            activeSection = sections[sections.length - 1].id;
        }

        links.forEach(link => {
            const isActive =
                link.getAttribute("href") === `#${activeSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    pageWrapper.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    window.addEventListener("resize", updateActiveLink);

    // =====================================
    // NAVBAR SHADOW
    // =====================================

    function updateNavbar() {
        navbar?.classList.toggle(
            "scrolled",
            pageWrapper.scrollTop > 20
        );
    }

    pageWrapper.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    // =====================================
    // BACK TO TOP
    // =====================================

    function updateBackToTop() {
        backToTop?.classList.toggle(
            "show",
            pageWrapper.scrollTop > 350
        );
    }

    pageWrapper.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    backToTop?.addEventListener("click", () => {
        pageWrapper.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // =====================================
    // SECTION REVEAL ANIMATION
    // =====================================

    const cards = document.querySelectorAll(".section-card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: pageWrapper,
            threshold: 0.05
        });

        cards.forEach(card => observer.observe(card));
    } else {
        cards.forEach(card => card.classList.add("visible"));
    }

    // =====================================
    // INITIALIZE
    // =====================================

    closeMenu();
    updateActiveLink();
    updateNavbar();
    updateBackToTop();
});
