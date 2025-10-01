// Main JavaScript File

// Theme Management
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem('theme') || 'light';
    this.init();
  }
  
  init() {
    this.setTheme(this.theme);
    this.bindEvents();
  }
  
  setTheme(theme) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    this.updateThemeIcon();
  }
  
  toggleTheme() {
    const newTheme = this.theme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }
  
  updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
      const iconName = this.theme === 'light' ? 'moon' : 'sun';
      themeIcon.setAttribute('data-lucide', iconName);

      // Re-initialize Lucide icons for the updated element
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
  }
  
  bindEvents() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }
}

// Language Management
class LanguageManager {
  constructor() {
    this.currentLanguage = localStorage.getItem('language') || 'en';
    this.init();
  }
  
  init() {
    this.setLanguage(this.currentLanguage);
    this.bindEvents();
  }
  
  setLanguage(lang) {
    this.currentLanguage = lang;
    localStorage.setItem('language', lang);
    switchLanguage(lang);
    this.updateActiveButton();
  }
  
  updateActiveButton() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.lang === this.currentLanguage) {
        btn.classList.add('active');
      }
    });
  }
  
  bindEvents() {
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('lang-btn')) {
        const lang = e.target.dataset.lang;
        this.setLanguage(lang);
      }
    });
  }
}

// Navigation Management
class NavigationManager {
  constructor() {
    this.navbar = null;
    this.mobileMenuToggle = null;
    this.mobileNav = null;
    this.init();
  }

  init() {
    this.navbar = document.getElementById('navbar');
    this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
    this.mobileNav = document.getElementById('mobileNav');

    this.bindEvents();
    this.handleScroll();
  }

  bindEvents() {
    // Mobile menu toggle
    if (this.mobileMenuToggle) {
      this.mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu());
    }

    // Close mobile menu when clicking nav links
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('mobile-nav-link') || e.target.classList.contains('mobile-nav-cta')) {
        this.closeMobileMenu();
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.mobileNav && this.mobileNav.classList.contains('active')) {
        if (!this.mobileNav.contains(e.target) && !this.mobileMenuToggle.contains(e.target)) {
          this.closeMobileMenu();
        }
      }
    });

    // Handle escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.mobileNav && this.mobileNav.classList.contains('active')) {
        this.closeMobileMenu();
      }
    });
  }

  toggleMobileMenu() {
    if (this.mobileNav && this.mobileMenuToggle) {
      const isActive = this.mobileNav.classList.contains('active');

      if (isActive) {
        this.closeMobileMenu();
      } else {
        this.openMobileMenu();
      }
    }
  }

  openMobileMenu() {
    if (this.mobileNav && this.mobileMenuToggle) {
      this.mobileNav.classList.add('active');
      this.mobileMenuToggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  closeMobileMenu() {
    if (this.mobileNav && this.mobileMenuToggle) {
      this.mobileNav.classList.remove('active');
      this.mobileMenuToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  handleScroll() {
    window.addEventListener('scroll', () => {
      if (this.navbar) {
        if (window.scrollY > 100) {
          this.navbar.classList.add('scrolled');
        } else {
          this.navbar.classList.remove('scrolled');
        }
      }
    });
  }

  setActiveNavItem(sectionId) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.classList.remove('active');
    });

    // Add active class to current section link
    document.querySelectorAll(`a[href="#${sectionId}"]`).forEach(link => {
      link.classList.add('active');
    });
  }
}

// Smooth Scrolling for Anchor Links
class SmoothScroller {
  constructor() {
    this.init();
  }

  init() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  }
}

// Intersection Observer for Animations
class AnimationObserver {
  constructor() {
    this.observer = null;
    this.init();
  }
  
  init() {
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => this.handleIntersection(entries),
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      );
      
      this.observeElements();
    }
  }
  
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        this.observer.unobserve(entry.target);
      }
    });
  }
  
  observeElements() {
    // Observe elements that should animate on scroll
    const elementsToObserve = document.querySelectorAll(
      '.card, .step, .benefit-item, .testimonial, .pain-relief-block, .specialization-card'
    );
    
    elementsToObserve.forEach(el => {
      if (this.observer) {
        this.observer.observe(el);
      }
    });
  }
  
  refresh() {
    // Re-observe elements after content updates
    setTimeout(() => {
      this.observeElements();
    }, 100);
  }
}

// Performance Optimization
class PerformanceOptimizer {
  constructor() {
    this.init();
  }
  
  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
  }
  
  lazyLoadImages() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      });
      
      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }
  
  preloadCriticalResources() {
    // Preload hero video thumbnail
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = 'https://img.youtube.com/vi/u_5wLvlRhc0/maxresdefault.jpg';
    link.as = 'image';
    document.head.appendChild(link);
  }
}

