// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const nav = document.querySelector('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelectorAll('nav ul li a');
const form = document.getElementById('contactForm');
const counters = document.querySelectorAll('.stat-number');
const skillLevels = document.querySelectorAll('.skill-level span');
const projectCards = document.querySelectorAll('.project-card');
const certificationCards = document.querySelectorAll('.certification-card');

// Theme Toggle
function toggleTheme() {
  if (body.getAttribute('data-theme') === 'dark') {
    body.removeAttribute('data-theme');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
  } else {
    body.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
  }
}

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.setAttribute('data-theme', 'dark');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Mobile Navigation
function toggleNav() {
  document.querySelector('nav ul').classList.toggle('active');
  navToggle.classList.toggle('active');
}

// Close mobile nav when clicking on a link
function closeNav() {
  document.querySelector('nav ul').classList.remove('active');
  navToggle.classList.remove('active');
}

// Scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const offsetTop = section.offsetTop - 80;
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

// Nav background on scroll
function handleScroll() {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  
  // Animate elements on scroll
  animateOnScroll();
}

// Counter animation
function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-count');
    const count = +counter.innerText;
    const increment = target / 100;
    
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(() => animateCounters(), 20);
    } else {
      counter.innerText = target;
    }
  });
}

// Animate elements on scroll
function animateOnScroll() {
  // Animate skill bars
  skillLevels.forEach(skill => {
    const skillPosition = skill.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (skillPosition < screenPosition) {
      skill.style.width = skill.style.width;
    }
  });
  
  // Animate project cards
  projectCards.forEach(card => {
    const cardPosition = card.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;
    
    if (cardPosition < screenPosition) {
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
    }
  });
  
  // Animate certification cards
  certificationCards.forEach(card => {
    const cardPosition = card.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;
    
    if (cardPosition < screenPosition) {
      card.style.opacity = 1;
      card.style.transform = 'translateY(0)';
    }
  });
  
  // Check if counters are in view
  const countersSection = document.querySelector('.experience-stats');
  if (countersSection) {
    const counterPosition = countersSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (counterPosition < screenPosition) {
      animateCounters();
    }
  }
}

// Form validation
function validateForm(e) {
  e.preventDefault();
  let isValid = true;
  
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  
  // Reset validation messages
  document.querySelectorAll('.form-validation').forEach(el => {
    el.textContent = '';
  });
  
  // Validate name
  if (name.value.trim() === '') {
    document.querySelector('#name + .form-validation').textContent = 'Name is required';
    isValid = false;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    document.querySelector('#email + .form-validation').textContent = 'Please enter a valid email';
    isValid = false;
  }
  
  // Validate subject
  if (subject.value.trim() === '') {
    document.querySelector('#subject + .form-validation').textContent = 'Subject is required';
    isValid = false;
  }
  
  // Validate message
  if (message.value.trim() === '') {
    document.querySelector('#message + .form-validation').textContent = 'Message is required';
    isValid = false;
  }
  
  if (isValid) {
    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.querySelector('span').textContent;
    
    submitBtn.querySelector('span').textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your message! I will get back to you soon.');
      form.reset();
      submitBtn.querySelector('span').textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  }
}

// Initialize animations
function initAnimations() {
  // Set initial state for project cards
  projectCards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  
  // Set initial state for certification cards
  certificationCards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  
  // Initial check for elements in view
  animateOnScroll();
}

// Particle background
function createParticleBackground() {
  const bgAnimation = document.getElementById('bgAnimation');
  const numberOfElements = 20;
  
  for (let i = 0; i < numberOfElements; i++) {
    const element = document.createElement('div');
    element.classList.add('floating-element');
    
    // Random properties
    const size = Math.random() * 20 + 10;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const delay = Math.random() * 5;
    const duration = Math.random() * 10 + 10;
    
    // Set styles
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.left = `${posX}%`;
    element.style.top = `${posY}%`;
    element.style.animationDelay = `${delay}s`;
    element.style.animationDuration = `${duration}s`;
    
    // Add random icon
    const icons = ['fa-code', 'fa-bolt', 'fa-cube', 'fa-database', 'fa-microchip'];
    const randomIcon = icons[Math.floor(Math.random() * icons.length)];
    element.innerHTML = `<i class="fas ${randomIcon}"></i>`;
    
    bgAnimation.appendChild(element);
  }
  // Add these variables at the top with other DOM element selections
const timelineItems = document.querySelectorAll('.timeline-item');
const courseCategories = document.querySelectorAll('.course-category');

// Add this function to handle education section animations
function animateEducationSection() {
    timelineItems.forEach(item => {
        const itemPosition = item.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (itemPosition < screenPosition) {
            item.style.opacity = 1;
            item.style.transform = 'translateX(0)';
        }
    });
    
    courseCategories.forEach(category => {
        const categoryPosition = category.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (categoryPosition < screenPosition) {
            category.style.opacity = 1;
            category.style.transform = 'translateY(0)';
        }
    });
}

// Update the animateOnScroll function to include education animations
function animateOnScroll() {
    // Existing animations...
    animateEducationSection();
}

// Update initAnimations function
function initAnimations() {
    // Existing animations...
    
    // Set initial state for timeline items
    timelineItems.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = 'translateX(-50px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Set initial state for course categories
    courseCategories.forEach(category => {
        category.style.opacity = 0;
        category.style.transform = 'translateY(30px)';
        category.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Initial check for elements in view
    animateOnScroll();
}
}

// Event Listeners
themeToggle.addEventListener('click', toggleTheme);
navToggle.addEventListener('click', toggleNav);
navLinks.forEach(link => {
  link.addEventListener('click', closeNav);
});
window.addEventListener('scroll', handleScroll);
form.addEventListener('submit', validateForm);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  createParticleBackground();
});