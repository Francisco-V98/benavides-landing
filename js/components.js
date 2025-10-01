// Component Functions

// Hero Section Component
function createHeroSection() {
  const content = getCurrentContent();
  const heroSection = document.getElementById('hero');

  heroSection.innerHTML = `
    <div class="hero-bg-left"></div>
    <div class="container hero-container">
      <div class="hero-content animate-slide-in-left">
        <h1 class="hero-title">${content.hero.title}</h1>
        <p class="hero-subtitle">${content.hero.subtitle}</p>
        <div class="hero-cta">
          <a href="#main-form" class="btn btn-primary btn-large">${content.hero.cta}</a>
        </div>
      </div>
      <div class="hero-video animate-slide-in-right">
        <div class="video-container">
          <iframe
            src="https://www.youtube.com/embed/UYmvFzDuO5k?autoplay=0&mute=1&controls=1&showinfo=0&rel=0"
            title="Spain Landscape Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
      </div>
    </div>
  `;
}

// Pain Points Section Component
function createPainPointsSection() {
  const content = getCurrentContent();
  const painPointsSection = document.getElementById('pain-points');

  const painPointCards = content.painPoints.points.map((point, index) => `
    <div class="pain-point-card animate-fade-in" style="animation-delay: ${index * 0.1}s">
      <div class="pain-point-icon">
        <i data-lucide="${point.icon}"></i>
      </div>
      <div class="pain-point-content">
        <h3 class="pain-point-title">${point.title}</h3>
        <p class="pain-point-description">${point.description}</p>
      </div>
    </div>
  `).join('');

  painPointsSection.innerHTML = `
    <div class="container pain-points-container animate-fade-in">
      <div class="pain-points-header">
        <h2 class="pain-points-title">${content.painPoints.title}</h2>
        <p class="pain-points-subtitle">${content.painPoints.subtitle}</p>
      </div>
      <div class="pain-points-grid">
        ${painPointCards}
      </div>
    </div>
  `;
}

// Solution Section Component
function createSolutionSection() {
  const content = getCurrentContent();
  const solutionSection = document.getElementById('solution');

  const keyPointsList = content.solution.keyPoints.map((point, index) => `
    <div class="solution-point animate-fade-in" style="animation-delay: ${index * 0.1}s">
      <div class="solution-point-icon">
        <i data-lucide="${point.icon}"></i>
      </div>
      <div class="solution-point-content">
        <h3 class="solution-point-question">${point.question}</h3>
        <p class="solution-point-answer">${point.answer}</p>
      </div>
    </div>
  `).join('');

  solutionSection.innerHTML = `
    <div class="container solution-container animate-fade-in">
      <div class="solution-header">
        <h2 class="solution-title">${content.solution.title}</h2>
        <p class="solution-intro">${content.solution.intro}</p>
      </div>
      <div class="solution-points">
        ${keyPointsList}
      </div>
      <div class="solution-cta">
        <a href="#main-form" class="btn btn-secondary btn-large">${content.solution.cta}</a>
      </div>
    </div>
  `;
}

