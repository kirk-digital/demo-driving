# Premier Driving School - Website

A modern, sleek, and minimalistic UK driving instructor website landing page built with vanilla HTML, CSS, and JavaScript.

## Features

- 🎨 Modern design with red, white, and black UK driving school theme
- 📱 Fully responsive design for all devices
- ⚡ Fast and lightweight - no dependencies
- 🎯 Engaging sections for students:
  - Hero section with compelling CTA
  - Why Choose Us features
  - Services and pricing
  - Student testimonials carousel
  - Contact form
- 🎭 Smooth animations and transitions
- ♿ Accessible and SEO-friendly
- 📦 Pure HTML/CSS/JS - no build process required

## Getting Started

### Option 1: Open Directly

Simply open `index.html` in your web browser! No installation or build process needed.

### Option 2: Use a Local Server

For best results (especially with form submissions), use a local server:

**Python:**
```bash
python -m http.server 8000
```

**Node.js (http-server):**
```bash
npx http-server
```

**PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
driving_school/
├── index.html      # Main HTML file
├── styles.css      # All CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Customization

### Colors

The color scheme can be customized in `styles.css` by modifying the CSS variables:

```css
:root {
  --color-red: #DC2626;
  --color-red-dark: #B91C1C;
  --color-red-light: #EF4444;
  --color-white: #FFFFFF;
  --color-black: #111827;
  /* ... */
}
```

### Content

- **Website name/branding**: Update the logo text in `index.html` (search for "Premier")
- **Contact information**: Update phone, email, and hours in the contact section
- **Testimonials**: Edit the `testimonials` array in `script.js`
- **Pricing**: Update service prices in the Services section of `index.html`
- **Statistics**: Modify the stats in the Hero section

### Form Submission

The contact form currently logs to the console. To actually submit forms, you'll need to:

1. Set up a backend service (e.g., Formspree, Netlify Forms, or your own server)
2. Update the form action in `index.html` and modify the form submission handler in `script.js`

## Browser Support

Works in all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
