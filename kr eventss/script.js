document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       NAV CLICK FIX (YOUR EXISTING ISSUE)
    ===================================== */
    const menuMap = {
        "Home": ".hero",
        "Services": ".categories",
        "Events": ".featured-events",
        "Gallery": ".featured-events",
        "About": ".why-choose",
        "Contact": "#contact"
    };

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();

            const text = link.textContent.trim();
            const target = document.querySelector(menuMap[text]);
            if (!target) return;

            const headerHeight = document.querySelector(".main-header")?.offsetHeight || 100;
            const y = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({ top: y, behavior: "smooth" });
        });
    });

    /* =====================================
       SCROLL ANIMATION SYSTEM (CORE)
    ===================================== */
    const animatedElements = document.querySelectorAll(
        ".hero-content, .category-card, .why-content, .why-image, " +
        ".step-card, .event-card, .testimonial-card, " +
        ".cta-content, .contact-info, .contact-form, .footer-container"
    );

    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(60px)";
        el.style.transition = "all 0.9s ease";
    });

    const revealOnScroll = () => {
        const triggerPoint = window.innerHeight * 0.85;

        animatedElements.forEach(el => {
            const top = el.getBoundingClientRect().top;

            if (top < triggerPoint) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    /* =====================================
       HERO TEXT STAGGER ANIMATION
    ===================================== */
    const heroChildren = document.querySelectorAll(".hero-content > *");

    heroChildren.forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = `all 0.8s ease ${index * 0.2}s`;

        setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, 200);
    });

    /* =====================================
       CATEGORY CARD HOVER DEPTH
    ===================================== */
    document.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-10px) scale(1.02)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0) scale(1)";
        });
    });

    /* =====================================
       CTA BUTTON PULSE
    ===================================== */
    document.querySelectorAll(".cta-btn, .btn-book").forEach(btn => {
        btn.style.transition = "transform 0.3s ease";

        setInterval(() => {
            btn.style.transform = "scale(1.05)";
            setTimeout(() => {
                btn.style.transform = "scale(1)";
            }, 300);
        }, 4000);
    });

    /* =====================================
       TESTIMONIAL AUTO FADE
    ===================================== */
    const testimonials = document.querySelectorAll(".testimonial-card");
    let index = 0;

    if (testimonials.length > 1) {
        testimonials.forEach((t, i) => {
            if (i !== 0) t.style.display = "none";
        });

        setInterval(() => {
            testimonials[index].style.display = "none";
            index = (index + 1) % testimonials.length;
            testimonials[index].style.display = "block";
            testimonials[index].style.opacity = "0";

            setTimeout(() => {
                testimonials[index].style.opacity = "1";
            }, 50);
        }, 5000);
    }

    /* =====================================
       CONTACT FORM SUBMIT FEEDBACK
    ===================================== */
    const form = document.querySelector(".contact-form");

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("✅ Thank you! Your event request has been received.");
            form.reset();
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       PAGE LOADER ANIMATION (AUTO)
    ===================================== */

    // Create loader dynamically (no HTML change)
    const loader = document.createElement("div");
    loader.id = "page-loader";
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-circle"></div>
            <h2>KR EVENTS</h2>
        </div>
    `;
    document.body.appendChild(loader);

    // Loader styles via JS (no CSS change)
    const loaderStyle = document.createElement("style");
    loaderStyle.innerHTML = `
        #page-loader {
            position: fixed;
            inset: 0;
            background: #0f0814;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 99999;
            transition: opacity 0.8s ease, visibility 0.8s ease;
        }
        .loader-content {
            text-align: center;
            color: #d4af37;
            font-family: 'Playfair Display', serif;
        }
        .loader-circle {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(212,175,55,0.3);
            border-top-color: #d4af37;
            border-radius: 50%;
            margin: 0 auto 20px;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(loaderStyle);

    // Remove loader after page load
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            setTimeout(() => loader.remove(), 800);
        }, 800);
    });

    /* =====================================
       PARALLAX SCROLL EFFECTS
    ===================================== */

    const parallaxElements = [
        { el: document.querySelector(".hero"), speed: 0.4 },
        { el: document.querySelector(".cta-section"), speed: 0.3 },
        { el: document.querySelector(".why-image img"), speed: 0.2 }
    ];

    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        parallaxElements.forEach(item => {
            if (!item.el) return;
            item.el.style.transform =
                `translateY(${scrollY * item.speed}px)`;
        });
    });

});
// Floating icons subtle pulse
setInterval(() => {
    document.querySelectorAll(".social-icon").forEach(icon => {
        icon.style.transform = "scale(1.08)";
        setTimeout(() => {
            icon.style.transform = "scale(1)";
        }, 300);
    });
}, 6000);

document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       HERO BUTTON FIX
    ================================= */

    const bookEventBtn = document.querySelector(".btn-primary");
    const galleryBtn = document.querySelector(".btn-secondary");

    // Book Your Event → Contact Section
    if (bookEventBtn) {
        bookEventBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const contactSection = document.querySelector("#contact");
            if (!contactSection) return;

            const headerHeight = document.querySelector(".main-header")?.offsetHeight || 100;
            const y =
                contactSection.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight;

            window.scrollTo({
                top: y,
                behavior: "smooth"
            });
        });
    }

    // View Gallery → Featured Events Section
    if (galleryBtn) {
        galleryBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const gallerySection = document.querySelector(".featured-events");
            if (!gallerySection) return;

            const headerHeight = document.querySelector(".main-header")?.offsetHeight || 100;
            const y =
                gallerySection.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight;

            window.scrollTo({
                top: y,
                behavior: "smooth"
            });
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {

    const bookNowBtn = document.querySelector(".btn-book");

    if (bookNowBtn) {
        bookNowBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const contactSection = document.querySelector("#contact");
            if (!contactSection) return;

            const headerHeight =
                document.querySelector(".main-header")?.offsetHeight || 100;

            const y =
                contactSection.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight;

            window.scrollTo({
                top: y,
                behavior: "smooth"
            });
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    const menuMap = {
        "Home": ".hero",
        "Services": ".categories",
        "Events": ".featured-events",
        "Gallery": ".featured-events",
        "About": ".why-choose",
        "Contact": "#contact"
    };

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function (e) {
            e.preventDefault();

            const text = this.textContent.trim();
            const targetSelector = menuMap[text];

            if (!targetSelector) return;

            const targetSection = document.querySelector(targetSelector);
            if (!targetSection) return;

            const headerOffset = document.querySelector(".main-header")?.offsetHeight || 100;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        });

    });

});


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: form.querySelector("[name='name']").value,
        email: form.querySelector("[name='email']").value,
        phone: form.querySelector("[name='phone']").value,
        eventType: form.querySelector("[name='event']").value,
        message: form.querySelector("[name='message']").value
    };

    try {
        const response = await fetch("http://localhost:8080/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert("✅ Booking submitted successfully!");
            form.reset();
        } else {
            alert("❌ Failed to submit booking");
        }
    } catch (err) {
        alert("⚠ Server not reachable");
    }
});
