/* =========================
   KIAN STUDIO
   MAIN WEBSITE SCRIPT
========================= */

document.addEventListener("DOMContentLoaded", () => {


    /* INTRO */

    const intro = document.getElementById("intro");

    window.addEventListener("load", () => {

        setTimeout(() => {
            intro?.classList.add("hide");
        }, 2200);

    });


    /* HEADER SCROLL */

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    /* MOBILE MENU */

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    menuToggle?.addEventListener("click", () => {

        navigation?.classList.toggle("open");

        menuToggle.classList.toggle("active");

    });


    navigation?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            menuToggle?.classList.remove("active");

        });

    });


    /* LANGUAGE */

    const languageButton = document.getElementById("languageButton");

    let currentLanguage = localStorage.getItem("kian-language") || "fa";


    function changeLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "fa" ? "rtl" : "ltr";

        document.body.classList.toggle(
            "english",
            language === "en"
        );


        document.querySelectorAll("[data-fa][data-en]").forEach(element => {

            element.innerHTML =
                element.getAttribute(
                    language === "fa" ? "data-fa" : "data-en"
                );

        });


        if (languageButton) {

            languageButton.textContent =
                language === "fa" ? "EN" : "FA";

        }


        localStorage.setItem("kian-language", language);

    }


    languageButton?.addEventListener("click", () => {

        changeLanguage(
            currentLanguage === "fa" ? "en" : "fa"
        );

    });


    changeLanguage(currentLanguage);


    /* SCROLL REVEAL */

    const revealElements = document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });


        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* PARTICLES */

    const particlesContainer = document.getElementById("particles");

    if (particlesContainer) {

        for (let i = 0; i < 45; i++) {

            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";

            particle.style.top = Math.random() * 100 + "%";

            particle.style.animationDuration =
                (8 + Math.random() * 15) + "s";

            particle.style.animationDelay =
                (Math.random() * 10) + "s";

            particlesContainer.appendChild(particle);

        }

    }


    /* CUSTOM CURSOR */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;


    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            if (cursorDot) {

                cursorDot.style.left = mouseX + "px";
                cursorDot.style.top = mouseY + "px";

            }

        });


        function animateCursor() {

            ringX += (mouseX - ringX) * .15;
            ringY += (mouseY - ringY) * .15;

            if (cursorRing) {

                cursorRing.style.left = ringX + "px";
                cursorRing.style.top = ringY + "px";

            }

            requestAnimationFrame(animateCursor);

        }

        animateCursor();


        document.querySelectorAll("a, button").forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursorRing?.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursorRing?.classList.remove("hover");
            });

        });

    }


    /* SCROLL PROGRESS */

    const scrollProgress = document.getElementById("scrollProgress");


    function updateScrollProgress() {

        if (!scrollProgress) return;

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            scrollable > 0
                ? (window.scrollY / scrollable) * 100
                : 0;

        scrollProgress.style.width = progress + "%";

    }


    window.addEventListener("scroll", updateScrollProgress);

    updateScrollProgress();


    /* HERO PARALLAX */

    const heroScene = document.getElementById("heroScene");

    if (
        heroScene &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        heroScene.addEventListener("mousemove", event => {

            const rect = heroScene.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - .5;

            const y =
                (event.clientY - rect.top) / rect.height - .5;

            heroScene.style.transform =
                `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;

        });


        heroScene.addEventListener("mouseleave", () => {

            heroScene.style.transform =
                "perspective(1000px) rotateY(0) rotateX(0)";

        });

    }


    /* IMAGE FALLBACK */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            console.warn("Image not found:", img.src);

        });

    });


    /* RIP LINK SAFETY */

    const ripLinks = document.querySelectorAll(
        '.rip-link, .footer-rip'
    );

    ripLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation?.classList.remove("open");

        });

    });


    console.log("KIAN STUDIO WEBSITE LOADED");

});