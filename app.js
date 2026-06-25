document.addEventListener('DOMContentLoaded', () => {
    
    // Elements Selection
    const body = document.body;
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const langSwitch = document.getElementById('lang-switch');
    const langText = document.getElementById('lang-text');
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Translation Data
    let currentLang = 'en'; // default English
    
    const menuTranslations = {
        en: {
            home: 'Home',
            about: 'About Us',
            legal: 'Verification Details',
            address: 'Address',
            services: 'Services',
            contact: 'Contact Us'
        },
        ar: {
            home: 'الرئيسية',
            about: 'من نحن',
            legal: 'بيانات التحقق',
            address: 'العنوان الوطني',
            services: 'الخدمات',
            contact: 'اتصل بنا'
        }
    };

    // 1. Language Toggle Handler
    function toggleLanguage() {
        if (currentLang === 'en') {
            currentLang = 'ar';
            body.classList.remove('dir-ltr');
            body.classList.add('dir-rtl');
            langText.textContent = 'English';
            
            // Show/Hide titles
            document.getElementById('hero-title-en').classList.add('hidden-lang');
            document.getElementById('hero-title-ar').classList.remove('hidden-lang');
        } else {
            currentLang = 'en';
            body.classList.remove('dir-rtl');
            body.classList.add('dir-ltr');
            langText.textContent = 'العربية';
            
            // Show/Hide titles
            document.getElementById('hero-title-ar').classList.add('hidden-lang');
            document.getElementById('hero-title-en').classList.remove('hidden-lang');
        }
        
        // Translate Navigation Links
        document.getElementById('link-home').textContent = menuTranslations[currentLang].home;
        document.getElementById('link-about').textContent = menuTranslations[currentLang].about;
        document.getElementById('link-legal').textContent = menuTranslations[currentLang].legal;
        document.getElementById('link-address').textContent = menuTranslations[currentLang].address;
        document.getElementById('link-services').textContent = menuTranslations[currentLang].services;
        document.getElementById('link-contact').textContent = menuTranslations[currentLang].contact;

        // Mobile Links
        document.getElementById('mobile-link-home').textContent = menuTranslations[currentLang].home;
        document.getElementById('mobile-link-about').textContent = menuTranslations[currentLang].about;
        document.getElementById('mobile-link-legal').textContent = menuTranslations[currentLang].legal;
        document.getElementById('mobile-link-address').textContent = menuTranslations[currentLang].address;
        document.getElementById('mobile-link-services').textContent = menuTranslations[currentLang].services;
        document.getElementById('mobile-link-contact').textContent = menuTranslations[currentLang].contact;

        // Translate Generic Elements using data attributes
        const translatableElements = document.querySelectorAll('[data-en]');
        translatableElements.forEach(elem => {
            elem.textContent = elem.getAttribute(`data-${currentLang}`);
        });

        // Translate placeholders of form
        const formName = document.getElementById('form-name');
        const formEmail = document.getElementById('form-email');
        const formMessage = document.getElementById('form-message');
        
        if (currentLang === 'ar') {
            formName.placeholder = 'مثال: محمد أحمد';
            formEmail.placeholder = 'info@yourdomain.com';
            formMessage.placeholder = 'اكتب رسالتك هنا...';
        } else {
            formName.placeholder = 'John Doe';
            formEmail.placeholder = 'info@yourdomain.com';
            formMessage.placeholder = 'Write your message here...';
        }

        // Translate Copyright text
        const copyright = document.getElementById('copyright-text');
        if (currentLang === 'ar') {
            copyright.innerHTML = `&copy; ٢٠٢٦ شركة بهيند ذي سينز. جميع الحقوق محفوظة. الرقم الوطني الموحد: ٧٠٢٣٦٦١٦٤٣ | الرقم الضريبي: ٣١٠٩٥١٨٧٧٨٠٠٠٠٣.`;
        } else {
            copyright.innerHTML = `&copy; 2026 Behind the Scenes Co. All Rights Reserved. Unified National No: 7023661643 | VAT No: 310951877800003.`;
        }
    }

    langSwitch.addEventListener('click', toggleLanguage);

    // 2. Sticky Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveSection();
    });

    // 3. Mobile Navigation Menu Toggle
    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close Mobile Nav when clicking any link
    const allLinks = [...navLinks, ...mobileLinks];
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 4. Highlight Active Section in Navbar on Scroll
    const sections = document.querySelectorAll('section');
    function highlightActiveSection() {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // adjustment for headers
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // 5. Contact Form Simulation Handler
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('form-name').value.trim();
        const emailVal = document.getElementById('form-email').value.trim();
        const msgVal = document.getElementById('form-message').value.trim();
        
        formFeedback.classList.remove('hidden', 'success', 'error');
        
        if (!nameVal || !emailVal || !msgVal) {
            formFeedback.classList.add('error');
            formFeedback.textContent = currentLang === 'ar' 
                ? 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح.' 
                : 'Please fill in all required fields correctly.';
            return;
        }

        // Mock Submission (visual feedback)
        const submitBtn = document.getElementById('form-submit-btn');
        const originalBtnText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';

        setTimeout(() => {
            formFeedback.classList.add('success');
            formFeedback.textContent = currentLang === 'ar'
                ? 'شكرًا لتواصلك معنا! لقد تم استلام رسالتك وسنقوم بالرد عليك قريبًا.'
                : 'Thank you for reaching out! Your message has been received, and we will get back to you shortly.';
            
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            
            // Auto hide message after 5 seconds
            setTimeout(() => {
                formFeedback.classList.add('hidden');
            }, 6000);
        }, 1200);
    });

});
