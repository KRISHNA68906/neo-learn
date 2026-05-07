(function() {
  // ----- Feature card interactions -----
  const featureCards = document.querySelectorAll('.feature-card');
  const featureMessages = {
    'ai-tutor': '🤖 AI Tutor: "Hi! I can explain any concept, solve doubts, and give personalized feedback. Ask me anything!"',
    'roadmap': '🗺️ Personalized roadmap: Generating your custom AI-driven learning path based on your performance and goals.',
    'quizzes': '📝 Smart quizzes: Adaptive quiz engine started! Test your knowledge with AI-powered challenges.',
    'lessons': '📖 Interactive lessons: Launching interactive IDE & simulations. Try a live coding exercise.',
    'analytics': '📊 Student analytics: Visualizing your learning patterns — see progress predictions and weak spots.',
    'video': '🎬 Video Content: Access AI-synced video library with smart captions and note-taking tools.'
  };
  
  featureCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      const feature = card.getAttribute('data-feature');
      if (feature && featureMessages[feature]) {
        alert(`✨ NeoLearn Demo ✨\n${featureMessages[feature]}`);
      } else {
        alert("Explore NeoLearn's intelligent features!");
      }
    });
  });
  
  // ----- Video card interactions (explainer, animated onboarding, promo reel) -----
  const videoCards = document.querySelectorAll('.video-card');
  const videoAlerts = {
    'explainer': '🎥 Product Explainer: Discover how NeoLearn uses AI to tailor every lesson to you. (full demo available soon)',
    'onboarding': '🌟 Animated Onboarding: Welcome to NeoLearn! Platform tour + AI matching wizard will show up in the full version.',
    'promo': '🎬 Educational Promo Reel: See real results — 86% faster concept mastery with NeoLearn AI.'
  };
  
  videoCards.forEach(video => {
    video.addEventListener('click', (e) => {
      const videoType = video.getAttribute('data-video');
      if (videoType && videoAlerts[videoType]) {
        alert(videoAlerts[videoType]);
      } else {
        alert("🎬 Video preview will be available soon! Stay tuned for immersive content.");
      }
    });
  });
  
  // ----- Dashboard UI chart initialization (Chart.js) -----
  const canvasEl = document.getElementById('dashboardChart');
  if (canvasEl && typeof Chart !== 'undefined') {
    const ctx = canvasEl.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
          label: 'Study minutes (AI avg)',
          data: [45, 72, 58, 90, 68, 112],
          backgroundColor: 'rgba(59, 130, 246, 0.7)',
          borderRadius: 8,
          barPercentage: 0.6,
        }, {
          label: 'Quiz score %',
          data: [68, 74, 82, 78, 85, 91],
          backgroundColor: 'rgba(139, 92, 246, 0.7)',
          borderRadius: 8,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { labels: { color: '#e2e8f0', font: { size: 10 } }, position: 'top' },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          y: { grid: { color: 'rgba(255,255,255,0.08)' }, ticks: { color: '#cbd5e1' } },
          x: { ticks: { color: '#cbd5e1' } }
        }
      }
    });
  } else {
    console.log("Chart.js not loaded or canvas missing");
  }
  
  // ----- Hero button CTA interaction -----
  const heroBtn = document.getElementById('heroCtaBtn');
  if (heroBtn) {
    heroBtn.addEventListener('click', () => {
      alert("🚀 Welcome to NeoLearn! Start your AI-powered journey — signup beta opens soon. Stay tuned!");
    });
  }
  
  // ----- Showcase items click interactions (optional) -----
  const showcaseCards = document.querySelectorAll('.showcase-item');
  showcaseCards.forEach((item) => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('canvas')) return;
      const titleElem = item.querySelector('h3')?.innerText || '';
      if (titleElem.includes('Dashboard UI')) {
        alert("📊 Dashboard UI: Real-time analytics, study streaks, and predictive insights for students and educators.");
      } else if (titleElem.includes('UX Research')) {
        alert("🔍 UX Research: Continuous discovery with student co-design sessions & A/B tested learning flows.");
      } else if (titleElem.includes('Motion Editing')) {
        alert("🎞️ Motion Editing: High-impact micro-interactions & transitions that boost retention by 32%.");
      } else if (titleElem.includes('Product Storytelling')) {
        alert("📖 Product Storytelling: From learner pain points to delightful solutions — narrative-driven product evolution.");
      } else {
        alert("Explore NeoLearn's showcase: blending AI with design excellence.");
      }
    });
  });
  
  // ----- Scroll highlight for navigation (active section) -----
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.opacity = '0.7';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.opacity = '1';
        link.style.color = '#60a5fa';
      } else if (link.getAttribute('href') !== '#') {
        link.style.color = '#ccd6f6';
      }
    });
  });
  
  console.log("NeoLearn platform ready — AI tutor, roadmap, smart analytics active (separate files mode)");
})();