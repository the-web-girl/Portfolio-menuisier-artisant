        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');

        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isExpanded = navLinks.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });

        // Close mobile menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.card, .skill-item').forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });

        // Animate progress bars when they come into view
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressFill = entry.target.querySelector('.progress-fill');
                    const width = progressFill.getAttribute('data-width');
                    progressFill.style.width = width + '%';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.skill-item').forEach(el => {
            progressObserver.observe(el);
        });

        // Gallery functionality
        const galleryImages = [
            {
                src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Cuisine moderne en chêne massif avec îlot central et plan de travail en granit'
            },
            {
                src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Salon avec bibliothèque sur mesure en noyer, intégrée du sol au plafond'
            },
            {
                src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Escalier en bois massif avec rampe artisanale et finitions soignées'
            },
            {
                src: 'https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Dressing sur mesure avec portes coulissantes et rangements optimisés'
            },
            {
                src: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Table de salle à manger en chêne ancien restauré avec finition naturelle'
            },
            {
                src: 'https://images.unsplash.com/photo-1549497538-303791108f95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                alt: 'Aménagement bureau avec étagères intégrées et espace de travail optimisé'
            }
        ];

        let currentImageIndex = 0;

        function openModal(index) {
            currentImageIndex = index;
            const modal = document.getElementById('galleryModal');
            const modalImage = document.getElementById('modalImage');
            
            modalImage.src = galleryImages[index].src;
            modalImage.alt = galleryImages[index].alt;
            
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            
            // Focus management
            modal.focus();
        }

        function closeModal() {
            const modal = document.getElementById('galleryModal');
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        function nextImage() {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            const modalImage = document.getElementById('modalImage');
            modalImage.src = galleryImages[currentImageIndex].src;
            modalImage.alt = galleryImages[currentImageIndex].alt;
        }

        function prevImage() {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            const modalImage = document.getElementById('modalImage');
            modalImage.src = galleryImages[currentImageIndex].src;
            modalImage.alt = galleryImages[currentImageIndex].alt;
        }

        // Keyboard navigation for modal
        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('galleryModal');
            if (modal.classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        closeModal();
                        break;
                    case 'ArrowLeft':
                        prevImage();
                        break;
                    case 'ArrowRight':
                        nextImage();
                        break;
                }
            }
        });

        // Close modal when clicking outside
        document.getElementById('galleryModal').addEventListener('click', (e) => {
            if (e.target.id === 'galleryModal') {
                closeModal();
            }
        });

        // Form validation and submission
        const contactForm = document.getElementById('contactForm');
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Reset previous errors
            document.querySelectorAll('[id$="-error"]').forEach(errorEl => {
                errorEl.textContent = '';
                errorEl.classList.add('sr-only');
            });
            
            let isValid = true;
            
            // Validate required fields
            const requiredFields = ['name', 'email', 'project', 'message'];
            requiredFields.forEach(fieldName => {
                const field = document.getElementById(fieldName);
                const errorEl = document.getElementById(fieldName + '-error');
                
                if (!field.value.trim()) {
                    errorEl.textContent = 'Ce champ est obligatoire';
                    errorEl.classList.remove('sr-only');
                    field.setAttribute('aria-invalid', 'true');
                    isValid = false;
                } else {
                    field.setAttribute('aria-invalid', 'false');
                }
            });
            
            // Validate email format
            const emailField = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailField.value && !emailRegex.test(emailField.value)) {
                emailError.textContent = 'Veuillez entrer une adresse email valide';
                emailError.classList.remove('sr-only');
                emailField.setAttribute('aria-invalid', 'true');
                isValid = false;
            }
            
            if (isValid) {
                // Here you would normally send the form data to a server
                alert('Merci pour votre demande ! Je vous recontacterai dans les plus brefs délais.');
                contactForm.reset();
            } else {
                // Focus on first error field
                const firstError = document.querySelector('[aria-invalid="true"]');
                if (firstError) {
                    firstError.focus();
                }
            }
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'hsl(var(--background) / 0.98)';
            } else {
                header.style.backgroundColor = 'hsl(var(--background) / 0.95)';
            }
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Skip to main content for screen readers
        const skipLink = document.createElement('a');
        skipLink.href = '#hero';
        skipLink.textContent = 'Aller au contenu principal';
        skipLink.style.cssText = 'position: absolute; top: -40px; left: 6px; z-index: 1000; background: white; padding: 8px; text-decoration: none; color: black;';
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        document.body.insertBefore(skipLink, document.body.firstChild);