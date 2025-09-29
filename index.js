window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Product slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.product-slide');
const indicators = document.querySelectorAll('.indicator');

function changeSlide(index) {
  if (slides.length > 0 && indicators.length > 0) {
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
  }
}

// Auto-advance slides
setInterval(() => {
  if (slides.length > 0) {
    const nextSlide = (currentSlide + 1) % slides.length;
    changeSlide(nextSlide);
  }
}, 4000);

// Navigation functions
function navigateToStory() {
  window.location.href = 'story.html';
}

function goToStorySection() {
  window.location.href = 'story.html';
}

function navigateToProducts() {
  const productsSection = document.getElementById('products');
  if (productsSection) {
    productsSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

function navigateToRecipes() {
  window.location.href = 'receipe.html';
}

function navigateToHome() {
  const homeSection = document.getElementById('home');
  if (homeSection) {
    homeSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  } else {
    window.location.href = 'index.html';
  }
}

// Search functionality
function performSearch() {
  const searchTerm = document.getElementById('searchInput').value;
  if (searchTerm.trim()) {
    
    window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}`;
  } else {
    alert('Please enter a search term');
  }
}

// Enter key search
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }
});

// Product details
function showProductDetails(productType) {
  const productInfo = {
    jam: {
      name: 'Premium Jams',
      description: 'Our premium jams are made with the finest fruits, carefully selected and processed to retain maximum flavor and nutrition. Available in multiple flavors including Strawberry, Mixed Fruit, Orange, and Mango.',
      varieties: ['Strawberry Jam', 'Mixed Fruit Jam', 'Orange Marmalade', 'Mango Jam'],
      price: '₹89 - ₹149',
      page: 'products/jams.html'
    },
    ketchup: {
      name: 'Fresh Ketchup',
      description: 'Made from fresh, ripe tomatoes with the perfect blend of spices. Our ketchup is free from artificial colors and preservatives, giving you that authentic homemade taste.',
      varieties: ['Classic Tomato', 'Sweet & Tangy', 'Hot & Spicy'],
      price: '₹45 - ₹89',
      page: 'products/ketchup.html'
    },
    sauce: {
      name: 'Spicy Sauces',
      description: 'Bold and flavorful sauces that add the perfect kick to your meals. Made with premium ingredients and traditional recipes passed down through generations.',
      varieties: ['Red Chili Sauce', 'Green Chili Sauce', 'Schezwan Sauce', 'Pizza Sauce'],
      price: '₹55 - ₹99',
      page: 'products/sauces.html'
    },
    spread: {
      name: 'Fruit Spreads',
      description: 'Creamy and delicious fruit spreads perfect for breakfast toast, pancakes, or as a dessert topping. Made with real fruits and natural ingredients.',
      varieties: ['Chocolate Spread', 'Peanut Butter', 'Honey Spread', 'Mixed Fruit Spread'],
      price: '₹79 - ₹129',
      page: 'products/spreads.html'
    }
  };

  const product = productInfo[productType];
  if (product) {
    const userChoice = confirm(`${product.name}\n\n${product.description}\n\nAvailable Varieties:\n${product.varieties.join('\n')}\n\nPrice Range: ${product.price}\n\nWould you like to view more details?`);
    
    if (userChoice) {
      window.location.href = product.page;
    }
  }
}

// Shop Now functionality
function shopNow() {
  window.location.href = 'shop.html';
}

// Mobile menu toggle
function toggleMobileMenu() {
  const nav = document.getElementById('nav');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (nav) {
    if (nav.style.display === 'flex') {
      nav.style.display = 'none';
      mobileMenu.classList.remove('active');
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '100%';
      nav.style.left = '0';
      nav.style.width = '100%';
      nav.style.background = 'white';
      nav.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
      nav.style.padding = '1rem';
      mobileMenu.classList.add('active');
    }
  }
}

// Social media links
function openSocial(platform) {
  const socialLinks = {
    facebook: 'https://facebook.com/kissan',
    instagram: 'https://instagram.com/kissan',
    twitter: 'https://twitter.com/kissan',
    youtube: 'https://youtube.com/kissan'
  };
  
  if (socialLinks[platform]) {
    window.open(socialLinks[platform], '_blank', 'noopener,noreferrer');
  }
}

// Footer functions
function showContact() {
  const userChoice = confirm('Contact Us\n\n📞 Customer Care: 1800-123-4567\n📧 Email: care@kissan.com\n🏢 Address: Kissan House, Mumbai, India\n\n⏰ Available 24/7 for your queries!\n\nWould you like to visit our contact page?');
  
  if (userChoice) {
    window.location.href = 'contact.html';
  }
}

function showFAQ() {
  const userChoice = confirm('Frequently Asked Questions\n\n❓ Are Kissan products natural?\n✅ Yes, all our products are made with natural ingredients.\n\n❓ Do you deliver pan-India?\n✅ Yes, we deliver across India within 2-5 business days.\n\n❓ What is your return policy?\n✅ 100% satisfaction guarantee with easy returns within 30 days.\n\nWould you like to see more FAQs?');
  
  if (userChoice) {
    window.location.href = 'faq.html';
  }
}

function showSupport() {
  const userChoice = confirm('Customer Support\n\n🎧 24/7 Live Chat Support\n📞 Toll-free: 1800-123-4567\n📧 Email: support@kissan.com\n💬 WhatsApp: +91-98765-43210\n\nWe\'re here to help you!\n\nWould you like to visit our support page?');
  
  if (userChoice) {
    window.location.href = 'support.html';
  }
}

function showFeedback() {
  const feedback = prompt('We\'d love to hear from you!\n\nPlease share your feedback about our products and services:');
  if (feedback && feedback.trim()) {
    
    alert('Thank you for your valuable feedback! 🙏\n\nYour opinion helps us improve our products and services. We\'ll get back to you soon!');
    
    
    setTimeout(() => {
      window.location.href = 'feedback-success.html';
    }, 2000);
  }
}

function subscribeNewsletter() {
  const emailInput = document.getElementById('newsletterEmail');
  if (emailInput) {
    const email = emailInput.value;
    if (email && email.includes('@') && email.includes('.')) {
      // In a real application, this would send email to server
      alert(`Thank you for subscribing! 🎉\n\nWe've added ${email} to our newsletter.\n\nYou'll receive updates about new products, recipes, and special offers!`);
      emailInput.value = '';
      
      // Optionally redirect to subscription success page
      setTimeout(() => {
        window.location.href = 'newsletter-success.html';
      }, 2000);
    } else {
      alert('Please enter a valid email address to subscribe to our newsletter.');
    }
  }
}


document.addEventListener('DOMContentLoaded', function() {
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Handle navigation menu clicks
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Handle different navigation cases
      if (href === '#home') {
        e.preventDefault();
        navigateToHome();
      } else if (href === '#products') {
        e.preventDefault();
        navigateToProducts();
      } else if (href === '#recipes') {
        e.preventDefault();
        navigateToRecipes();
      } else if (href === '#story') {
        e.preventDefault();
        navigateToStory();
      }
    });
  });

  // Handle CTA buttons - specifically target "Our Story" button
  const ctaButtons = document.querySelectorAll('.btn');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      const buttonText = this.textContent.trim();
      
      if (href === '#products') {
        e.preventDefault();
        navigateToProducts();
      } else if (href === '#story' || buttonText === 'Our Story') {
        e.preventDefault();
        navigateToStory();
      }
    });
  });

  // Handle footer "Our Story" link
  const footerLinks = document.querySelectorAll('.footer-section a');
  footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      const linkText = this.textContent.trim();
      
      if (href === '#story' || linkText === 'Our Story') {
        e.preventDefault();
        navigateToStory();
      }
    });
  });
});

// Add loading animation
window.addEventListener('load', function() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in-out';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Add scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Observe elements for scroll animations
  document.querySelectorAll('.feature-card, .product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
  // Handle browser navigation if needed
  console.log('Navigation state changed');
});

// Utility function to check if page exists before navigation
function navigateToPage(url) {
  // In a real application, you might want to check if the page exists
  // For now, we'll just navigate
  window.location.href = url;
}

// Error handling for missing elements
function safeElementOperation(elementId, operation) {
  const element = document.getElementById(elementId);
  if (element && typeof operation === 'function') {
    operation(element);
  }
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on the home page and initialize accordingly
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  if (currentPage === 'index.html' || currentPage === '') {
    // Home page specific initialization
    console.log('Home page loaded');
  }
  
  // Add any page-specific initialization here
});