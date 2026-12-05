
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
    const pageWrapper = document.getElementById("pageWrapper");
    const navbar = document.querySelector(".navbar");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const backdrop = document.getElementById("menuBackdrop");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");

    if (!pageWrapper) return;

    // Mobile navigation
    function openMenu() {
        navLinks?.classList.add("active");
        backdrop?.classList.add("active");
        hamburger?.setAttribute("aria-expanded", "true");

        const icon = hamburger?.querySelector("i");
        if (icon) {
            icon.classList.replace("fa-bars", "fa-xmark");
        }

        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        navLinks?.classList.remove("active");
        backdrop?.classList.remove("active");
        hamburger?.setAttribute("aria-expanded", "false");

        const icon = hamburger?.querySelector("i");
        if (icon) {
            icon.classList.replace("fa-xmark", "fa-bars");
        }

        document.body.style.overflow = "";
    }

    hamburger?.addEventListener("click", () => {
        if (navLinks?.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    backdrop?.addEventListener("click", closeMenu);

    links.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    // Navbar shadow and back-to-top button
    function handleScroll() {
        const scrollPosition = pageWrapper.scrollTop;

        navbar?.classList.toggle("scrolled", scrollPosition > 20);
        backToTop?.classList.toggle("show", scrollPosition > 350);
    }

    pageWrapper.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Back to top
    backToTop?.addEventListener("click", () => {
        pageWrapper.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Active navigation link
    function updateActiveLink() {
        let currentSection = "home";

        sections.forEach(section => {
            const sectionTop =
                section.getBoundingClientRect().top -
                pageWrapper.getBoundingClientRect().top;

            if (sectionTop <= 150) {
                currentSection = section.id;
            }
        });

        links.forEach(link => {
            const active = link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    pageWrapper.addEventListener("scroll", updateActiveLink, {
        passive: true
    });

    updateActiveLink();

    // Section reveal animation
    const cards = document.querySelectorAll(".section-card");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: pageWrapper,
            threshold: 0.08
        });

        cards.forEach(card => revealObserver.observe(card));
    } else {
        cards.forEach(card => card.classList.add("visible"));
    }

    // Close mobile navigation when resizing to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
});
