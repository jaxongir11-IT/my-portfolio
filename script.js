/* =========================================================
   DOM ELEMENTS
========================================================= */

const html = document.documentElement;

const header = document.getElementById("header");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".nav-link");

const scrollProgress =
    document.getElementById("scrollProgress");

const backTop =
    document.getElementById("backTop");

const currentYear =
    document.getElementById("currentYear");

const contactForm =
    document.getElementById("contactForm");

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById("toastTitle");

const toastMessage =
    document.getElementById("toastMessage");

const toastClose =
    document.getElementById("toastClose");

const modal =
    document.getElementById("projectModal");

const modalClose =
    document.getElementById("modalClose");

const modalTitle =
    document.getElementById("modalTitle");

const modalCategory =
    document.getElementById("modalCategory");

const modalDescription =
    document.getElementById("modalDescription");

const modalTech =
    document.getElementById("modalTech");

const liveLink =
    document.getElementById("liveLink");

const githubLink =
    document.getElementById("githubLink");



/* =========================================================
   CURRENT YEAR
========================================================= */

currentYear.textContent =
    new Date().getFullYear();



/* =========================================================
   THEME
========================================================= */

const savedTheme =
    localStorage.getItem("portfolio-theme");

if (savedTheme) {

    html.setAttribute(
        "data-theme",
        savedTheme
    );

}

updateThemeIcon();


themeToggle.addEventListener("click", () => {

    const currentTheme =
        html.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark"
            ? "light"
            : "dark";

    html.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

    updateThemeIcon();

});


function updateThemeIcon() {

    const theme =
        html.getAttribute("data-theme");

    const icon =
        themeToggle.querySelector("i");

    if (theme === "dark") {

        icon.className =
            "fa-solid fa-sun";

    } else {

        icon.className =
            "fa-solid fa-moon";

    }

}



/* =========================================================
   MOBILE MENU
========================================================= */

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("open");

    menuToggle.classList.toggle("open");

});


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        menuToggle.classList.remove("open");

    });

});



/* =========================================================
   HEADER + SCROLL
========================================================= */

window.addEventListener("scroll", () => {

    const scrollY =
        window.scrollY;

    if (scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }


    /* Scroll progress */

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        documentHeight > 0
            ? (scrollY / documentHeight) * 100
            : 0;

    scrollProgress.style.width =
        `${progress}%`;


    /* Back to top */

    if (scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");


const observerNav =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const id =
                        entry.target.id;

                    navLinks.forEach(link => {

                        link.classList.remove(
                            "active"
                        );

                        if (
                            link.getAttribute(
                                "href"
                            ) === `#${id}`
                        ) {

                            link.classList.add(
                                "active"
                            );

                        }

                    });

                }

            });

        },
        {
            rootMargin:
                "-30% 0px -60% 0px"
        }
    );


sections.forEach(section => {

    observerNav.observe(section);

});



/* =========================================================
   REVEAL ANIMATION
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});



/* =========================================================
   COUNTER ANIMATION
========================================================= */

const counters =
    document.querySelectorAll(
        "[data-count]"
    );


let countersStarted = false;


function startCounters() {

    if (countersStarted) {
        return;
    }

    countersStarted = true;

    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.count
            );

        let current = 0;

        const increment =
            Math.max(
                1,
                Math.ceil(target / 50)
            );


        const timer =
            setInterval(() => {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(timer);

                }

                counter.textContent =
                    current;

            }, 30);

    });

}


const statsSection =
    document.querySelector(".stats");


const statsObserver =
    new IntersectionObserver(
        entries => {

            if (
                entries[0].isIntersecting
            ) {

                startCounters();

                statsObserver.disconnect();

            }

        },
        {
            threshold: 0.3
        }
    );


if (statsSection) {

    statsObserver.observe(
        statsSection
    );

}



/* =========================================================
   PROJECT FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

        button.classList.add("active");

        const filter =
            button.dataset.filter;


        projectCards.forEach(card => {

            const category =
                card.dataset.category;


            if (
                filter === "all" ||
                category === filter
            ) {

                card.classList.remove(
                    "hide"
                );

            } else {

                card.classList.add(
                    "hide"
                );

            }

        });

    });

});



/* =========================================================
   PROJECT DATA
========================================================= */

const projectData = {

    landing: {

        title:
            "Modern Landing Page",

        category:
            "WEB DEVELOPMENT",

        description:
            "Biznes va shaxsiy brendlar uchun yaratilgan zamonaviy, tezkor va barcha qurilmalarga mos landing page. Minimalistik dizayn va interaktiv JavaScript elementlari qo‘llanilgan.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsive Design"
        ],

        live:
            "#",

        github:
            "#"

    },


    dashboard: {

        title:
            "Analytics Dashboard",

        category:
            "DASHBOARD",

        description:
            "Foydalanuvchilar, daromad va faoliyat statistikalarini vizual tarzda ko‘rsatadigan professional analytics dashboard.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Chart.js"
        ],

        live:
            "#",

        github:
            "#"

    },


    mobile: {

        title:
            "Mobile App UI",

        category:
            "UI / UX",

        description:
            "Mobil ilova uchun ishlab chiqilgan zamonaviy UI/UX konsept. Foydalanuvchiga qulay navigatsiya va minimalistik interfeysga e’tibor berilgan.",

        technologies: [
            "UI/UX",
            "Figma",
            "CSS3",
            "Responsive Design"
        ],

        live:
            "#",

        github:
            "#"

    },


    shop: {

        title:
            "Online Store",

        category:
            "WEB DEVELOPMENT",

        description:
            "Mahsulotlarni ko‘rsatish, kategoriyalarni ajratish va foydalanuvchiga qulay xarid tajribasini yaratishga mo‘ljallangan online shop interfeysi.",

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "LocalStorage"
        ],

        live:
            "#",

        github:
            "#"

    }

};



