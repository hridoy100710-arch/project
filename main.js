/**
 * SOSSO Agriculture Website - Main JavaScript
 * Bangladesh Agricultural Platform
 */

import './style.css';

// =====================================
// DOM Content Loaded Handler
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initHeader();
    initMobileMenu();
    initThemeToggle();
    initSearchModal();
    initCropsSlider();
    initSeasonTabs();
    initQuickTopics();
    initCounterAnimation();
    initBackToTop();
    initNewsletterForm();
    initScrollAnimations();
    initFAQ();
    initBlogFilter();
    initContactForm();
});

// =====================================
// Loader Animation
// =====================================
function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 500);
    });

    document.body.style.overflow = 'hidden';
}

// =====================================
// Header Scroll Effect
// =====================================
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScroll = 0;

    const handleScroll = () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

// =====================================
// Mobile Menu Toggle
// =====================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (!menuBtn || !navMenu) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// =====================================
// Dark Mode Toggle
// =====================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// =====================================
// Search Modal
// =====================================
function initSearchModal() {
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchSubmit = document.querySelector('.search-submit');
    const searchResults = document.getElementById('searchResults');

    if (!searchBtn || !searchModal) return;

    // Open modal
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput?.focus();
    });

    // Close modal
    searchClose?.addEventListener('click', () => {
        searchModal.classList.remove('active');
    });

    // Close on backdrop click
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            searchModal.classList.remove('active');
        }
    });

    // Search functionality
    const performSearch = () => {
        const query = searchInput?.value.trim().toLowerCase();
        if (!query || !searchResults) return;

        // Sample search data (in production, this would be a real search)
        const searchData = [
            { title: 'ধান চাষ', url: 'crops.html#rice', category: 'ফসল' },
            { title: 'গম চাষ', url: 'crops.html#wheat', category: 'ফসল' },
            { title: 'আলু চাষ', url: 'crops.html#potato', category: 'ফসল' },
            { title: 'পেঁয়াজ চাষ', url: 'crops.html#onion', category: 'ফসল' },
            { title: 'টমেটো চাষ', url: 'crops.html#tomato', category: 'ফসল' },
            { title: 'সার প্রয়োগ', url: 'fertilizers.html', category: 'সার' },
            { title: 'জৈব সার', url: 'fertilizers.html#organic', category: 'সার' },
            { title: 'রাসায়নিক সার', url: 'fertilizers.html#chemical', category: 'সার' },
            { title: 'কীটনাশক', url: 'fertilizers.html#pesticides', category: 'কীটনাশক' },
            { title: 'গরু পালন', url: 'livestock.html#cattle', category: 'পশু' },
            { title: 'ছাগল পালন', url: 'livestock.html#goat', category: 'পশু' },
            { title: 'মুরগি পালন', url: 'livestock.html#poultry', category: 'পশু' },
            { title: 'হাঁস পালন', url: 'livestock.html#duck', category: 'পশু' }
        ];

        const results = searchData.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );

        if (results.length > 0) {
            searchResults.innerHTML = results.map(item => `
                <a href="${item.url}" class="search-result-item">
                    <span class="result-category">${item.category}</span>
                    <span class="result-title">${item.title}</span>
                </a>
            `).join('');

            // Add styles for search results
            const style = document.createElement('style');
            style.textContent = `
                .search-result-item {
                    display: flex;
                    align-items: center;
                    gap: var(--space-md);
                    padding: var(--space-md);
                    border-radius: var(--radius-md);
                    transition: background var(--transition-fast);
                }
                .search-result-item:hover {
                    background: var(--bg-light);
                }
                .result-category {
                    font-size: var(--font-size-xs);
                    padding: 2px 8px;
                    background: var(--primary-green-light);
                    color: white;
                    border-radius: var(--radius-sm);
                }
                .result-title {
                    flex: 1;
                    color: var(--text-dark);
                }
            `;
            if (!document.querySelector('#search-result-styles')) {
                style.id = 'search-result-styles';
                document.head.appendChild(style);
            }
        } else {
            searchResults.innerHTML = '<p class="search-empty">কোনো ফলাফল পাওয়া যায়নি</p>';
        }
    };

    searchSubmit?.addEventListener('click', performSearch);
    searchInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// =====================================
