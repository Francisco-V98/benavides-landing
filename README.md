# Benavides Asociados - Landing Page

A modern, responsive landing page for Benavides Asociados, Spanish tax experts specializing in non-resident property owners.

## 🌟 Features

### ✨ Core Features
- **Bilingual Support**: Complete Spanish/English content switching
- **Dark/Light Theme**: Automatic theme detection with manual toggle
- **Responsive Design**: Mobile-first approach with optimized layouts
- **Video Integration**: YouTube video embedded in hero section
- **Interactive Forms**: Contact forms with validation and feedback
- **Smooth Animations**: Intersection Observer-based animations
- **Accessibility**: WCAG compliant with keyboard navigation support

### 🎨 Design System
- **Modern UI**: Clean, professional design following UX best practices
- **Brand Colors**: Custom color palette with semantic variants
- **Typography**: Lora (headings) + Kumbh Sans (body) font combination
- **Components**: Reusable card, button, form, and accordion components
- **Gradients**: Multiple gradient variants for backgrounds and overlays

### 📱 Sections
1. **Hero Section**: Main value proposition with video
2. **Contact Forms**: Lead generation forms (2 instances)
3. **Modelo 210 Explanation**: Accordion-based information
4. **Specialization Cards**: Interactive service selection
5. **Process Steps**: How the service works
6. **Pain/Relief Blocks**: Targeted messaging for different user types
7. **Benefits Grid**: Service advantages
8. **Testimonials**: Client reviews and social proof
9. **Urgency Banner**: Call-to-action with deadline messaging
10. **FAQ Section**: Common questions with accordion interface
11. **Footer**: Contact information and links

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. For development, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## 📁 Project Structure

```
benavides-landing/
├── index.html                 # Main HTML file
├── assets/
│   └── logo/                 # Brand logos (6 variants)
├── styles/
│   ├── variables.css         # CSS custom properties and design tokens
│   ├── base.css             # Base styles and typography
│   ├── components.css       # Reusable component styles
│   ├── sections.css         # Section-specific styles
│   └── responsive.css       # Responsive design and media queries
├── js/
│   ├── content.js           # Bilingual content structure
│   ├── components.js        # Component creation functions
│   └── main.js              # Main application logic
├── infoData/
│   ├── wordings.md          # Content structure documentation
│   └── styles-guide.md      # Design system documentation
└── README.md                # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: `#002A3A` (Brand Blue)
- **Accent**: `#EAAA00` (Brand Yellow)
- **Neutral**: `#D7D2CB` (Light Gray)
- **Semantic**: Success, Error, Warning, Info variants

### Typography
- **Headings**: Lora (serif) - Bold weight
- **Body**: Kumbh Sans (sans-serif) - Regular/Medium/Semibold
- **Responsive**: Fluid typography using `clamp()`

### Spacing System
- **8px Grid System**: All spacing follows multiples of 8px (0.5rem) for consistency
- **4px Micro-adjustments**: For fine-tuning, multiples of 4px (0.25rem) are allowed
- **2px Exception**: Only for very small adjustments (borders, fine details)
- **Base Unit**: 1rem = 16px, spacing variables use rem units
- **Scale**: 4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
- **Responsive**: Spacing scales proportionally across breakpoints

#### Spacing Variables
```css
--space-xs: 0.25rem;   /* 4px  - micro adjustments */
--space-sm: 0.5rem;    /* 8px  - base unit */
--space-md: 1rem;      /* 16px - standard spacing */
--space-lg: 1.5rem;    /* 24px - section spacing */
--space-xl: 2rem;      /* 32px - large spacing */
--space-2xl: 3rem;     /* 48px - section gaps */
--space-3xl: 4rem;     /* 64px - major sections */
--space-4xl: 6rem;     /* 96px - page sections */
--space-5xl: 8rem;     /* 128px - hero sections */
```

## 🌐 Internationalization

The site supports Spanish and English with:
- Complete content translation
- Language toggle in header
- Persistent language preference
- SEO-friendly language attributes

### Adding New Languages
1. Extend the `content` object in `js/content.js`
2. Add language button in HTML
3. Update language switching logic

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1200px
- **Large Desktop**: > 1200px

## ♿ Accessibility Features

- **WCAG 2.1 AA Compliant**
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators
- **Color Contrast**: Meets accessibility standards
- **Reduced Motion**: Respects user preferences

## 🔧 Customization

### Updating Content
Edit the content object in `js/content.js` to modify text, add sections, or change messaging.

### Styling Changes
- **Colors**: Modify CSS custom properties in `styles/variables.css`
- **Typography**: Update font imports and variables
- **Layout**: Adjust grid and flexbox properties in component styles

### Design System Rules
- **8px Grid System**: All measurements must be multiples of 8px (0.5rem)
- **4px Micro-spacing**: Use for fine adjustments only (borders, small gaps)
- **2px Exception**: Only for very fine details (thin borders, outlines)
- **Icon Sizes**: 16px, 24px, 32px, 48px, 64px (all multiples of 8)
- **Spacing**: Use predefined `--space-*` variables
- **Border Radius**: Use predefined `--radius-*` variables

### Adding New Sections
1. Add HTML structure to `index.html`
2. Create component function in `js/components.js`
3. Add styles in appropriate CSS file
4. Update content structure in `js/content.js`

## 🚀 Performance Optimizations

- **Lazy Loading**: Images load on scroll
- **Critical CSS**: Above-the-fold styles prioritized
- **Font Loading**: Optimized web font loading
- **Image Optimization**: Responsive images with proper formats
- **Minification**: CSS and JS can be minified for production

## 📊 Analytics Integration

The site includes hooks for analytics tracking:
- Form interactions
- Scroll depth
- Button clicks
- Language/theme changes

Integrate with Google Analytics, Adobe Analytics, or other platforms by updating the `FormTracker` class.

## 🔒 Security Considerations

- **Form Validation**: Client and server-side validation recommended
- **HTTPS**: Use HTTPS in production
- **Content Security Policy**: Implement CSP headers
- **Input Sanitization**: Sanitize all user inputs

## 🌟 Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Progressive Enhancement**: Graceful degradation for older browsers
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+

## 📝 License

This project is proprietary to Benavides Asociados. All rights reserved.

## 🤝 Contributing

For internal development:
1. Follow the established code structure
2. Test across all supported browsers
3. Ensure accessibility compliance
4. Update documentation for any changes

## 📞 Support

For technical support or questions about this landing page:
- Email: info@benavidesasociados.com
- Phone: +34 XXX XXX XXX

---

**Built with ❤️ for Benavides Asociados**
