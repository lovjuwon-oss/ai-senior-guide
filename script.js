// ===========================
// 시니어를 위한 AI 사용 가이드
// Interactive JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initFontControl();
    initScrollReveal();
});

// --- Navigation ---
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');
    const sideMenu = document.getElementById('sideMenu');
    const menuLinks = document.querySelectorAll('.side-menu-list a');

    function openMenu() {
        sideMenu.classList.add('active');
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        sideMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);

    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
            // Small delay to allow menu close animation
            setTimeout(() => {
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 300);
            e.preventDefault();
        });
    });
}

// --- Scroll Effects ---
function initScrollEffects() {
    const topNav = document.getElementById('topNav');
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Nav shadow on scroll
        if (scrollY > 10) {
            topNav.classList.add('scrolled');
        } else {
            topNav.classList.remove('scrolled');
        }

        // Scroll-to-top button visibility
        if (scrollY > 600) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    }, { passive: true });

    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- Font Size Control ---
function initFontControl() {
    const fontIncrease = document.getElementById('fontIncrease');
    const fontDecrease = document.getElementById('fontDecrease');
    let currentSize = parseInt(localStorage.getItem('fontSize') || '2', 10);

    applyFontSize(currentSize);

    fontIncrease.addEventListener('click', () => {
        if (currentSize < 5) {
            currentSize++;
            applyFontSize(currentSize);
            localStorage.setItem('fontSize', currentSize.toString());
            showNotification('글씨가 커졌습니다');
        } else {
            showNotification('가장 큰 크기입니다');
        }
    });

    fontDecrease.addEventListener('click', () => {
        if (currentSize > 1) {
            currentSize--;
            applyFontSize(currentSize);
            localStorage.setItem('fontSize', currentSize.toString());
            showNotification('글씨가 작아졌습니다');
        } else {
            showNotification('가장 작은 크기입니다');
        }
    });
}

function applyFontSize(size) {
    const body = document.body;
    // Remove all font size classes
    for (let i = 1; i <= 5; i++) {
        body.classList.remove(`font-size-${i}`);
    }
    body.classList.add(`font-size-${size}`);
}

// --- FAQ Accordion ---
function toggleFaq(element) {
    const isActive = element.classList.contains('active');

    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Toggle clicked FAQ
    if (!isActive) {
        element.classList.add('active');
    }
}

// --- Copy to Clipboard ---
function copyToClipboard(text, element) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('복사되었습니다! 📋');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showNotification('복사되었습니다! 📋');
    } catch (e) {
        showNotification('복사에 실패했습니다');
    }
    document.body.removeChild(textarea);
}

// --- Notification ---
function showNotification(message) {
    // Remove existing notification
    const existing = document.querySelector('.copy-feedback');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'copy-feedback';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// --- Scroll Reveal Animation ---
function initScrollReveal() {
    const cards = document.querySelectorAll('.card, .warning-card, .usecase-card, .faq-item, .scam-card, .glossary-item, .emergency-box');

    cards.forEach(card => {
        card.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    cards.forEach(card => {
        observer.observe(card);
    });
}

// Make toggleFaq globally accessible
window.toggleFaq = toggleFaq;
window.copyToClipboard = copyToClipboard;
