/* ============================================================
   CollegeJaano – script.js
   Bold · Aggressive · Futuristic · Antigravity Theme
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ───── DOM REFERENCES ─────
  const navbar        = document.getElementById('navbar');
  const hamburger     = document.getElementById('hamburger');
  const navLinks      = document.getElementById('navLinks');
  const themeToggle   = document.getElementById('themeToggle');
  const toggleIcon    = document.getElementById('toggleIcon');
  const antigravBtn   = document.getElementById('antigravityBtn');
  const antigravToast = document.getElementById('antigravityToast');
  const heroParticles = document.getElementById('heroParticles');
  const reviewsGrid   = document.getElementById('reviewsGrid');
  const topGrid       = document.getElementById('topGrid');
  const reviewForm    = document.getElementById('reviewForm');
  const starRating    = document.getElementById('starRating');

  // ───── SAMPLE DATA ─────
  const reviewsData = [
    {
      college: 'IIT Delhi',
      location: 'New Delhi',
      rating: 5,
      review: 'World-class faculty, groundbreaking research, and an intense academic culture that pushes you to your limits. Placements are unmatched.',
      author: 'Arjun Mehra'
    },
    {
      college: 'Delhi University',
      location: 'New Delhi',
      rating: 4,
      review: 'Incredible social experience with strong academics. North Campus vibes are legendary. Great for holistic development beyond just books.',
      author: 'Priya Sharma'
    },
    {
      college: 'Lovely Professional University',
      location: 'Phagwara, Punjab',
      rating: 4,
      review: 'Massive campus, diverse community, and lots of opportunities. The fest culture and industry exposure are truly top-tier experiences.',
      author: 'Rohit Kapoor'
    },
    {
      college: 'IIT Bombay',
      location: 'Mumbai',
      rating: 5,
      review: 'The pinnacle of engineering education in India. Powai campus is inspiring, competition is fierce, and the alumni network is legendary.',
      author: 'Sneha Patil'
    },
    {
      college: 'BITS Pilani',
      location: 'Pilani, Rajasthan',
      rating: 5,
      review: 'Flexible academics, entrepreneurial spirit, and a culture that breeds innovators. Practice School program is a game-changer for careers.',
      author: 'Karan Joshi'
    },
    {
      college: 'Christ University',
      location: 'Bangalore',
      rating: 4,
      review: 'Strict but effective. Excellent faculty for humanities and management. Bangalore location is a huge bonus for internships and networking.',
      author: 'Meera Nair'
    }
  ];

  const topCollegesData = [
    { rank: '#1', name: 'Indian Institute of Technology Delhi',  location: 'New Delhi',        rating: 5, desc: 'Asia\'s premier tech institution — ruthless academics, elite placements.' },
    { rank: '#2', name: 'Delhi University',                      location: 'New Delhi',        rating: 4, desc: 'Historic excellence in arts, science, and commerce — unmatched campus life.' },
    { rank: '#3', name: 'Lovely Professional University',        location: 'Phagwara, Punjab', rating: 4, desc: 'India\'s largest private university — innovation meets opportunity at scale.' }
  ];

  // ───── RENDER REVIEW CARDS ─────
  function renderStars(count) {
    return '★'.repeat(count) + '☆'.repeat(5 - count);
  }

  function renderReviewCards() {
    reviewsGrid.innerHTML = reviewsData.map((r, i) => `
      <div class="review-card animate-on-scroll" data-delay="${(i % 3) + 1}">
        <div class="card-header">
          <div>
            <div class="card-college">${r.college}</div>
            <div class="card-location">📍 ${r.location}</div>
          </div>
          <div class="card-stars">${renderStars(r.rating)}</div>
        </div>
        <p class="card-review">"${r.review}"</p>
        <div class="card-footer">
          <span class="card-author">— ${r.author}</span>
          <button class="btn-details">View Details</button>
        </div>
      </div>
    `).join('');
  }

  // ───── RENDER TOP COLLEGES ─────
  function renderTopColleges() {
    topGrid.innerHTML = topCollegesData.map((c, i) => `
      <div class="top-card animate-on-scroll" data-delay="${i + 1}">
        <div class="top-rank">${c.rank}</div>
        <div class="top-info">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <div class="top-stars">${renderStars(c.rating)}</div>
        </div>
      </div>
    `).join('');
  }

  renderReviewCards();
  renderTopColleges();

  // ───── HERO PARTICLES ─────
  function createParticles() {
    const colors = ['#4f46e5', '#a855f7', '#06b6d4', '#7c3aed'];
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 6 + 3;
      p.style.width  = size + 'px';
      p.style.height = size + 'px';
      p.style.left   = Math.random() * 100 + '%';
      p.style.bottom = -(Math.random() * 20) + '%';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = (Math.random() * 12 + 8) + 's';
      p.style.animationDelay    = (Math.random() * 8) + 's';
      heroParticles.appendChild(p);
    }
  }
  createParticles();

  // ───── NAVBAR SCROLL EFFECT ─────
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ───── HAMBURGER MENU ─────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ───── DARK / LIGHT THEME TOGGLE ─────
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    toggleIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('cj-theme', theme);
  }

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Restore saved theme
  const savedTheme = localStorage.getItem('cj-theme');
  if (savedTheme) applyTheme(savedTheme);

  // ───── ANTIGRAVITY MODE ─────
  let antigravityActive = false;

  function showToast(message) {
    const statusEl = document.getElementById('antigravityStatus');
    if (statusEl) statusEl.textContent = message;
    if (antigravToast) {
      antigravToast.classList.add('show');
      setTimeout(() => antigravToast.classList.remove('show'), 2500);
    }
  }

  if (antigravBtn) {
    antigravBtn.addEventListener('click', () => {
      antigravityActive = !antigravityActive;
      document.body.classList.toggle('antigravity-active', antigravityActive);
      antigravBtn.classList.toggle('active', antigravityActive);

      if (antigravityActive) {
        antigravBtn.innerHTML = '<span>🛑</span> Deactivate Antigravity';
        showToast('Activated');
      } else {
        antigravBtn.innerHTML = '<span>🚀</span> Activate Antigravity';
        showToast('Deactivated');
      }
    });
  }

  // ───── SCROLL-TRIGGERED ANIMATIONS ─────
  const scrollElements = document.querySelectorAll('.animate-on-scroll');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe static + dynamically rendered elements
  function observeAll() {
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      scrollObserver.observe(el);
    });
  }
  observeAll();

  // ───── COUNTER ANIMATION ─────
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target  = +counter.getAttribute('data-target');
      const duration = 2000; // ms
      const stepTime = 16;
      const steps    = duration / stepTime;
      let current    = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current).toLocaleString();
        }
      }, stepTime);
    });
  }

  // Trigger counters when hero stats become visible
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  // ───── STAR RATING INTERACTIVE ─────
  let selectedRating = 0;

  starRating.querySelectorAll('.star').forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = +star.getAttribute('data-value');
      starRating.querySelectorAll('.star').forEach(s => {
        s.classList.toggle('active', +s.getAttribute('data-value') <= selectedRating);
      });
    });

    star.addEventListener('mouseenter', () => {
      const val = +star.getAttribute('data-value');
      starRating.querySelectorAll('.star').forEach(s => {
        s.classList.toggle('active', +s.getAttribute('data-value') <= val);
      });
    });

    star.addEventListener('mouseleave', () => {
      starRating.querySelectorAll('.star').forEach(s => {
        s.classList.toggle('active', +s.getAttribute('data-value') <= selectedRating);
      });
    });
  });

  // ───── FORM VALIDATION & SUBMISSION ─────
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const nameInput    = document.getElementById('reviewName');
    const collegeInput = document.getElementById('reviewCollege');
    const reviewInput  = document.getElementById('reviewText');
    const nameError    = document.getElementById('nameError');
    const collegeError = document.getElementById('collegeError');
    const ratingError  = document.getElementById('ratingError');
    const reviewError  = document.getElementById('reviewTextError');

    // Reset errors
    nameError.textContent    = '';
    collegeError.textContent = '';
    ratingError.textContent  = '';
    reviewError.textContent  = '';

    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      valid = false;
    }
    if (!collegeInput.value.trim()) {
      collegeError.textContent = 'Please enter your college name.';
      valid = false;
    }
    if (selectedRating === 0) {
      ratingError.textContent = 'Please select a rating.';
      valid = false;
    }
    if (!reviewInput.value.trim()) {
      reviewError.textContent = 'Please write your review.';
      valid = false;
    } else if (reviewInput.value.trim().length < 20) {
      reviewError.textContent = 'Review must be at least 20 characters.';
      valid = false;
    }

    if (valid) {
      // Add review to the grid dynamically
      const newReview = {
        college: collegeInput.value.trim(),
        location: 'India',
        rating: selectedRating,
        review: reviewInput.value.trim(),
        author: nameInput.value.trim()
      };

      reviewsData.unshift(newReview);
      renderReviewCards();
      observeAll();

      // Show success
      document.getElementById('formSuccess').classList.add('show');
      setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
      }, 4000);

      // Reset form
      reviewForm.reset();
      selectedRating = 0;
      starRating.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    }
  });

  // ───── SEARCH FUNCTIONALITY ─────
  const searchInput = document.getElementById('searchInput');
  const searchBtn   = document.getElementById('searchBtn');

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const cards = reviewsGrid.querySelectorAll('.review-card');

    cards.forEach(card => {
      const college = card.querySelector('.card-college').textContent.toLowerCase();
      const review  = card.querySelector('.card-review').textContent.toLowerCase();
      const match   = !query || college.includes(query) || review.includes(query);
      card.style.display = match ? '' : 'none';
    });
  }

  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('input', performSearch);

  // ───── SMOOTH SCROLL FOR ANCHOR LINKS ─────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ───── CHATBOT WIDGET TOGGLE ─────
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotWindow = document.getElementById('chatbotWindow');
  const chatbotClose  = document.getElementById('chatbotClose');
  const chatbotIcon   = document.getElementById('chatbotToggleIcon');
  let chatbotOpen = true;

  // Start open by default
  chatbotWindow.classList.add('open');
  chatbotIcon.textContent = '✕';
  chatbotToggle.style.animation = 'none';

  function toggleChatbot() {
    chatbotOpen = !chatbotOpen;
    chatbotWindow.classList.toggle('open', chatbotOpen);
    chatbotIcon.textContent = chatbotOpen ? '✕' : '💬';
    // Stop pulse animation when open
    chatbotToggle.style.animation = chatbotOpen ? 'none' : '';
  }

  chatbotToggle.addEventListener('click', toggleChatbot);
  chatbotClose.addEventListener('click', toggleChatbot);
});
