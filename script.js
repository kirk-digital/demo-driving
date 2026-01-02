// Testimonials data
const testimonials = [
  {
    name: 'Sarah Johnson',
    age: 18,
    location: 'Manchester',
    text: 'I was so nervous about learning to drive, but my instructor was incredibly patient and supportive. Passed on my first attempt!',
    rating: 5
  },
  {
    name: 'James Williams',
    age: 25,
    location: 'Liverpool',
    text: 'The intensive course was perfect for me. I went from zero experience to passing my test in just one week. Highly recommended!',
    rating: 5
  },
  {
    name: 'Emily Davis',
    age: 20,
    location: 'Leeds',
    text: 'Professional, friendly, and really knows how to teach. The lessons were structured perfectly and I felt confident throughout.',
    rating: 5
  },
  {
    name: 'Michael Brown',
    age: 32,
    location: 'Sheffield',
    text: 'After failing my test twice with another instructor, I switched to Premier. They identified my weak areas and helped me improve quickly.',
    rating: 5
  }
];

// DOM Elements
const header = document.getElementById('header');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const testimonialCard = document.getElementById('testimonialCard');
const testimonialStars = document.getElementById('testimonialStars');
const testimonialText = document.getElementById('testimonialText');
const authorName = document.getElementById('authorName');
const authorDetails = document.getElementById('authorDetails');
const testimonialIndicators = document.getElementById('testimonialIndicators');
const currentYear = document.getElementById('currentYear');

// Current testimonial index
let currentTestimonialIndex = 0;
let testimonialInterval;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initNavigation();
  initTestimonials();
  initContactForm();
  initCurrentYear();
});

// Header scroll effect
function initHeader() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile menu toggle
function initMobileMenu() {
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

// Smooth scroll navigation
function initNavigation() {
  const allLinks = document.querySelectorAll('a[href^="#"]');
  
  allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href !== '#' && href !== '#!') {
        e.preventDefault();
        scrollToSection(href.substring(1));
      }
    });
  });
}

// Scroll to section function (global for onclick handlers)
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });

    // Close mobile menu if open
    if (navLinks && navLinks.classList.contains('active')) {
      mobileMenuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  }
}

// Scroll to top function (global for onclick handlers)
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Testimonials carousel
function initTestimonials() {
  if (!testimonialCard || !testimonialStars || !testimonialText || !authorName || !authorDetails) {
    return;
  }

  // Create indicators
  testimonials.forEach((_, index) => {
    const indicator = document.createElement('button');
    indicator.className = 'indicator';
    if (index === 0) indicator.classList.add('active');
    indicator.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
    indicator.addEventListener('click', () => goToTestimonial(index));
    testimonialIndicators.appendChild(indicator);
  });

  // Display initial testimonial
  displayTestimonial(0);

  // Auto-rotate testimonials
  testimonialInterval = setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    displayTestimonial(currentTestimonialIndex);
  }, 5000);
}

function displayTestimonial(index) {
  const testimonial = testimonials[index];
  
  // Update stars
  testimonialStars.innerHTML = '★'.repeat(testimonial.rating);
  
  // Update text
  testimonialText.textContent = `"${testimonial.text}"`;
  
  // Update author
  authorName.textContent = testimonial.name;
  authorDetails.textContent = `${testimonial.age}, ${testimonial.location}`;
  
  // Update indicators
  const indicators = testimonialIndicators.querySelectorAll('.indicator');
  indicators.forEach((indicator, i) => {
    if (i === index) {
      indicator.classList.add('active');
    } else {
      indicator.classList.remove('active');
    }
  });
  
  currentTestimonialIndex = index;
  
  // Reset interval
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    displayTestimonial(currentTestimonialIndex);
  }, 5000);
}

function goToTestimonial(index) {
  displayTestimonial(index);
}

// Contact form handling
function initContactForm() {
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
      };
      
      // Here you would typically send the data to a backend
      console.log('Form submitted:', data);
      
      // Show success message
      if (formSuccess) {
        formSuccess.style.display = 'block';
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }
    });
  }
}

// Set current year in footer
function initCurrentYear() {
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
}