// Benefits and Trust Section Component
function createBenefitsAndTrustSection() {
  const content = getCurrentContent();
  const section = document.getElementById('benefits-trust');

  const benefitItems = content.benefitsAndTrust.benefits.map((benefit, index) => `
    <div class="benefit-item animate-fade-in" style="animation-delay: ${index * 0.1}s">
      <div class="benefit-icon">
        <i data-lucide="${benefit.icon}"></i>
      </div>
      <p class="benefit-text">${benefit.text}</p>
    </div>
  `).join('');

  const processSteps = content.benefitsAndTrust.steps.map((step, index) => `
    <div class="process-step">
      <div class="step-number-container">
        <div class="step-number">${step.number}</div>
      </div>
      <div class="step-content">
        <div class="step-icon">
          <i data-lucide="${step.icon}"></i>
        </div>
        <div class="step-text-content">
          <h3 class="step-title">${step.title}</h3>
          <p class="step-description">${step.description}</p>
        </div>
      </div>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="container benefits-trust-container animate-fade-in">
      <div class="section-header">
        <h2 class="section-title">${content.benefitsAndTrust.title}</h2>
      </div>

      <div class="benefits-grid">
        ${benefitItems}
      </div>

      <div class="process-section">
        <h3 class="process-title">${content.benefitsAndTrust.processTitle}</h3>
        <div class="process-steps">
          ${processSteps}
        </div>
      </div>
    </div>
  `;
}

// Main Form Section Component
function createMainFormSection() {
  const content = getCurrentContent();
  const section = document.getElementById('main-form');

  section.innerHTML = `
    <div class="main-form-bg-effects">
      <div class="main-form-bg-left"></div>
    </div>
    <div class="container main-form-wrapper">
      <div class="main-form-layout">
        <div class="main-form-container">
          <div class="main-form-content animate-fade-in">
            <div class="main-form-header">
              <h2 class="main-form-title">${content.mainForm.title}</h2>
              <p class="main-form-subtitle">${content.mainForm.subtitle}</p>
            </div>

            <form class="main-contact-form" data-form="main">
              <div class="compact-form-grid">
                <div class="main-form-group">
                  <label class="main-form-label" for="main-name">${content.mainForm.fields.name}</label>
                  <input
                    type="text"
                    id="main-name"
                    name="name"
                    class="main-form-input"
                    placeholder="${content.mainForm.fields.name}"
                    required
                  >
                  <div class="main-form-error" id="main-name-error"></div>
                </div>

                <div class="main-form-group">
                  <label class="main-form-label" for="main-email">${content.mainForm.fields.email}</label>
                  <input
                    type="email"
                    id="main-email"
                    name="email"
                    class="main-form-input"
                    placeholder="${content.mainForm.fields.email}"
                    required
                  >
                  <div class="main-form-error" id="main-email-error"></div>
                </div>

                <div class="main-form-group">
                  <label class="main-form-label" for="main-phone">${content.mainForm.fields.phone}</label>
                  <input
                    type="tel"
                    id="main-phone"
                    name="phone"
                    class="main-form-input"
                    placeholder="${content.mainForm.fields.phone}"
                  >
                  <div class="main-form-error" id="main-phone-error"></div>
                </div>

                <div class="main-form-group">
                  <label class="main-form-label" for="main-case">${content.mainForm.fields.case}</label>
                  <textarea
                    id="main-case"
                    name="case"
                    class="main-form-textarea"
                    placeholder="${content.mainForm.fields.case}"
                    rows="3"
                  ></textarea>
                  <div class="main-form-error" id="main-case-error"></div>
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-large main-form-submit">
                ${content.mainForm.submit}
              </button>

              <p class="main-form-privacy">${content.mainForm.privacy}</p>

              <div class="main-form-success" id="main-success" style="display: none;"></div>
            </form>
          </div>
        </div>

        <div class="contact-container">
          <div class="contact-info">
            <h2 class="contact-title">${content.mainForm.contact.title}</h2>
            <p class="contact-subtitle">${content.mainForm.contact.subtitle}</p>

            <div class="contact-methods">
              <div class="contact-item">
                <div class="contact-icon">
                  <i data-lucide="mail"></i>
                </div>
                <div class="contact-details">
                  <span class="contact-label">Email</span>
                  <a href="mailto:${content.mainForm.contact.email}" class="contact-value">${content.mainForm.contact.email}</a>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-icon">
                  <i data-lucide="phone"></i>
                </div>
                <div class="contact-details">
                  <span class="contact-label">Phone</span>
                  <a href="tel:${content.mainForm.contact.phone}" class="contact-value">${content.mainForm.contact.phone}</a>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-icon">
                  <i data-lucide="instagram"></i>
                </div>
                <div class="contact-details">
                  <span class="contact-label">Instagram</span>
                  <a href="https://instagram.com/benavidesasociados" target="_blank" class="contact-value">${content.mainForm.contact.social.instagram}</a>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-icon">
                  <i data-lucide="linkedin"></i>
                </div>
                <div class="contact-details">
                  <span class="contact-label">LinkedIn</span>
                  <a href="https://linkedin.com/company/benavides-asociados" target="_blank" class="contact-value">${content.mainForm.contact.social.linkedin}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Testimonials Component
function createTestimonialsSection() {
  const content = getCurrentContent();
  const section = document.getElementById('testimonials');

  if (!content.testimonials || !section) {
    console.error('Testimonials content or section not found');
    return;
  }

  // Create testimonial cards
  const testimonialCards = content.testimonials.reviews.map((review, index) => `
    <div class="testimonial-card" style="animation-delay: ${index * 0.1}s">
      <div class="testimonial-content">
        <div class="testimonial-text">
          "${review.testimonial}"
        </div>
        <div class="testimonial-author">
          <div class="testimonial-avatar">
            <img src="${review.photo}" alt="${review.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face&auto=format'">
          </div>
          <div class="testimonial-info">
            <div class="testimonial-name">${review.name}</div>
            <div class="testimonial-country">${review.country}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="testimonials-wrapper">
      <div class="container">
        <div class="testimonials-header animate-fade-in">
          <h2 class="testimonials-title">${content.testimonials.title}</h2>
          <p class="testimonials-subtitle">${content.testimonials.subtitle}</p>
        </div>
      </div>
      
      <div class="testimonials-carousel-container">
        <div class="testimonials-carousel">
          <div class="testimonials-track">
            ${testimonialCards}
            ${testimonialCards}
          </div>
        </div>
        
        <div class="testimonials-gradient-left"></div>
        <div class="testimonials-gradient-right"></div>
      </div>
    </div>
  `;

  console.log('Testimonials section created successfully!');
}

// Form Component
function createFormSection(sectionId, isSecondForm = false) {
  const content = getCurrentContent();
  const formContent = isSecondForm ? content.secondForm : content.mainForm;
  const section = document.getElementById(sectionId);
  
  section.innerHTML = `
    <div class="container">
      <div class="form-container animate-fade-in">
        <h2 class="form-title">${formContent.title}</h2>
        <form class="contact-form" data-form="${isSecondForm ? 'second' : 'main'}">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="${sectionId}-name">${content.mainForm.fields.name}</label>
              <input 
                type="text" 
                id="${sectionId}-name" 
                name="name" 
                class="form-input" 
                placeholder="${content.mainForm.fields.name}"
                required
              >
              <div class="form-error" id="${sectionId}-name-error"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="${sectionId}-email">${content.mainForm.fields.email}</label>
              <input 
                type="email" 
                id="${sectionId}-email" 
                name="email" 
                class="form-input" 
                placeholder="${content.mainForm.fields.email}"
                required
              >
              <div class="form-error" id="${sectionId}-email-error"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="${sectionId}-phone">${content.mainForm.fields.phone}</label>
              <input 
                type="tel" 
                id="${sectionId}-phone" 
                name="phone" 
                class="form-input" 
                placeholder="${content.mainForm.fields.phone}"
              >
              <div class="form-error" id="${sectionId}-phone-error"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="${sectionId}-property">${content.mainForm.fields.property}</label>
              <input 
                type="text" 
                id="${sectionId}-property" 
                name="property" 
                class="form-input" 
                placeholder="${content.mainForm.fields.property}"
              >
              <div class="form-error" id="${sectionId}-property-error"></div>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-large" style="width: 100%;">
            ${content.mainForm.submit}
          </button>
          <div class="form-success" id="${sectionId}-success" style="display: none;"></div>
        </form>
      </div>
    </div>
  `;
}

// Modelo 210 Explanation Component
function createModeloExplanationSection() {
  const content = getCurrentContent();
  const section = document.getElementById('modelo-explanation');
  
  const accordionItems = content.modelo210.accordion.map((item, index) => `
    <div class="accordion-item">
      <button class="accordion-header" data-accordion="${index}">
        ${item.question}
        <span class="accordion-icon">▼</span>
      </button>
      <div class="accordion-content" id="accordion-${index}">
        <div class="accordion-body">
          ${item.answer}
        </div>
      </div>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="explanation-container animate-fade-in">
        <div class="section-header">
          <h2 class="section-title">${content.modelo210.title}</h2>
        </div>
        <div class="accordion">
          ${accordionItems}
        </div>
      </div>
    </div>
  `;
}

// Specialization Cards Component
function createSpecializationSection() {
  const content = getCurrentContent();
  const section = document.getElementById('specialization');
  
  const cards = content.specialization.cards.map((card, index) => `
    <div class="specialization-card" data-specialization="${card.title.toLowerCase()}">
      <i class="specialization-icon" data-lucide="${card.icon}"></i>
      <h3 class="card-title">${card.title}</h3>
      <p class="card-subtitle">${card.subtitle}</p>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title animate-fade-in">${content.specialization.title}</h2>
      </div>
      <div class="specialization-cards">
        ${cards}
      </div>
    </div>
  `;
}

// How It Works Component
function createHowItWorksSection() {
  const content = getCurrentContent();
  const section = document.getElementById('how-it-works');
  
  const steps = content.howItWorks.steps.map((step, index) => `
    <div class="step animate-fade-in" style="animation-delay: ${index * 0.1}s">
      <div class="step-number">${step.number}</div>
      <div class="step-content">
        <i class="step-icon" data-lucide="${step.icon}"></i>
        <h3>${step.title}</h3>
        <p>${step.description}</p>
      </div>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title animate-fade-in">${content.howItWorks.title}</h2>
      </div>
      <div class="process-steps">
        ${steps}
      </div>
    </div>
  `;
}

// Pain/Relief Blocks Component
function createPainReliefSection() {
  const content = getCurrentContent();
  const section = document.getElementById('pain-relief');
  
  const blocks = content.painRelief.map((block, index) => `
    <div class="pain-relief-block ${block.type} animate-fade-in" style="animation-delay: ${index * 0.2}s">
      <p class="pain-text">"${block.pain}"</p>
      <p class="relief-text">${block.relief}</p>
      <a href="#main-form" class="btn btn-primary">${block.cta}</a>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="segment-blocks">
        ${blocks}
      </div>
    </div>
  `;
}

// Benefits Component
function createBenefitsSection() {
  const content = getCurrentContent();
  const section = document.getElementById('benefits');
  
  const benefits = content.benefits.items.map((benefit, index) => `
    <div class="benefit-item animate-fade-in" style="animation-delay: ${index * 0.1}s">
      <div class="benefit-icon"><i data-lucide="check"></i></div>
      <p class="benefit-text">${benefit}</p>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title animate-fade-in">${content.benefits.title}</h2>
      </div>
      <div class="benefits-list benefits-grid">
        ${benefits}
      </div>
    </div>
  `;
}

/* Old testimonials function removed - using new carousel version above */

// Urgency Banner Component
function createUrgencyBannerSection() {
  const content = getCurrentContent();
  const section = document.getElementById('urgency-banner');
  
  section.innerHTML = `
    <div class="container">
      <div class="urgency-content animate-fade-in">
        <p class="urgency-text">${content.urgencyBanner.text}</p>
        <a href="#main-form" class="btn urgency-cta">${content.urgencyBanner.cta}</a>
      </div>
    </div>
  `;
}

// FAQ Component
function createFAQSection() {
  const content = getCurrentContent();
  const section = document.getElementById('faq');
  
  const faqItems = content.faq.questions.map((item, index) => `
    <div class="accordion-item">
      <button class="accordion-header" data-accordion="faq-${index}">
        ${item.question}
        <span class="accordion-icon">▼</span>
      </button>
      <div class="accordion-content" id="accordion-faq-${index}">
        <div class="accordion-body">
          ${item.answer}
        </div>
      </div>
    </div>
  `).join('');
  
  section.innerHTML = `
    <div class="container">
      <div class="faq-container">
        <div class="section-header">
          <h2 class="section-title animate-fade-in">${content.faq.title}</h2>
        </div>
        <div class="accordion faq-accordion">
          ${faqItems}
        </div>
      </div>
    </div>
  `;
}

// Footer Component
function createFooterSection() {
  const content = getCurrentContent();
  const footer = document.getElementById('footer');

  footer.innerHTML = `
    <div class="container">
      <div class="footer-main">
        <div class="footer-brand">
          <div class="footer-logo-container">
            <img src="assets/logo/Logo_Benavides_Negativo_Tagline.png" alt="Benavides Asociados" class="footer-logo">
          </div>
          <p class="footer-description">
            ${content.footer.description || 'Expert Spanish tax advisors for non-resident property owners. Trusted by thousands worldwide.'}
          </p>
        </div>

        <div class="footer-nav">
          <div class="footer-nav-section">
            <h3 class="footer-nav-title">${content.footer.services?.title || 'Servicios'}</h3>
            <div class="footer-nav-links">
              <a href="#solution" class="footer-nav-link">
                <i data-lucide="file-text"></i>
                <span>${content.footer.services?.modelo || 'Modelo 210'}</span>
              </a>
              <a href="#specialization" class="footer-nav-link">
                <i data-lucide="calculator"></i>
                <span>${content.footer.services?.rental || 'Impuestos de Alquiler'}</span>
              </a>
              <a href="#specialization" class="footer-nav-link">
                <i data-lucide="home"></i>
                <span>${content.footer.services?.ownership || 'Propiedad de Bienes'}</span>
              </a>
              <a href="#specialization" class="footer-nav-link">
                <i data-lucide="shield-check"></i>
                <span>${content.footer.services?.transfer || 'Transferencia de Propiedad'}</span>
              </a>
            </div>
          </div>

          <div class="footer-nav-section">
            <h3 class="footer-nav-title">${content.footer.legal?.title || 'Legal'}</h3>
            <div class="footer-nav-links">
              <a href="#" class="footer-nav-link">
                <i data-lucide="shield"></i>
                <span>${content.footer.legal?.privacy || 'Política de Privacidad'}</span>
              </a>
              <a href="#" class="footer-nav-link">
                <i data-lucide="file-check"></i>
                <span>${content.footer.legal?.terms || 'Términos de Servicio'}</span>
              </a>
              <a href="#" class="footer-nav-link">
                <i data-lucide="cookie"></i>
                <span>${content.footer.legal?.cookies || 'Política de Cookies'}</span>
              </a>
              <a href="#" class="footer-nav-link">
                <i data-lucide="info"></i>
                <span>${content.footer.legal?.about || 'Sobre Nosotros'}</span>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-contact-social">
          <div class="footer-contact-section">
            <h3 class="footer-nav-title">${content.footer.contact.title}</h3>
            <div class="footer-contact-items">
              <div class="footer-contact-item">
                <i data-lucide="map-pin"></i>
                <span>${content.footer.contact.address}</span>
              </div>
              <div class="footer-contact-item">
                <i data-lucide="phone"></i>
                <a href="tel:${content.footer.contact.phone}">${content.footer.contact.phone}</a>
              </div>
              <div class="footer-contact-item">
                <i data-lucide="mail"></i>
                <a href="mailto:${content.footer.contact.email}">${content.footer.contact.email}</a>
              </div>
            </div>
          </div>

          <div class="footer-social-section">
            <h3 class="footer-social-title">${content.footer.social?.title || 'Síguenos'}</h3>
            <div class="footer-social">
              <a href="#" class="footer-social-link" aria-label="LinkedIn">
                <i data-lucide="linkedin"></i>
              </a>
              <a href="#" class="footer-social-link" aria-label="Instagram">
                <i data-lucide="instagram"></i>
              </a>
              <a href="#" class="footer-social-link" aria-label="Facebook">
                <i data-lucide="facebook"></i>
              </a>
              <a href="#" class="footer-social-link" aria-label="Twitter">
                <i data-lucide="twitter"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <p class="footer-copyright">
            &copy; ${new Date().getFullYear()} Benavides Asociados. ${content.footer.copyright || 'Todos los derechos reservados.'}
          </p>
          <div class="footer-bottom-links">
            <a href="#hero" class="footer-bottom-link">${content.navbar?.nav?.home || 'Inicio'}</a>
            <a href="#main-form" class="footer-bottom-link">${content.navbar?.cta || 'Contáctanos'}</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// FAQ Section
function createFAQSection() {
  const content = getCurrentContent();
  const section = document.getElementById('faq');

  if (!content.faq || !section) {
    console.error('FAQ content or section not found');
    return;
  }

  const faqItems = content.faq.questions.map((item, index) => `
    <div class="faq-item">
      <button class="faq-question" data-faq="${index}" aria-expanded="false">
        <span class="faq-question-text">${item.question}</span>
        <i class="faq-icon" data-lucide="chevron-down"></i>
      </button>
      <div class="faq-answer" id="faq-${index}">
        <div class="faq-answer-content">
          <p>${item.answer}</p>
        </div>
      </div>
    </div>
  `).join('');

  section.innerHTML = `
    <div class="container">
      <div class="faq-header">
        <h2 class="faq-title">${content.faq.title}</h2>
        <p class="faq-subtitle">${content.faq.subtitle}</p>
      </div>

      <div class="faq-container">
        <div class="faq-list">
          ${faqItems}
        </div>

        <div class="faq-cta">
          <div class="faq-cta-content">
            <h3 class="faq-cta-title">${content.faq.cta?.title || 'Still have questions?'}</h3>
            <p class="faq-cta-text">${content.faq.cta?.text || 'Our experts are here to help you navigate Spanish tax requirements with confidence.'}</p>
            <a href="#main-form" class="btn btn-primary faq-cta-btn">
              <i data-lucide="message-circle"></i>
              <span>${getCurrentContent().navbar?.cta || 'Contact Us'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// FAQ Accordion Functionality
function initializeFAQAccordions() {
  // Remove existing listeners to avoid duplicates
  document.removeEventListener('click', handleFAQClick);
  document.addEventListener('click', handleFAQClick);
}

function handleFAQClick(e) {
  const faqQuestion = e.target.closest('.faq-question');
  if (faqQuestion) {
    e.preventDefault();

    const faqIndex = faqQuestion.getAttribute('data-faq');
    const faqAnswer = document.getElementById(`faq-${faqIndex}`);
    const faqIcon = faqQuestion.querySelector('.faq-icon');
    const isExpanded = faqQuestion.getAttribute('aria-expanded') === 'true';

    // Close all other FAQ items
    document.querySelectorAll('.faq-question').forEach(question => {
      if (question !== faqQuestion) {
        question.setAttribute('aria-expanded', 'false');
        const otherIndex = question.getAttribute('data-faq');
        const otherAnswer = document.getElementById(`faq-${otherIndex}`);
        const otherIcon = question.querySelector('.faq-icon');
        if (otherAnswer) otherAnswer.classList.remove('active');
        question.classList.remove('active');
        if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
      }
    });

    // Toggle current FAQ item
    if (isExpanded) {
      faqQuestion.setAttribute('aria-expanded', 'false');
      if (faqAnswer) faqAnswer.classList.remove('active');
      faqQuestion.classList.remove('active');
      if (faqIcon) faqIcon.style.transform = 'rotate(0deg)';
    } else {
      faqQuestion.setAttribute('aria-expanded', 'true');
      if (faqAnswer) faqAnswer.classList.add('active');
      faqQuestion.classList.add('active');
      if (faqIcon) faqIcon.style.transform = 'rotate(180deg)';
    }
  }
}

// Accordion Functionality
function initializeAccordions() {
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('accordion-header')) {
      e.preventDefault();
      
      const header = e.target;
      const accordionId = header.getAttribute('data-accordion');
      const content = document.getElementById(`accordion-${accordionId}`);
      const icon = header.querySelector('.accordion-icon');
      
      // Close other accordions in the same container
      const accordion = header.closest('.accordion');
      const otherHeaders = accordion.querySelectorAll('.accordion-header');
      const otherContents = accordion.querySelectorAll('.accordion-content');
      
      otherHeaders.forEach(otherHeader => {
        if (otherHeader !== header) {
          otherHeader.classList.remove('active');
          otherHeader.querySelector('.accordion-icon').style.transform = 'rotate(0deg)';
        }
      });
      
      otherContents.forEach(otherContent => {
        if (otherContent !== content) {
          otherContent.classList.remove('active');
        }
      });
      
      // Toggle current accordion
      header.classList.toggle('active');
      content.classList.toggle('active');
      
      if (header.classList.contains('active')) {
        icon.style.transform = 'rotate(180deg)';
      } else {
        icon.style.transform = 'rotate(0deg)';
      }
    }
  });
}

// Form Validation and Submission
function initializeForms() {
  document.addEventListener('submit', function(e) {
    if (e.target.classList.contains('contact-form') || e.target.classList.contains('main-contact-form')) {
      e.preventDefault();

      const form = e.target;
      const formType = form.getAttribute('data-form');
      const formData = new FormData(form);

      // Basic validation
      let isValid = true;
      const requiredFields = ['name', 'email'];

      requiredFields.forEach(field => {
        const input = form.querySelector(`[name="${field}"]`);
        const errorDiv = form.querySelector(`#${input.id}-error`);

        if (!input.value.trim()) {
          errorDiv.textContent = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
          errorDiv.style.display = 'block';
          isValid = false;
        } else {
          errorDiv.style.display = 'none';
        }
      });

      // Email validation
      const emailInput = form.querySelector('[name="email"]');
      const emailError = form.querySelector(`#${emailInput.id}-error`);
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailInput.value && !emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.style.display = 'block';
        isValid = false;
      }

      if (isValid) {
        // Simulate form submission
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Sending...';

        setTimeout(() => {
          const successDiv = form.querySelector('.form-success, .main-form-success');
          successDiv.textContent = 'Thank you! We\'ll contact you within 24 hours.';
          successDiv.style.display = 'block';

          form.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;

          // Hide success message after 5 seconds
          setTimeout(() => {
            successDiv.style.display = 'none';
          }, 5000);
        }, 2000);
      }
    }
  });
}

