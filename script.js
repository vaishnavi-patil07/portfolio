document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       MOBILE NAVIGATION TRIGGER
       ========================================================================== */
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       STICKY NAVBAR & ACTIVE NAVIGATION LINK TRACKING ON SCROLL
       ========================================================================== */
    const header = document.querySelector('.glass-nav');
    const sections = document.querySelectorAll('section');

    const handleScrollEffects = () => {
        const scrollPosition = window.scrollY;

        // Sticky Navbar Toggle
        if (header) {
            if (scrollPosition > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Active Link Highlighting
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for navbar height
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }

        // Back to Top Button visibility
        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            if (scrollPosition > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Trigger once on load

    /* ==========================================================================
       BACK TO TOP SMOOTH SCROLL ACTION
       ========================================================================== */
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       DYNAMIC TYPING ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const roles = ["AI Enthusiast", "Java Developer", "Python Developer", "Web Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        if (!typingText) return;

        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            // Remove character
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add character
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Typing is standard
        }

        // Handle word completion
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at full word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length; // Move to next word
            typingSpeed = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Initialize typing animation
    typeEffect();

    /* ==========================================================================
       SCROLL REVEAL & SKILLS PROGRESS ANIMATIONS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const skillBars = document.querySelectorAll('.progress-bar');
    let animatedSkills = false;

    // Function to animate skill progress bars
    const animateSkillBars = () => {
        if (animatedSkills) return;
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-progress');
            bar.style.width = targetWidth;
        });
        animatedSkills = true;
    };

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('active');
                
                // If the visible element is the skills section, animate skill bars
                if (element.id === 'skills' || element.querySelector('.progress-bar')) {
                    animateSkillBars();
                }
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load in case elements are already visible

    /* ==========================================================================
       CONTACT FORM VALIDATION, SUBMIT, AND TOAST NOTIFICATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast-notification');
    const toastCloseBtn = document.getElementById('toast-close');

    const showToast = () => {
        if (!toast) return;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    if (toastCloseBtn && toast) {
        toastCloseBtn.addEventListener('click', () => {
            toast.classList.remove('show');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Retrieve form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('Please fill out all fields.');
                return;
            }

            // Change button state to "Sending..."
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

            // Mock network API request delay (1.5 seconds)
            setTimeout(() => {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;

                // Reset form
                contactForm.reset();

                // Show Toast Notification popup
                showToast();
            }, 1500);
        });
    }

    /* ==========================================================================
       PROJECT LIVE DEMO FALLBACK TRRIGERS
       ========================================================================== */
    const demoButtons = document.querySelectorAll('.demo-trigger');
    demoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Live Demo: This project is currently hosted on local simulation or campus server. Source code is fully documented and ready on GitHub!');
        });
    });

    /* ==========================================================================
       RESUME DOWNLOAD HELPER
       ========================================================================== */
    const resumeBtn = document.getElementById('btn-resume');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', (e) => {
            // Check if resume.pdf exists or if we should create a fallback response
            console.log('Downloading Resume...');
        });
    }
});
