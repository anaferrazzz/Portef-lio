document.addEventListener('DOMContentLoaded', () => {

    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        const wrapper = document.querySelector('.hero-image-wrapper');
        
        if (wrapper) {
            wrapper.style.perspective = '1000px';
        }

        heroImage.addEventListener('mousemove', (e) => {
            const rect = heroImage.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = -((y - centerY) / centerY) * 14; 
            const rotateY = ((x - centerX) / centerX) * 14;  
            
            heroImage.style.transition = 'transform 0.05s ease-out, filter 0.05s ease-out';
            heroImage.style.transform = `rotate(15deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05) translateZ(30px)`;
            heroImage.style.filter = `drop-shadow(${ -rotateY * 1.5 }px ${ 25 + rotateX * 1.5 }px 35px rgba(59, 130, 246, 0.45))`;
        });

        heroImage.addEventListener('mouseleave', () => {
            heroImage.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), filter 0.5s ease-out';
            heroImage.style.transform = 'rotate(15deg) rotateX(0deg) rotateY(0deg) scale(1) translateZ(0px)';
            heroImage.style.filter = 'drop-shadow(0 20px 40px rgba(9, 75, 182, 0.8))';
        });
    }

    // 2. Logo "anafer"
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        logo.style.cursor = 'pointer';

        logo.addEventListener('mouseenter', () => {
            logo.style.transform = 'translateY(-2px) scale(1.02)';
            logo.style.opacity = '0.7';
        });

        logo.addEventListener('mouseleave', () => {
            logo.style.transform = 'translateY(0) scale(1)';
            logo.style.opacity = '1';
        });
    }

    // 3. Menu superior
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.style.position = 'relative';
        link.style.transition = 'transform 0.3s ease';
        link.style.paddingBottom = '4px';

        let underline = link.querySelector('.nav-underline');
        if (!underline) {
            underline = document.createElement('span');
            underline.className = 'nav-underline';
            underline.style.position = 'absolute';
            underline.style.bottom = '0';
            underline.style.left = '50%';
            underline.style.width = '0%';
            underline.style.height = '1.5px';
            underline.style.backgroundColor = '#111111';
            underline.style.transition = 'width 0.35s ease, left 0.35s ease';
            link.appendChild(underline);
        }

        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-2px)';
            underline.style.width = '100%';
            underline.style.left = '0%';
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
            underline.style.width = '0%';
            underline.style.left = '50%';
        });
    });

    // Título "Ana Ferraz"
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

        heroTitle.addEventListener('mouseenter', () => {
            heroTitle.style.transform = 'scale(1.02)';
        });

        heroTitle.addEventListener('mouseleave', () => {
            heroTitle.style.transform = 'scale(1)';
        });
    }

    // 4. transição ao clicar na imagem ou no ecrã
    const body = document.body;
    document.addEventListener('click', () => {
        if (body.classList.contains('intro-state')) {
            body.classList.remove('intro-state');
        }
    });

    (function initAboutAnimations() {
        const run = () => {
            const aboutSection = document.querySelector('.about-editorial');
            if (!aboutSection) return;

            const photo = document.querySelector('.silhouette-img');
            const heading = document.querySelector('.about-heading');
            const paragraphs = document.querySelectorAll('.about-copy p');

            // 1. Entrada do título + linha
            if (heading) {
                heading.classList.add('js-reveal');
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        heading.classList.add('is-visible');
                    }, 120);
                });
            }

            // 2. Entrada em cascata dos parágrafos
            paragraphs.forEach((p, index) => {
                p.classList.add('js-reveal');
                setTimeout(() => {
                    p.classList.add('is-visible');
                }, 320 + index * 160);
            });

            // 3. Micro-parallax suave com o rato (em desktop)
            if (photo && window.innerWidth > 768) {
                window.addEventListener('mousemove', (e) => {
                    const moveX = (e.clientX / window.innerWidth - 0.5) * -10;
                    const moveY = (e.clientY / window.innerHeight - 0.5) * -8;
                    photo.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
                }, { passive: true });
            }
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', run);
        } else {
            run();
        }
    })();

});