/* =========================================================
   PROJECT MODAL
========================================================= */

const projectButtons =
    document.querySelectorAll(
        ".project-link"
    );


projectButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const projectId =
                button.dataset.project;

            const project =
                projectData[projectId];


            if (!project) {
                return;
            }


            modalTitle.textContent =
                project.title;

            modalCategory.textContent =
                project.category;

            modalDescription.textContent =
                project.description;


            modalTech.innerHTML =
                project.technologies
                    .map(
                        tech =>
                            `<span>${tech}</span>`
                    )
                    .join("");


            liveLink.href =
                project.live;

            githubLink.href =
                project.github;


            modal.classList.add("show");

            document.body.classList.add(
                "no-scroll"
            );

        }
    );

});


function closeModal() {

    modal.classList.remove("show");

    document.body.classList.remove(
        "no-scroll"
    );

}


modalClose.addEventListener(
    "click",
    closeModal
);


modal.querySelector(
    ".modal-overlay"
).addEventListener(
    "click",
    closeModal
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("show")
        ) {

            closeModal();

        }

    }
);



/* =========================================================
   TOAST
========================================================= */

let toastTimer;


function showToast(
    title,
    message,
    type = "success"
) {

    toastTitle.textContent =
        title;

    toastMessage.textContent =
        message;


    const icon =
        toast.querySelector(
            ".toast-icon i"
        );


    if (type === "error") {

        icon.className =
            "fa-solid fa-circle-exclamation";

    } else {

        icon.className =
            "fa-solid fa-check";

    }


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 4000);

}


toastClose.addEventListener(
    "click",
    () => {

        toast.classList.remove(
            "show"
        );

    }
);



/* =========================================================
   FORM VALIDATION
========================================================= */

function setError(
    input,
    message
) {

    const formGroup =
        input.parentElement;

    const error =
        formGroup.querySelector(
            ".error-message"
        );

    formGroup.classList.remove(
        "success"
    );

    formGroup.classList.add(
        "error"
    );

    error.textContent =
        message;

}


function setSuccess(input) {

    const formGroup =
        input.parentElement;

    const error =
        formGroup.querySelector(
            ".error-message"
        );

    formGroup.classList.remove(
        "error"
    );

    formGroup.classList.add(
        "success"
    );

    error.textContent =
        "";

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            );

        const email =
            document.getElementById(
                "email"
            );

        const message =
            document.getElementById(
                "message"
            );


        let valid = true;


        /* NAME */

        if (
            name.value.trim().length < 2
        ) {

            setError(
                name,
                "Ismingizni to‘g‘ri kiriting."
            );

            valid = false;

        } else {

            setSuccess(name);

        }


        /* EMAIL */

        if (
            !isValidEmail(
                email.value.trim()
            )
        ) {

            setError(
                email,
                "Email manzil noto‘g‘ri."
            );

            valid = false;

        } else {

            setSuccess(email);

        }


        /* MESSAGE */

        if (
            message.value.trim().length < 10
        ) {

            setError(
                message,
                "Xabar kamida 10 ta belgidan iborat bo‘lsin."
            );

            valid = false;

        } else {

            setSuccess(message);

        }


        if (!valid) {

            showToast(
                "Xatolik",
                "Iltimos, formani to‘g‘ri to‘ldiring.",
                "error"
            );

            return;

        }


        /*
            Bu demo front-end forma.

            Haqiqiy xabar yuborish uchun
            backend yoki Formspree / EmailJS
            kabi servis ulash kerak.
        */


        showToast(
            "Muvaffaqiyatli!",
            "Xabaringiz qabul qilindi."
        );


        contactForm.reset();


        document
            .querySelectorAll(
                ".form-group"
            )
            .forEach(group => {

                group.classList.remove(
                    "success"
                );

            });

    }
);



/* =========================================================
   INPUT REAL-TIME VALIDATION
========================================================= */

const inputs =
    contactForm.querySelectorAll(
        "input, textarea"
    );


inputs.forEach(input => {

    input.addEventListener(
        "input",
        () => {

            const value =
                input.value.trim();


            if (!value) {

                input.parentElement
                    .classList.remove(
                        "success",
                        "error"
                    );

                const error =
                    input.parentElement
                        .querySelector(
                            ".error-message"
                        );

                error.textContent =
                    "";

            }

        }
    );

});



/* =========================================================
   SMOOTH SCROLL
========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        event => {

            const href =
                anchor.getAttribute(
                    "href"
                );


            if (
                !href ||
                href === "#"
            ) {

                return;

            }


            const target =
                document.querySelector(
                    href
                );


            if (!target) {
                return;
            }


            event.preventDefault();


            const headerHeight =
                header.offsetHeight;


            const targetPosition =
                target.offsetTop -
                headerHeight;


            window.scrollTo({

                top:
                    targetPosition,

                behavior:
                    "smooth"

            });

        }
    );

});



/* =========================================================
   INITIALIZE
========================================================= */

window.dispatchEvent(
    new Event("scroll")
);