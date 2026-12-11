/* ==========================================================================
   Resume & Bio-data Website - External JavaScript & jQuery Interactions
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Vanilla JavaScript Features
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
    // Set current year dynamically in the footer
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Print button for Resume and Bio-data pages
    const printButtons = document.querySelectorAll(".print-page-btn");
    printButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            window.print();
        });
    });

    // Copy Email to Clipboard on Contact page
    const copyEmailBtn = document.getElementById("copy-email-btn");
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", function () {
            const emailText = copyEmailBtn.getAttribute("data-email");
            if (navigator.clipboard && emailText) {
                navigator.clipboard.writeText(emailText).then(function () {
                    const originalText = copyEmailBtn.textContent;
                    copyEmailBtn.textContent = "Copied!";
                    setTimeout(function () {
                        copyEmailBtn.textContent = originalText;
                    }, 2000);
                });
            }
        });
    }

    // Client-side Contact Form Validation
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("sender-name").value.trim();
            const email = document.getElementById("sender-email").value.trim();
            const subject = document.getElementById("sender-subject").value.trim();
            const message = document.getElementById("sender-message").value.trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Reset feedback styling
            formFeedback.className = "form-feedback";

            if (name.length < 2) {
                showFormMessage("Please enter your full name (at least 2 characters).", "error");
                return;
            }

            if (!emailPattern.test(email)) {
                showFormMessage("Please enter a valid email address.", "error");
                return;
            }

            if (subject.length < 3) {
                showFormMessage("Please enter a subject for your message.", "error");
                return;
            }

            if (message.length < 10) {
                showFormMessage("Please write a message of at least 10 characters.", "error");
                return;
            }

            showFormMessage(
                "Thank you, " + name + "! Your message has been validated and recorded locally.",
                "success"
            );
            contactForm.reset();
        });
    }

    function showFormMessage(text, type) {
        formFeedback.textContent = text;
        formFeedback.className = "form-feedback " + type;
    }
});

/* --------------------------------------------------------------------------
   2. jQuery Interactive Features
   -------------------------------------------------------------------------- */
if (typeof window.jQuery !== "undefined") {
    $(document).ready(function () {
        // Subtle fade-in animation for main sections on page load
        $(".fade-section").css("opacity", 0).animate({ opacity: 1 }, 450);

        // Mobile navigation menu toggle using jQuery slideToggle
        $("#menu-toggle").on("click", function () {
            const $navLinks = $("#nav-links");
            const isExpanded = $(this).attr("aria-expanded") === "true";
            $(this).attr("aria-expanded", String(!isExpanded));
            $navLinks.stop(true, true).slideToggle(220);
        });

        // Ensure nav menu stays visible when resizing back to desktop width
        $(window).on("resize", function () {
            if ($(window).width() > 768) {
                $("#nav-links").removeAttr("style");
                $("#menu-toggle").attr("aria-expanded", "false");
            }
        });

        // Home page: Toggle additional academic summary details
        $("#toggle-about-btn").on("click", function () {
            const $extra = $("#about-extra");
            const $btn = $(this);
            $extra.stop(true, true).slideToggle(250, function () {
                if ($extra.is(":visible")) {
                    $btn.text("Hide Academic Highlights");
                } else {
                    $btn.text("Show Academic Highlights");
                }
            });
        });

        // Resume page: Expand/Collapse project details using slideToggle
        $(".project-toggle-btn").on("click", function () {
            const $btn = $(this);
            const $details = $btn.closest(".card").find(".extra-details");
            $details.stop(true, true).slideToggle(250, function () {
                if ($details.is(":visible")) {
                    $btn.text("Hide Details");
                } else {
                    $btn.text("View Details");
                }
            });
        });

        // Resume page: Filter Technical Skills by category
        $(".filter-btn").on("click", function () {
            const category = $(this).data("filter");

            $(".filter-btn").removeClass("active");
            $(this).addClass("active");

            if (category === "all") {
                $(".skill-card").fadeIn(220);
            } else {
                $(".skill-card").each(function () {
                    if ($(this).data("category") === category) {
                        $(this).fadeIn(220);
                    } else {
                        $(this).hide();
                    }
                });
            }
        });

        // Bio-data page: Toggle Declaration block
        $("#toggle-declaration-btn").on("click", function () {
            const $declaration = $("#declaration-box");
            const $btn = $(this);
            $declaration.stop(true, true).slideToggle(250, function () {
                if ($declaration.is(":visible")) {
                    $btn.text("Hide Declaration");
                } else {
                    $btn.text("Show Declaration");
                }
            });
        });

        // Floating Back-to-Top button visibility and smooth scroll
        $(window).on("scroll", function () {
            if ($(this).scrollTop() > 220) {
                $("#back-to-top").fadeIn(200);
            } else {
                $("#back-to-top").fadeOut(200);
            }
        });

        $("#back-to-top").on("click", function () {
            $("html, body").animate({ scrollTop: 0 }, 400);
        });
    });
}
