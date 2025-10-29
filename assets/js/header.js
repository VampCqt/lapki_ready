// Universal Header Component
(function() {
    'use strict';

    // Header HTML template
    const headerHTML = `
        <header class="header-new" id="header">
            <div class="container">
                <div class="header-new__inner">
                    <!-- Логотип -->
                    <a class="header-logo" href="index.html">
                        <img src="assets/images/logo/logo.svg" alt="">
                        <span class="logo__text">Лапки</span>
                    </a>

                    <!-- Навигация -->
                    <nav class="header-nav" aria-label="Основная навигация">
                        <a href="index.html" class="header-nav__link">Главная</a>
                        <a href="catalog.html" class="header-nav__link">Каталог</a>
                        <a href="reviews.html" class="header-nav__link">Отзывы</a>
                        
                        <!-- Dropdown меню -->
                        <div class="header-nav__dropdown">
                            <button class="header-nav__link header-nav__dropdown-toggle">
                                Услуги
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M6 9l6 6 6-6"/>
                                </svg>
                            </button>
                            <div class="header-nav__dropdown-menu">
                                <a href="booking.html">Бронирование</a>
                                <a href="sitter-registration.html">Стать ситтером</a>
                                <a href="add-pet.html">Добавить питомца</a>
                                <a href="#">Правила сервиса</a>
                                <a href="#">Вопросы и ответы</a>
                            </div>
                        </div>
                    </nav>

                    <!-- Действия -->
                    <div class="header-actions">
                        <!-- Кнопки -->
                        <a class="btn btn--outline btn--small" href="catalog.html" style="white-space: nowrap;">Найти ситтера</a>
                        <a class="btn btn--primary btn--small" href="login.html" id="headerAuthBtn">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                <circle cx="12" cy="7" r="4"/>
                            </svg>
                            <span>Войти</span>
                        </a>
                        <!-- Бургер меню -->
                        <button class="header-burger" id="headerBurger" aria-label="Меню" aria-expanded="false">
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Мобильное меню -->
            <div class="header-mobile-menu" id="mobileMenu">
                <nav class="header-mobile-nav">
                    <a href="index.html" class="header-mobile-nav__link">Главная</a>
                    <a href="catalog.html" class="header-mobile-nav__link">Каталог</a>
                    <a href="reviews.html" class="header-mobile-nav__link">Отзывы</a>
                    <a href="booking.html" class="header-mobile-nav__link">Бронирование</a>
                    <a href="sitter-registration.html" class="header-mobile-nav__link">Стать ситтером</a>
                    <a href="add-pet.html" class="header-mobile-nav__link">Добавить питомца</a>
                </nav>
                <div class="header-mobile-actions" id="mobileAuthActions">
                    <a class="btn btn--outline" href="catalog.html" style="width: 100%; white-space: nowrap;">Найти ситтера</a>
                    <a class="btn btn--primary" href="login.html" style="width: 100%;">Войти</a>
                </div>
            </div>
        </header>
    `;

    // Insert header on page load
    function initHeader() {
        // Check if header placeholder exists
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            headerPlaceholder.innerHTML = headerHTML;
        } else {
            // Insert at the beginning of body
            document.body.insertAdjacentHTML('afterbegin', headerHTML);
        }

        // Set active nav link based on current page
        setActiveNavLink();

        // Check if user is logged in
        checkAuthStatus();

        // Initialize header functionality
        setupHeaderFunctionality();
    }

    // Set active navigation link
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.header-nav__link[href], .header-mobile-nav__link[href]');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('header-nav__link--active');
            }
        });
    }

    // Check authentication status
    function checkAuthStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const userEmail = localStorage.getItem('userEmail');

        if (isLoggedIn && userEmail) {
            // Update header button to show cabinet
            const authBtn = document.getElementById('headerAuthBtn');
            const mobileAuthActions = document.getElementById('mobileAuthActions');

            if (authBtn) {
                authBtn.href = 'owner-cabinet.html';
                authBtn.querySelector('span').textContent = 'Кабинет';
                authBtn.title = userEmail;
            }

            if (mobileAuthActions) {
                mobileAuthActions.innerHTML = `
                    <a class="btn btn--outline" href="catalog.html" style="width: 100%; white-space: nowrap;">Найти ситтера</a>
                    <a class="btn btn--primary" href="owner-cabinet.html" style="width: 100%;">Личный кабинет</a>
                `;
            }
        }
    }

    // Setup header functionality
    function setupHeaderFunctionality() {
        const header = document.getElementById('header');
        const burger = document.getElementById('headerBurger');
        const mobileMenu = document.getElementById('mobileMenu');
        const dropdown = document.querySelector('.header-nav__dropdown');
        const dropdownToggle = document.querySelector('.header-nav__dropdown-toggle');
        let lastScroll = 0;

        if (!header) return;

        // Scroll header effect
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            // Add scrolled class
            if (currentScroll > 50) {
                header.classList.add('header-new--scrolled');
            } else {
                header.classList.remove('header-new--scrolled');
            }

            // Hide/show header on scroll
            if (currentScroll > lastScroll && currentScroll > 100) {
                header.classList.add('header-new--hidden');
            } else {
                header.classList.remove('header-new--hidden');
            }
            
            lastScroll = currentScroll;
        });

        // Mobile menu toggle
        if (burger) {
            burger.addEventListener('click', function() {
                const isOpen = this.getAttribute('aria-expanded') === 'true';
                this.setAttribute('aria-expanded', !isOpen);
                this.classList.toggle('active');
                mobileMenu.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });
        }

        // Close mobile menu when clicking on link
        document.querySelectorAll('.header-mobile-nav__link').forEach(link => {
            link.addEventListener('click', function() {
                if (burger) {
                    burger.classList.remove('active');
                    burger.setAttribute('aria-expanded', 'false');
                }
                if (mobileMenu) {
                    mobileMenu.classList.remove('active');
                }
                document.body.classList.remove('menu-open');
            });
        });

        // Dropdown menu
        if (dropdownToggle) {
            dropdownToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                dropdown.classList.toggle('active');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!dropdown.contains(e.target)) {
                    dropdown.classList.remove('active');
                }
            });
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeader);
    } else {
        initHeader();
    }

    // Export for manual initialization if needed
    window.initHeader = initHeader;
})();