// Specialization Card Selection
function initializeSpecializationCards() {
  document.addEventListener('click', function(e) {
    if (e.target.closest('.specialization-card')) {
      const card = e.target.closest('.specialization-card');
      const specialization = card.getAttribute('data-specialization');
      
      // Remove active class from all cards
      document.querySelectorAll('.specialization-card').forEach(c => {
        c.classList.remove('active');
      });
      
      // Add active class to clicked card
      card.classList.add('active');
      
      // Scroll to pain/relief section
      setTimeout(() => {
        document.getElementById('pain-relief').scrollIntoView({
          behavior: 'smooth'
        });
      }, 300);
    }
  });
}

// Update Navbar Content
function updateNavbarContent() {
  const content = getCurrentContent();

  // Update navigation links
  document.querySelectorAll('[data-nav]').forEach(element => {
    const navKey = element.getAttribute('data-nav');
    if (content.navbar.nav[navKey]) {
      element.textContent = content.navbar.nav[navKey];
    }
  });

  // Update CTA buttons
  document.querySelectorAll('[data-cta="navbar"]').forEach(element => {
    element.textContent = content.navbar.cta;
  });

  // Update aria-labels
  document.querySelectorAll('[data-aria]').forEach(element => {
    const ariaKey = element.getAttribute('data-aria');
    if (content.navbar.aria[ariaKey]) {
      element.setAttribute('aria-label', content.navbar.aria[ariaKey]);
    }
  });
}

// Update all content when language changes
function updateContent() {
  updateNavbarContent();
  createHeroSection();
  createPainPointsSection();
  createSolutionSection();
  createBenefitsAndTrustSection();
  createMainFormSection();
  createTestimonialsSection();
  createFAQSection();
  createFooterSection();

  // Reinitialize interactive components
  setTimeout(() => {
    initializeForms();
    initializeFAQAccordions();

    // Initialize Lucide icons for dynamically created content
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }, 100);
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
  updateContent();
  initializeFAQAccordions();
});