/* --- ANIMAÇÃO DE ENTRADA DA PÁGINA WORKS --- */
(function initWorksAnimation() {
    const run = () => {
        const worksTitle = document.querySelector('.works-title');
        if (!worksTitle) return;

        requestAnimationFrame(() => {
            setTimeout(() => {
                worksTitle.classList.add('is-visible');
            }, 100);
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

/* --- ANIMAÇÃO DE ENTRADA DA PÁGINA CONTACTS --- */
(function initContactsAnimation() {
    const run = () => {
        const contactsTitle = document.querySelector('.contacts-title');
        const contactItems = document.querySelectorAll('.contact-item');
        if (!contactsTitle) return;

        requestAnimationFrame(() => {
            setTimeout(() => {
                contactsTitle.classList.add('is-visible');
            }, 100);

            contactItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('is-visible');
                }, 320 + index * 150);
            });
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

/* --- ANIMAÇÃO DE ENTRADA DA PÁGINA DANCE --- */
(function initDanceAnimation() {
    const run = () => {
        const danceTitle = document.querySelector('.dance-title');
        const danceImg = document.querySelector('.dance-hero-img');
        if (!danceTitle && !danceImg) return;

        requestAnimationFrame(() => {
            if (danceImg) {
                setTimeout(() => {
                    danceImg.classList.add('is-visible');
                }, 60);
            }

            if (danceTitle) {
                setTimeout(() => {
                    danceTitle.classList.add('is-visible');
                }, 140);
            }
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

/* --- ANIMAÇÃO AO ROLAR NA PÁGINA DANCE (SECÇÃO PERCURSO) --- */
(function initDanceStoryScroll() {
    const run = () => {
        const elements = document.querySelectorAll('.story-dancer-img, .story-paragraph');
        if (!elements.length) return;

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });

        elements.forEach((el) => observer.observe(el));
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

/* --- GALERIA DA PÁGINA DANCE + PHOTOGRAPHY (FADE AO ROLAR + LIGHTBOX AO CLICAR) --- */
(function initDanceGallery() {
    const run = () => {
        const cards = Array.from(document.querySelectorAll('.gallery-card'));
        const lightbox = document.getElementById('danceLightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const closeBtn = document.getElementById('lightboxClose');
        const prevBtn = document.getElementById('lightboxPrev');
        const nextBtn = document.getElementById('lightboxNext');

        if (!cards.length) return;

        cards.forEach((card) => card.classList.add('is-visible'));

        if (!lightbox || !lightboxImg) return;

        let currentIndex = 0;

        const openLightbox = (index) => {
            currentIndex = (index + cards.length) % cards.length;
            const card = cards[currentIndex];
            const img = card.querySelector('img');
            const caption = (card.querySelector('.gallery-caption')?.textContent || '').trim() ||
                            (card.getAttribute('data-caption') || '').trim();

            if (!img) return;

            lightboxImg.src = img.currentSrc || img.src;
            lightboxImg.alt = img.alt || 'Fotografia';

            if (lightboxCaption) {
                lightboxCaption.textContent = caption;
                lightboxCaption.style.display = caption ? 'block' : 'none';
            }

            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        cards.forEach((card, index) => {
            card.addEventListener('click', () => openLightbox(index));
        });

        closeBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLightbox();
        });

        prevBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(currentIndex - 1);
        });

        nextBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(currentIndex + 1);
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
            if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

/* --- ANIMAÇÃO DE ENTRADA DO HERO (PHOTOGRAPHY) --- */
(function initPhotographyHeroReveal() {
    const revealHero = () => {
        const photoTitle = document.querySelector('.photography-title');
        const photoImg = document.querySelector('.photography-hero-img');
        if (!photoTitle && !photoImg) return;

        // Força o reflow para garantir que o estado inicial (opacity: 0) é pintado antes da transição
        if (photoImg) {
            void photoImg.offsetWidth;
        }
        if (photoTitle) {
            void photoTitle.offsetWidth;
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setTimeout(() => {
                    if (photoImg) {
                        photoImg.classList.add('is-visible');
                    }
                }, 120);

                setTimeout(() => {
                    if (photoTitle) {
                        photoTitle.classList.add('is-visible');
                    }
                }, 240);
            });
        });
    };

    if (document.readyState === 'complete') {
        revealHero();
    } else {
        window.addEventListener('load', revealHero, { once: true });
    }
})();

/* ==========================================================
   SCROLL REVEAL — ANIMAÇÃO SUAVE DE APARECIMENTO (PHOTOGRAPHY)
   ========================================================== */
(function initPhotographyScrollReveal() {
    const run = () => {
        const targets = document.querySelectorAll(
            '.project-image-col, .project-title, .project-paragraph, .project-gallery-masonry .gallery-card, .fade-reveal'
        );

        if (!targets.length) return;

        targets.forEach((el) => {
            if (!el.classList.contains('fade-reveal')) {
                el.classList.add('fade-reveal');
            }
        });

        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                root: null,
                rootMargin: '0px 0px -8% 0px',
                threshold: 0.08
            }
        );

        targets.forEach((el) => observer.observe(el));
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();