// Crops Slider
// =====================================
function initCropsSlider() {
    const slider = document.getElementById('cropsSlider');
    const prevBtn = document.getElementById('cropsPrev');
    const nextBtn = document.getElementById('cropsNext');
    const dotsContainer = document.getElementById('cropsDots');

    if (!slider || !prevBtn || !nextBtn) return;

    const cards = slider.querySelectorAll('.crop-card');
    const cardWidth = 320 + 24; // card width + gap
    let currentIndex = 0;
    const visibleCards = Math.floor(slider.parentElement.offsetWidth / cardWidth) || 1;
    const maxIndex = Math.max(0, cards.length - visibleCards);

    // Create dots
    if (dotsContainer) {
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('button');
            dot.className = `slider-dot${i === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    const updateDots = () => {
        if (!dotsContainer) return;
        dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    };

    const goToSlide = (index) => {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        slider.scrollTo({
            left: currentIndex * cardWidth,
            behavior: 'smooth'
        });
        updateDots();
    };

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Touch/swipe support
    let startX, scrollLeft;
    let isDown = false;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => {
        isDown = false;
        const newIndex = Math.round(slider.scrollLeft / cardWidth);
        goToSlide(newIndex);
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
}

// =====================================
// Season Tabs
// =====================================
function initSeasonTabs() {
    const tabs = document.querySelectorAll('.season-tab');
    const panels = document.querySelectorAll('.season-panel');

    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const season = tab.dataset.season;

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active panel
            panels.forEach(p => p.classList.remove('active'));
            const activePanel = document.getElementById(`${season}-content`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });
}

// =====================================
// Quick Topics Search
// =====================================
function initQuickTopics() {
    const quickTopics = document.querySelectorAll('.quick-topic');
    const topicsSearch = document.getElementById('topicsSearch');

    quickTopics.forEach(topic => {
        topic.addEventListener('click', () => {
            const topicText = topic.dataset.topic;
            if (topicsSearch) {
                topicsSearch.value = topicText;
                topicsSearch.focus();
            }
        });
    });
}

// =====================================
// Counter Animation
// =====================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter, .stat-number');

    if (!counters.length) return;

    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target || counter.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    };

    // Intersection Observer for triggering animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// =====================================
// Back to Top Button
// =====================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// =====================================
// Newsletter Form
// =====================================
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');

    if (!form || !emailInput || !message) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            showMessage('সঠিক ইমেইল ঠিকানা দিন', 'error');
            return;
        }

        // Simulate submission
        showMessage('আপনাকে ধন্যবাদ! সাবস্ক্রিপশন সফল হয়েছে।', 'success');
        emailInput.value = '';
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = `form-message ${type}`;
        message.style.display = 'block';

        setTimeout(() => {
            message.style.display = 'none';
        }, 3000);
    }
}

// =====================================
// Scroll Animations
// =====================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.section-header, .crop-card, .tip-card, .livestock-card, ' +
        '.story-card, .stat-card, .value-card, .blog-card, .month-card'
    );

    if (!animatedElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
        observer.observe(el);
    });
}

// =====================================
// FAQ Accordion
// =====================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question?.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(other => {
                if (other !== item && other.classList.contains('active')) {
                    other.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// =====================================
// Blog Filter
// =====================================
function initBlogFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    if (!filterBtns.length || !blogCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // Filter cards
            blogCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.style.display = '';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// =====================================
// Contact Form Validation
// =====================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const errors = [];

        // Name validation
        const name = formData.get('name')?.toString().trim();
        if (!name || name.length < 2) {
            errors.push({ field: 'name', message: 'নাম লিখুন' });
        }

        // Email validation
        const email = formData.get('email')?.toString().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.push({ field: 'email', message: 'সঠিক ইমেইল দিন' });
        }

        // Phone validation (optional but if provided should be valid)
        const phone = formData.get('phone')?.toString().trim();
        if (phone && !/^[0-9+\-\s]{10,15}$/.test(phone)) {
            errors.push({ field: 'phone', message: 'সঠিক ফোন নম্বর দিন' });
        }

        // Message validation
        const message = formData.get('message')?.toString().trim();
        if (!message || message.length < 10) {
            errors.push({ field: 'message', message: 'বার্তা লিখুন (কমপক্ষে ১০ অক্ষর)' });
        }

        // Clear previous errors
        form.querySelectorAll('.error-message').forEach(el => el.remove());
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

        if (errors.length > 0) {
            // Show errors
            errors.forEach(error => {
                const field = form.querySelector(`[name="${error.field}"]`);
                if (field) {
                    field.classList.add('error');
                    const errorEl = document.createElement('span');
                    errorEl.className = 'error-message';
                    errorEl.textContent = error.message;
                    errorEl.style.cssText = 'color: var(--error); font-size: var(--font-size-xs); display: block; margin-top: 4px;';
                    field.parentNode.appendChild(errorEl);
                }
            });
        } else {
            // Success - in production, this would submit to a server
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <div style="background: var(--success); color: white; padding: var(--space-lg); border-radius: var(--radius-lg); text-align: center; margin-top: var(--space-lg);">
                    <span style="font-size: 2rem; display: block; margin-bottom: var(--space-sm);">✓</span>
                    আপনার বার্তা পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।
                </div>
            `;
            form.appendChild(successMessage);
            form.reset();

            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }
    });

    // Real-time validation on input
    form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('input', () => {
            field.classList.remove('error');
            const errorMsg = field.parentNode.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        });
    });
}

// =====================================
// Smooth Scroll for Anchor Links
// =====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerHeight = document.getElementById('header')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// =====================================
// Lazy Loading Images
// =====================================
if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading is supported
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support native lazy loading
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src;
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// =====================================
// Utility: Debounce Function
// =====================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// =====================================
// Utility: Throttle Function
// =====================================
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =====================================
// Export for potential module use
// =====================================
export {
    initLoader,
    initHeader,
    initMobileMenu,
    initThemeToggle,
    initSearchModal,
    initCropsSlider,
    initSeasonTabs,
    initCounterAnimation,
    initBackToTop,
    initNewsletterForm
};
