// Universal Footer Component
(function () {
    'use strict';

    // Footer HTML template
    const footerHTML = `
        <footer class="footer-new">
            <div class="footer-new__main">
                <div class="container">
                    <div class="footer-new__grid">
                        <!-- О компании -->
                        <div class="footer-col footer-col--about">
                            <a href="index.html" class="footer-logo">
                                <img src="assets/images/logo/logo.svg" alt="">
                                <span class="logo__text">Лапки</span>
                            </a>
                            <p class="footer-col__description">
                                Надежный сервис по поиску профессиональных ситтеров для ваших питомцев. Заботимся о вашем спокойствии и счастье ваших любимцев.
                            </p>
                            <div class="footer-social">
                                <a href="#" class="footer-social__link" aria-label="ВКонтакте">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M12.785 16.241s.312-.041.469-.253c.144-.195.14-.56.14-.56s-.02-1.4.63-1.61c.64-.2 1.46.98 2.33 1.41.66.33 1.16.26 1.16.26l2.33-.03s1.22-.08.64-1.03c-.05-.08-.35-.75-1.8-2.12-1.52-1.35-1.32-.11.52-1.67.35-.3.62-.48.56-.63-.05-.14-.4-.1-.4-.1l-1.35.02s-.2-.03-.35.06c-.12.08-.19.26-.19.26s-.35.94-.8 1.74c-.96 1.69-1.34 1.78-1.5 1.68-.36-.2-.27-.8-.27-1.23 0-1.34.2-1.89-.4-2.03-.2-.05-.35-.08-.85-.08-.65 0-1.2.02-1.51.16-.21.1-.37.32-.27.33.12.02.39.07.53.26.18.25.17.8.17.8s.1 1.48-.25 1.66c-.25.12-.59-.13-1.32-1.33-.37-.6-.65-1.26-.65-1.26s-.05-.12-.14-.18c-.11-.08-.26-.05-.26-.05l-1.28.02s-.19.01-.26.09c-.06.07-.01.22-.01.22s.5 1.18 1.07 2.17c1.04 1.58 1.85 1.48 1.85 1.48l2.33.03z"/>
                                    </svg>
                                </a>
                                <a href="#" class="footer-social__link" aria-label="Telegram">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                                    </svg>
                                </a>
                                <a href="#" class="footer-social__link" aria-label="Instagram">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
                                    </svg>
                                </a>
                                <a href="#" class="footer-social__link" aria-label="YouTube">
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <!-- Навигация -->
                        <div class="footer-col">
                            <h3 class="footer-col__title">Навигация</h3>
                            <ul class="footer-links">
                                <li><a href="index.html">Главная</a></li>
                                <li><a href="catalog.html">Каталог ситтеров</a></li>
                                <li><a href="reviews.html">Отзывы</a></li>
                                <li><a href="booking.html">Бронирование</a></li>
                            </ul>
                        </div>

                        <!-- Для ситтеров -->
                        <div class="footer-col">
                            <h3 class="footer-col__title">Для ситтеров</h3>
                            <ul class="footer-links">
                                <li><a href="sitter-registration.html">Стать ситтером</a></li>
                                <li><a href="sitter-dashboard.html">Личный кабинет</a></li>
                                <li><a href="#">Правила работы</a></li>
                                <li><a href="#">Обучающие материалы</a></li>
                            </ul>
                        </div>

                        <!-- Контакты -->
                        <div class="footer-col">
                            <h3 class="footer-col__title">Контакты</h3>
                            <ul class="footer-contacts">
                                <li>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.1.36 2.3.55 3.6.55a1 1 0 011 1V20a1 1 0 01-1 1C11.8 21 3 12.2 3 1a1 1 0 011-1h3.5a1 1 0 011 1c0 1.3.19 2.5.55 3.6.11.34.03.72-.25 1L6.6 10.8z"/>
                                    </svg>
                                    <a href="tel:+78001234567">8 (800) 123-45-67</a>
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                        <polyline points="22,6 12,13 2,6" fill="none" stroke="currentColor" stroke-width="2"/>
                                    </svg>
                                    <a href="mailto:info@lapki.ru">info@lapki.ru</a>
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                    </svg>
                                    <span>Москва, ул. Примерная, 123</span>
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/>
                                    </svg>
                                    <span>Пн-Вс: 9:00 - 21:00</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Нижняя часть футера -->
            <div class="footer-new__bottom">
                <div class="container">
                    <div class="footer-new__bottom-content">
                        <p class="footer-new__copyright">
                            © 2025 Лапки. Все права защищены.
                        </p>
                        <div class="footer-new__legal">
                            <a href="#">Политика конфиденциальности</a>
                            <a href="#">Пользовательское соглашение</a>
                            <a href="#">Оферта</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    `;

    // Insert footer on page load
    function initFooter() {
        // Check if footer placeholder exists
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.innerHTML = footerHTML;
        } else {
            // Insert at the end of body
            document.body.insertAdjacentHTML('beforeend', footerHTML);
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFooter);
    } else {
        initFooter();
    }

    // Export for manual initialization if needed
    window.initFooter = initFooter;
})();

