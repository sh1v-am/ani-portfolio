
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("mainNavbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navLinks");
    const menuBackdrop = document.getElementById("menuBackdrop");
    const backToTop = document.getElementById("backToTop");

    /* =====================================
       1. MOBILE NAVIGATION
    ===================================== */

    function openMenu() {
        navMenu?.classList.add("active");
        menuBackdrop?.classList.add("active");
        hamburger?.setAttribute("aria-expanded", "true");

        const icon = hamburger?.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }
    }

    function closeMenu() {
        navMenu?.classList.remove("active");
        menuBackdrop?.classList.remove("active");
        hamburger?.setAttribute("aria-expanded", "false");

        const icon = hamburger?.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }

    hamburger?.addEventListener("click", () => {
        const isOpen = navMenu?.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    menuBackdrop?.addEventListener("click", closeMenu);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    /* =====================================
       2. SMOOTH NAVIGATION
    ===================================== */

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            const navbarHeight = navbar?.offsetHeight || 0;
            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight -
                12;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            closeMenu();
        });
    });

    /* =====================================
       3. ACTIVE NAVBAR LINK ON SCROLL
    ===================================== */

    function updateActiveLink() {
        if (!sections.length) return;

        const navbarHeight = navbar?.offsetHeight || 0;

        // The reference line is just below the navbar.
        const referenceLine = navbarHeight + window.innerHeight * 0.30;

        let currentSection = sections[0];

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();

            if (
                rect.top <= referenceLine &&
                rect.bottom > referenceLine
            ) {
                currentSection = section;
            }
        });

        // At the bottom of the page, keep Contact highlighted.
        const atPageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (atPageBottom) {
            currentSection = document.getElementById("contact") || currentSection;
        }

        navLinks.forEach((link) => {
            const isActive =
                link.getAttribute("href") === `#${currentSection.id}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    /* =====================================
       4. NAVBAR SCROLL EFFECT
    ===================================== */

    let scrollTicking = false;

    function updateScrollEffects() {
        const scrollPosition = window.scrollY;

        navbar?.classList.toggle("scrolled", scrollPosition > 40);

        backToTop?.classList.toggle("visible", scrollPosition > 400);

        updateActiveLink();

        scrollTicking = false;
    }

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateScrollEffects);
            scrollTicking = true;
        }
    }, { passive: true });

    window.addEventListener("resize", updateScrollEffects);

    /* =====================================
       5. BACK TO TOP
    ===================================== */

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    /* =====================================
       6. REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    /* =====================================
       7. CLOSE MOBILE MENU ON OUTSIDE CLICK
    ===================================== */

    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navMenu?.contains(event.target);
        const clickedHamburger = hamburger?.contains(event.target);

        if (!clickedInsideMenu && !clickedHamburger) {
            closeMenu();
        }
    });

    /* =====================================
       8. INITIAL PAGE STATE
    ===================================== */

    updateScrollEffects();

    // Recalculate active section after the page finishes loading.
    window.addEventListener("load", updateScrollEffects);
});
