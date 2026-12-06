const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        menuToggle.textContent = isOpen ? "×" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 760) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const consultationForm = document.getElementById("consultationForm");
const consultationMessage = document.getElementById("consultationMessage");

function prepareEmailForm(event, options) {
    event.preventDefault();

    const values = options.fields.map(function (id) {
        return document.getElementById(id);
    });

    if (values.some(function (field) { return !field || !field.value.trim(); })) {
        options.message.textContent = "Please complete all required fields.";
        options.message.className = "form-note form-error";
        return;
    }

    const emailField = document.getElementById(options.emailField);
    if (!emailField.checkValidity()) {
        options.message.textContent = "Please enter a valid email address.";
        options.message.className = "form-note form-error";
        emailField.focus();
        return;
    }

    // Replace this placeholder with a verified PHIN-VAR business address when it is available.
    const businessEmail = "YOUR_EMAIL_HERE";

    if (businessEmail === "YOUR_EMAIL_HERE") {
        options.message.textContent =
            "Your enquiry is ready, but PHIN-VAR's real contact email still needs to be configured.";
        options.message.className = "form-note";
        return;
    }

    const subject = encodeURIComponent(options.subject);
    const body = encodeURIComponent(options.body(values));

    options.message.textContent = "Opening your email application...";
    options.message.className = "form-note";
    window.location.href =
        "mailto:" + businessEmail +
        "?subject=" + subject +
        "&body=" + body;
}

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        prepareEmailForm(event, {
            fields: ["name", "email", "project", "message"],
            emailField: "email",
            subject: "PHIN-VAR Project Enquiry",
            message: formMessage,
            body: function (values) {
                return "Name: " + values[0].value.trim() +
                    "\nEmail: " + values[1].value.trim() +
                    "\nEnquiry type: " + values[2].value +
                    "\n\nMessage:\n" + values[3].value.trim();
            }
        });
    });
}

if (consultationForm) {
    consultationForm.addEventListener("submit", function (event) {
        prepareEmailForm(event, {
            fields: ["consultName", "consultEmail", "consultTopic", "consultMessage"],
            emailField: "consultEmail",
            subject: "PHIN-VAR Consultation Enquiry",
            message: consultationMessage,
            body: function (values) {
                return "Name: " + values[0].value.trim() +
                    "\nEmail: " + values[1].value.trim() +
                    "\nDiscussion topic: " + values[2].value +
                    "\n\nPreferred discussion details:\n" + values[3].value.trim();
            }
        });
    });
}

// Subtle reveal animations only affect elements that can be observed.
const revealItems = document.querySelectorAll(
    ".section-heading, .value-card, .service-card, .project-card, .pricing-card, .consultation-layout"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
        item.classList.add("reveal");
        observer.observe(item);
    });
}

// Cinematic particle field for the hero, kept lightweight and disabled for reduced motion.
const particleCanvas = document.getElementById("particleField");

if (particleCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const context = particleCanvas.getContext("2d");
    let particles = [];
    let animationFrame;

    function resizeParticles() {
        const rect = particleCanvas.getBoundingClientRect();
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        particleCanvas.width = rect.width * scale;
        particleCanvas.height = rect.height * scale;
        context.setTransform(scale, 0, 0, scale, 0, 0);

        const count = window.innerWidth < 760 ? 35 : 72;
        particles = Array.from({ length: count }, function () {
            return {
                x: Math.random() * rect.width,
                y: Math.random() * rect.height,
                radius: Math.random() * 1.4 + 0.3,
                speed: Math.random() * 0.16 + 0.04,
                alpha: Math.random() * 0.5 + 0.15
            };
        });
    }

    function drawParticles() {
        const rect = particleCanvas.getBoundingClientRect();
        context.clearRect(0, 0, rect.width, rect.height);

        particles.forEach(function (particle) {
            particle.y -= particle.speed;
            if (particle.y < -4) {
                particle.y = rect.height + 4;
            }

            context.beginPath();
            context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(116, 177, 255," + particle.alpha + ")";
            context.fill();
        });

        animationFrame = window.requestAnimationFrame(drawParticles);
    }

    resizeParticles();
    drawParticles();
    window.addEventListener("resize", resizeParticles);
    window.addEventListener("pagehide", function () {
        window.cancelAnimationFrame(animationFrame);
    });
}

const heroVisual = document.querySelector(".hero-visual");
const heroSection = document.querySelector(".hero");

if (heroVisual && heroSection && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroSection.addEventListener("pointermove", function (event) {
        if (window.innerWidth < 760) return;

        const bounds = heroSection.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        heroVisual.style.transform =
            "rotateY(" + (x * 5).toFixed(2) + "deg) rotateX(" + (-y * 4).toFixed(2) + "deg)";
    });

    heroSection.addEventListener("pointerleave", function () {
        heroVisual.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}
