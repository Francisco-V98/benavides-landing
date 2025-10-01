// Bilingual Content Structure
const content = {
  en: {
    // Navbar
    navbar: {
      nav: {
        home: "Home",
        services: "Advisory Services",
        lawyers: "Lawyers",
        firm: "Firm",
        blog: "Blog"
      },
      cta: "Contact Us",
      aria: {
        toggleTheme: "Toggle theme",
        toggleMenu: "Toggle menu"
      }
    },

    // Hero Section
    hero: {
      title: "Own property in Spain? Your taxes handled by real humans - in just 7 days.",
      subtitle: "Trusted by 10,000+ expats | 100% remote | No Spanish needed",
      cta: "Talk to a tax advisor now"
    },

    // Pain Points Section
    painPoints: {
      title: "Does this sound familiar?",
      subtitle: "Common struggles that keep non-resident property owners awake at night",
      points: [
        {
          icon: "home",
          title: "Hidden Selling Costs",
          description: "Selling property means unexpected taxes, capital gains complications, and mysterious withholdings you can't recover alone."
        },
        {
          icon: "calendar-x",
          title: "Quarterly Rental Nightmare",
          description: "Renting out your Spanish home? Prepare for quarterly declarations, high non-EU rates, and constant tax office demands."
        },
        {
          icon: "alert-triangle",
          title: "Empty Property Penalties",
          description: "Think empty homes are tax-free? Wrong. Skip the Modelo 210 and face fines, liens, and future sale complications."
        },
        {
          icon: "file-x",
          title: "Spanish Bureaucracy Maze",
          description: "Endless forms in Spanish, changing regulations, missed deadlines, and the constant fear of doing something wrong."
        }
      ]
    },

    // Solution Section
    solution: {
      title: "The Solution: We Handle Your Modelo 210",
      intro: "The Modelo 210 is the official tax return for non-residents. It's mandatory, and failing to file can result in fines and liens. We make the entire process simple for you.",
      keyPoints: [
        {
          question: "What is it?",
          answer: "The official tax return (IRNR) for non-residents owning property or earning income in Spain.",
          icon: "file-text"
        },
        {
          question: "Why it matters",
          answer: "Even if your property isn't rented, you must declare an imputed income.",
          icon: "alert-circle"
        },
        {
          question: "What we cover",
          answer: "Property Tax (IBI), Rental Income, Capital Gains & more.",
          icon: "shield-check"
        }
      ],
      cta: "Get my Modelo 210 filed"
    },

    // Benefits and Trust Section
    benefitsAndTrust: {
      title: "A Simple Process & a Team You Can Trust",
      benefits: [
        {
          icon: "user-check",
          text: "Human advisors only – no bots"
        },
        {
          icon: "globe",
          text: "Available worldwide"
        },
        {
          icon: "languages",
          text: "English, German & French support"
        },
        {
          icon: "briefcase",
          text: "Legal & tax team under one roof"
        },
        {
          icon: "clock",
          text: "Reply in 24h guaranteed"
        },
        {
          icon: "calendar",
          text: "Year-round service"
        }
      ],
      processTitle: "Our Process in 4 Steps:",
      steps: [
        {
          number: "01",
          icon: "phone",
          title: "You contact us",
          description: "We speak English. We explain everything."
        },
        {
          number: "02",
          icon: "search",
          title: "We analyze your case",
          description: "Our experts identify required documents and prepare your plan."
        },
        {
          number: "03",
          icon: "file-text",
          title: "We collect documents & manage appointments",
          description: "We even help you get missing papers."
        },
        {
          number: "04",
          icon: "send",
          title: "You get it done – fast & clean",
          description: "Your Modelo 210 submitted in record time."
        }
      ]
    },

    // Main Form Section
    mainForm: {
      title: "Don't risk a fine. Get your free consultation now.",
      subtitle: "Complete the form below and our tax experts will contact you within 24 hours to discuss your specific case.",
      fields: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        case: "Brief description of your case"
      },
      submit: "Get Free Consultation",
      privacy: "We respect your privacy. Your information is secure and will never be shared.",
      contact: {
        title: "Get in Touch",
        subtitle: "Prefer to contact us directly?",
        email: "info@benavidesasociados.com",
        phone: "+34 910 123 456",
        social: {
          instagram: "@benavidesasociados",
          linkedin: "Benavides Asociados"
        }
      }
    },


    // Footer
    footer: {
      description: "Expert Spanish tax advisors for non-resident property owners. Trusted by thousands worldwide.",
      contact: {
        title: "Contact Us",
        address: "Madrid, Spain",
        phone: "+34 XXX XXX XXX",
        email: "info@benavidesasociados.com"
      },
      services: {
        title: "Services",
        modelo: "Modelo 210",
        rental: "Rental Taxes",
        ownership: "Property Ownership",
        transfer: "Property Transfer"
      },
      legal: {
        title: "Legal",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        cookies: "Cookie Policy",
        about: "About Us"
      },
      social: {
        title: "Follow Us",
        linkedin: "LinkedIn",
        facebook: "Facebook",
        twitter: "Twitter"
      },
      copyright: "All rights reserved."
    },

    // FAQ Section
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Common questions from non-resident property owners",
      cta: {
        title: "Still have questions?",
        text: "Our experts are here to help you navigate Spanish tax requirements with confidence."
      },
      questions: [
        {
          question: "What is the Modelo 210?",
          answer: "The Modelo 210 is Spain's non-resident income tax form (IRNR). If you own property in Spain but live abroad, you must file it to declare rental income, capital gains, or even an \"imputed income\" if the home is empty."
        },
        {
          question: "Do I have to file if I don't live in Spain?",
          answer: "Yes. All non-residents who own property in Spain must file, even if they don't rent it out. Not filing can result in fines and problems when selling the property."
        },
        {
          question: "What if I never filed before?",
          answer: "Don't worry. We can help you regularize past years by filing retroactively and reducing potential surcharges. Many clients come to us after years of not knowing they had to file."
        },
        {
          question: "I inherited a property, what now?",
          answer: "Inheritance in Spain comes with both legal and tax steps. You must declare the inheritance, pay the corresponding inheritance tax, and then continue filing Modelo 210 as a new non-resident owner. We manage the entire process for you."
        },
        {
          question: "Can I speak to someone in English?",
          answer: "Absolutely. Our team offers service in English. You'll always deal with a human advisor who explains everything clearly in your language."
        }
      ]
    },

    // Testimonials Section
    testimonials: {
      title: "What Our Clients Say",
      subtitle: "Real experiences from property owners who trust us with their Spanish taxes",
      reviews: [
        {
          name: "Sarah Johnson",
          country: "United Kingdom",
          photo: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Benavides Asociados made my Spanish tax obligations incredibly simple. I was dreading the paperwork, but they handled everything professionally and kept me informed throughout the entire process."
        },
        {
          name: "Hans Mueller", 
          country: "Germany",
          photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "After years of struggling with Spanish bureaucracy, finding this team was a huge relief. They speak perfect English and German, and saved me from making costly mistakes."
        },
        {
          name: "Marie Dubois",
          country: "France", 
          photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Professional, reliable, and completely transparent. They explained everything clearly and delivered exactly what they promised. My Modelo 210 was filed perfectly on time."
        },
        {
          name: "David Thompson",
          country: "Canada",
          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face&auto=format", 
          testimonial: "I was worried about penalties for late filing, but Benavides Asociados handled everything swiftly and efficiently. Great communication and very reasonable fees."
        },
        {
          name: "Anna Kowalski",
          country: "Poland",
          photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Excellent service from start to finish. They helped me understand my tax obligations and took care of all the complex paperwork. I highly recommend them!"
        },
        {
          name: "Roberto Silva",
          country: "Brazil",
          photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "As a non-EU resident, I was facing high tax rates. Their expertise saved me both money and stress. The team is incredibly knowledgeable about international tax law."
        },
        {
          name: "Emma Wilson",
          country: "Australia", 
          photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Moving to Spain seemed overwhelming until I found Benavides Asociados. They made the tax process so straightforward and were always available to answer my questions."
        },
        {
          name: "Lars Andersen",
          country: "Norway",
          photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=face&auto=format", 
          testimonial: "Their attention to detail is remarkable. Every document was perfect, every deadline met. I couldn't have navigated Spanish tax law without their expert guidance."
        }
      ]
    }
  },
  
  es: {
    // Navbar
    navbar: {
      nav: {
        home: "Inicio",
        services: "Servicios de Asesoría",
        lawyers: "Abogados",
        firm: "Despacho",
        blog: "Blog"
      },
      cta: "Contáctanos",
      aria: {
        toggleTheme: "Cambiar tema",
        toggleMenu: "Abrir menú"
      }
    },

    // Hero Section
    hero: {
      title: "¿Tienes propiedad en España? Tus impuestos gestionados por personas reales - en solo 7 días.",
      subtitle: "Confianza de más de 10,000 expatriados | 100% remoto | No necesitas español",
      cta: "Habla con un asesor fiscal ahora"
    },

    // Pain Points Section
    painPoints: {
      title: "¿Te suena familiar?",
      subtitle: "Problemas comunes que mantienen despiertos a los propietarios no residentes",
      points: [
        {
          icon: "home",
          title: "Costos Ocultos de Venta",
          description: "Vender propiedad significa impuestos inesperados, complicaciones de plusvalías y retenciones misteriosas que no puedes recuperar solo."
        },
        {
          icon: "calendar-x",
          title: "Pesadilla Trimestral de Alquiler",
          description: "¿Alquilas tu casa española? Prepárate para declaraciones trimestrales, altas tasas para no-UE y constantes exigencias de hacienda."
        },
        {
          icon: "alert-triangle",
          title: "Multas por Propiedad Vacía",
          description: "¿Crees que las casas vacías no pagan impuestos? Error. Omite el Modelo 210 y enfrentarás multas, embargos y complicaciones futuras."
        },
        {
          icon: "file-x",
          title: "Laberinto Burocrático Español",
          description: "Formularios infinitos en español, regulaciones cambiantes, plazos perdidos y el miedo constante de hacer algo mal."
        }
      ]
    },

    // Solution Section
    solution: {
      title: "La Solución: Nosotros Gestionamos tu Modelo 210",
      intro: "El Modelo 210 es la declaración oficial de impuestos para no residentes. Es obligatorio, y no presentarlo puede resultar en multas y embargos. Nosotros hacemos que todo el proceso sea simple para ti.",
      keyPoints: [
        {
          question: "¿Qué es?",
          answer: "La declaración oficial de impuestos (IRNR) para no residentes que poseen propiedades u obtienen ingresos en España.",
          icon: "file-text"
        },
        {
          question: "Por qué es importante",
          answer: "Incluso si tu propiedad no está alquilada, debes declarar una renta imputada.",
          icon: "alert-circle"
        },
        {
          question: "Qué cubrimos",
          answer: "Impuesto de Bienes Inmuebles (IBI), Ingresos por Alquiler, Ganancias de Capital y más.",
          icon: "shield-check"
        }
      ],
      cta: "Tramitar mi Modelo 210"
    },

    // Benefits and Trust Section
    benefitsAndTrust: {
      title: "Un Proceso Simple y un Equipo en Quien Confiar",
      benefits: [
        {
          icon: "user-check",
          text: "Solo asesores humanos – sin bots"
        },
        {
          icon: "globe",
          text: "Disponible mundialmente"
        },
        {
          icon: "languages",
          text: "Soporte en inglés, alemán y francés"
        },
        {
          icon: "briefcase",
          text: "Equipo legal y fiscal bajo un mismo techo"
        },
        {
          icon: "clock",
          text: "Respuesta en 24h garantizada"
        },
        {
          icon: "calendar",
          text: "Servicio todo el año"
        }
      ],
      processTitle: "Nuestro Proceso en 4 Pasos:",
      steps: [
        {
          number: "01",
          icon: "phone",
          title: "Nos contactas",
          description: "Hablamos español e inglés. Te explicamos todo."
        },
        {
          number: "02",
          icon: "search",
          title: "Analizamos tu caso",
          description: "Nuestros expertos identifican documentos requeridos y preparan tu plan."
        },
        {
          number: "03",
          icon: "file-text",
          title: "Recopilamos documentos y gestionamos citas",
          description: "Incluso te ayudamos a obtener papeles faltantes."
        },
        {
          number: "04",
          icon: "send",
          title: "Lo tienes hecho – rápido y limpio",
          description: "Tu Modelo 210 presentado en tiempo récord."
        }
      ]
    },

    // Main Form Section
    mainForm: {
      title: "No arriesgues una multa. Obtén tu consulta gratuita ahora.",
      subtitle: "Completa el formulario a continuación y nuestros expertos fiscales te contactarán en 24 horas para discutir tu caso específico.",
      fields: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        phone: "Número de Teléfono",
        case: "Breve descripción de tu caso"
      },
      submit: "Obtener Consulta Gratuita",
      privacy: "Respetamos tu privacidad. Tu información es segura y nunca será compartida.",
      contact: {
        title: "Contáctanos",
        subtitle: "¿Prefieres contactarnos directamente?",
        email: "info@benavidesasociados.com",
        phone: "+34 910 123 456",
        social: {
          instagram: "@benavidesasociados",
          linkedin: "Benavides Asociados"
        }
      }
    },


    // Footer
    footer: {
      description: "Asesores fiscales españoles expertos para propietarios no residentes. Confianza de miles en todo el mundo.",
      contact: {
        title: "Contáctanos",
        address: "Madrid, España",
        phone: "+34 XXX XXX XXX",
        email: "info@benavidesasociados.com"
      },
      services: {
        title: "Servicios",
        modelo: "Modelo 210",
        rental: "Impuestos de Alquiler",
        ownership: "Propiedad de Bienes",
        transfer: "Transferencia de Propiedad"
      },
      legal: {
        title: "Legal",
        privacy: "Política de Privacidad",
        terms: "Términos de Servicio",
        cookies: "Política de Cookies",
        about: "Sobre Nosotros"
      },
      social: {
        title: "Síguenos",
        linkedin: "LinkedIn",
        facebook: "Facebook",
        twitter: "Twitter"
      },
      copyright: "Todos los derechos reservados."
    },

    // FAQ Section
    faq: {
      title: "Preguntas Frecuentes",
      subtitle: "Preguntas comunes de propietarios no residentes",
      cta: {
        title: "¿Aún tienes preguntas?",
        text: "Nuestros expertos están aquí para ayudarte a navegar los requisitos fiscales españoles con confianza."
      },
      questions: [
        {
          question: "¿Qué es el Modelo 210?",
          answer: "El Modelo 210 es el formulario de impuesto sobre la renta de no residentes (IRNR) de España. Si posees una propiedad en España pero vives en el extranjero, debes presentarlo para declarar ingresos de alquiler, ganancias de capital, o incluso una \"renta imputada\" si la vivienda está vacía."
        },
        {
          question: "¿Tengo que presentar si no vivo en España?",
          answer: "Sí. Todos los no residentes que poseen propiedades en España deben presentar, incluso si no las alquilan. No presentar puede resultar en multas y problemas al vender la propiedad."
        },
        {
          question: "¿Qué pasa si nunca presenté antes?",
          answer: "No te preocupes. Podemos ayudarte a regularizar años anteriores presentando retroactivamente y reduciendo posibles recargos. Muchos clientes vienen a nosotros después de años sin saber que tenían que presentar."
        },
        {
          question: "Heredé una propiedad, ¿qué hago ahora?",
          answer: "La herencia en España conlleva tanto pasos legales como fiscales. Debes declarar la herencia, pagar el impuesto de sucesiones correspondiente, y luego continuar presentando el Modelo 210 como nuevo propietario no residente. Gestionamos todo el proceso por ti."
        },
        {
          question: "¿Puedo hablar con alguien en español?",
          answer: "Por supuesto. Nuestro equipo ofrece servicio en español. Siempre tratarás con un asesor humano que te explica todo claramente en tu idioma."
        }
      ]
    },

    // Testimonials Section
    testimonials: {
      title: "Lo Que Dicen Nuestros Clientes",
      subtitle: "Experiencias reales de propietarios que confían en nosotros con sus impuestos españoles",
      reviews: [
        {
          name: "Sarah Johnson",
          country: "Reino Unido",
          photo: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Benavides Asociados hizo que mis obligaciones fiscales españolas fueran increíblemente simples. Temía el papeleo, pero lo manejaron profesionalmente y me mantuvieron informada durante todo el proceso."
        },
        {
          name: "Hans Mueller", 
          country: "Alemania",
          photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Después de años luchando con la burocracia española, encontrar este equipo fue un gran alivio. Hablan perfecto inglés y alemán, y me salvaron de cometer errores costosos."
        },
        {
          name: "Marie Dubois",
          country: "Francia", 
          photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Profesionales, confiables y completamente transparentes. Me explicaron todo claramente y cumplieron exactamente lo que prometieron. Mi Modelo 210 se presentó perfectamente a tiempo."
        },
        {
          name: "David Thompson",
          country: "Canadá",
          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face&auto=format", 
          testimonial: "Estaba preocupado por las multas por presentar tarde, pero Benavides Asociados manejó todo rápida y eficientemente. Excelente comunicación y tarifas muy razonables."
        },
        {
          name: "Anna Kowalski",
          country: "Polonia",
          photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Excelente servicio de principio a fin. Me ayudaron a entender mis obligaciones fiscales y se encargaron de todo el papeleo complejo. ¡Los recomiendo altamente!"
        },
        {
          name: "Roberto Silva",
          country: "Brasil",
          photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Como residente no-UE, enfrentaba altas tasas de impuestos. Su experiencia me ahorró dinero y estrés. El equipo es increíblemente conocedor del derecho fiscal internacional."
        },
        {
          name: "Emma Wilson",
          country: "Australia", 
          photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=face&auto=format",
          testimonial: "Mudarme a España parecía abrumador hasta que encontré Benavides Asociados. Hicieron el proceso fiscal muy sencillo y siempre estuvieron disponibles para responder mis preguntas."
        },
        {
          name: "Lars Andersen",
          country: "Noruega",
          photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=face&auto=format", 
          testimonial: "Su atención al detalle es notable. Cada documento fue perfecto, cada plazo cumplido. No podría haber navegado la ley fiscal española sin su orientación experta."
        }
      ]
    }
  }
};

// Current language state
let currentLanguage = 'en';

// Language switching function
function switchLanguage(lang) {
  currentLanguage = lang;
  updateContent();
  
  // Update active language button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.lang === lang) {
      btn.classList.add('active');
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
}

// Get current content
function getCurrentContent() {
  return content[currentLanguage];
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { content, getCurrentContent, switchLanguage };
}