// Form Analytics and Tracking
class FormTracker {
  constructor() {
    this.init();
  }
  
  init() {
    this.trackFormInteractions();
    this.trackScrollDepth();
  }
  
  trackFormInteractions() {
    document.addEventListener('focus', (e) => {
      if (e.target.classList.contains('form-input')) {
        this.trackEvent('form_field_focus', {
          field: e.target.name,
          form: e.target.closest('form').dataset.form
        });
      }
    }, true);
    
    document.addEventListener('submit', (e) => {
      if (e.target.classList.contains('contact-form')) {
        this.trackEvent('form_submission', {
          form: e.target.dataset.form
        });
      }
    });
  }
  
  trackScrollDepth() {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    
    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      );
      
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        
        milestones.forEach(milestone => {
          if (scrollPercent >= milestone && maxScroll < milestone + 5) {
            this.trackEvent('scroll_depth', { depth: milestone });
          }
        });
      }
    });
  }
  
  trackEvent(eventName, data = {}) {
    // In a real implementation, this would send data to analytics
    console.log('Analytics Event:', eventName, data);
    
    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, data);
    }
  }
}

// Error Handling and Logging
class ErrorHandler {
  constructor() {
    this.init();
  }
  
  init() {
    window.addEventListener('error', (e) => {
      this.logError('JavaScript Error', e.error);
    });
    
    window.addEventListener('unhandledrejection', (e) => {
      this.logError('Unhandled Promise Rejection', e.reason);
    });
  }
  
  logError(type, error) {
    console.error(`${type}:`, error);
    
    // In production, send to error tracking service
    // Example: Sentry, LogRocket, etc.
  }
}

// Accessibility Enhancements
class AccessibilityManager {
  constructor() {
    this.init();
  }
  
  init() {
    this.handleKeyboardNavigation();
    this.announceContentChanges();
    this.manageFocus();
  }
  
  handleKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Escape key closes modals/accordions
      if (e.key === 'Escape') {
        const activeAccordion = document.querySelector('.accordion-header.active');
        if (activeAccordion) {
          activeAccordion.click();
        }
      }
      
      // Enter/Space activates buttons
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('accordion-header')) {
        e.preventDefault();
        e.target.click();
      }
    });
  }
  
  announceContentChanges() {
    // Create live region for announcements
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
  }
  
  manageFocus() {
    // Ensure focus is visible
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });
    
    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });
  }
  
  announce(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  }
}

// Main Application Class
class BenavidesLanding {
  constructor() {
    this.themeManager = null;
    this.languageManager = null;
    this.navigationManager = null;
    this.smoothScroller = null;
    this.animationObserver = null;
    this.performanceOptimizer = null;
    this.formTracker = null;
    this.errorHandler = null;
    this.accessibilityManager = null;

    this.init();
  }
  
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeApp());
    } else {
      this.initializeApp();
    }
  }
  
  initializeApp() {
    try {
      // Initialize core functionality
      this.errorHandler = new ErrorHandler();
      this.themeManager = new ThemeManager();
      this.languageManager = new LanguageManager();
      this.navigationManager = new NavigationManager();
      this.accessibilityManager = new AccessibilityManager();

      // Build initial content
      this.buildContent();

      // Initialize interactive features
      this.smoothScroller = new SmoothScroller();
      this.animationObserver = new AnimationObserver();
      this.performanceOptimizer = new PerformanceOptimizer();
      this.formTracker = new FormTracker();

      // Initialize components
      initializeAccordions();
      initializeForms();
      initializeSpecializationCards();

      console.log('Benavides Landing initialized successfully');

    } catch (error) {
      console.error('Failed to initialize application:', error);
    }
  }
  
  buildContent() {
    // Build all sections
    updateContent();
    
    // Refresh observers after content is built
    if (this.animationObserver) {
      this.animationObserver.refresh();
    }
  }
  
  // Public method to refresh content (useful for language changes)
  refreshContent() {
    this.buildContent();
  }
}

// Initialize the application
const app = new BenavidesLanding();

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BenavidesLanding;
}

// Add CSS for keyboard navigation
const keyboardNavigationCSS = `
  .keyboard-navigation *:focus {
    outline: 2px solid var(--brand-accent) !important;
    outline-offset: 2px !important;
  }
`;

const style = document.createElement('style');
style.textContent = keyboardNavigationCSS;
document.head.appendChild(style);

// Initialize Lucide icons when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});
