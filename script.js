/* ============================================================
   PERSONAL CONFIGURATION — EDIT ONLY THIS SECTION
   ============================================================ */
const PERSONAL_CONFIG = {
  // A. Personal Information
  fullName: "Abduljebar Usman",
  professionalTitle: "Frontend Developer",
  shortIntroduction: "I build beautiful, responsive, and interactive digital experiences.",
  aboutMe: "I am a passionate developer who enjoys transforming creative ideas into modern digital experiences.",
  location: "Ethiopia",
  email: "alex@example.com",
  phone: "+251 900 000 000",
  profileImage: "images/profile.jpg",
  resumeCV: "#",

  // B. Professional Identity
  mainProfession: "Frontend Developer",
  secondaryProfession: "UI/UX Enthusiast",
  experience: "Beginner / Student",
  mainSkills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  personalMotto: "Turning ideas into beautiful digital experiences.",

  // C. Website Appearance (defaults are used if not changed; colors applied via CSS variables)
  // Colors are managed through CSS variables; you can override them here if needed.
  // But for simplicity, we rely on style.css defaults. To change, edit :root in style.css.

  // D. Night Mode
  enableNightMode: true,

  // E. Animation Preferences (used by JS logic; CSS handles most)
  enableAnimatedBackground: true,
  enableFloatingElements: true,
  enableSmoothScrolling: true,
  enableSectionReveal: true,

  // F. Social Media
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    telegram: "https://t.me/",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/"
  },

  // G. Portfolio Content
  projects: [
    {
      name: "Personal Portfolio Website",
      description: "A responsive personal portfolio built with HTML, CSS, and JavaScript.",
      image: "images/project1.jpg",
      liveLink: "#",
      githubLink: "#",
      tags: ["HTML", "CSS", "JavaScript"]
    },
    {
      name: "Responsive Landing Page",
      description: "A modern responsive landing page with interactive UI.",
      image: "images/project2.jpg",
      liveLink: "#",
      githubLink: "#",
      tags: ["HTML", "CSS", "Flexbox"]
    },
    {
      name: "JavaScript Interactive App",
      description: "A small interactive application developed using Vanilla JavaScript.",
      image: "images/project3.jpg",
      liveLink: "#",
      githubLink: "#",
      tags: ["JavaScript", "DOM", "Events"]
    }
  ],

  // Skills data (illustrative levels — customize as needed)
  skills: [
    { name: "HTML5", percent: 90 },
    { name: "CSS3", percent: 85 },
    { name: "JavaScript", percent: 75 },
    { name: "Responsive Design", percent: 85 },
    { name: "UI/UX Design", percent: 70 },
    { name: "Git & GitHub", percent: 65 }
  ],

  // Services
  services: [
    { icon: "fa-code", title: "Frontend Development", description: "Building modern, performant web interfaces with clean code." },
    { icon: "fa-mobile-alt", title: "Responsive Website Design", description: "Creating layouts that look great on every device." },
    { icon: "fa-paint-brush", title: "UI/UX Design", description: "Designing intuitive and engaging user experiences." },
    { icon: "fa-tools", title: "Website Maintenance", description: "Keeping your website updated, secure, and fast." }
  ],

  // Education/Experience timeline
  timeline: [
    { title: "Self-Taught Web Development", date: "2023 — Present", description: "Learning HTML, CSS, JavaScript, and modern frameworks through online courses and projects." },
    { title: "Responsive Web Design Certification", date: "2024", description: "Completed freeCodeCamp's Responsive Web Design certification." },
    { title: "Personal Projects", date: "2024 — Present", description: "Building portfolio projects to apply skills in real-world scenarios." }
  ],

  // H. Footer
  footerText: "Designed and developed with passion by Abduljebar Usman.",
  copyrightYear: new Date().getFullYear()
};

/* ============================================================
   END OF PERSONAL CONFIGURATION
   ============================================================ */

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", () => {
  // Apply personal config to DOM
  applyPersonalConfig();

  // Setup navigation
  setupNavigation();

  // Setup theme toggle
  setupThemeToggle();

  // Typing animation
  initTypingAnimation();

  // Populate skills, services, projects, timeline
  populateSkills();
  populateServices();
  populateProjects();
  populateTimeline();

  // Populate socials
  populateSocials();

  // Scroll reveal
  setupScrollReveal();

  // Active nav link on scroll
  setupActiveNavLink();

  // Contact form validation
  setupContactForm();

  // Back to top
  setupBackToTop();

  // Night sky animations
  if (PERSONAL_CONFIG.enableNightMode) {
    setupNightSky();
  }

  // Smooth scrolling for anchor links
  if (PERSONAL_CONFIG.enableSmoothScrolling) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          // Close mobile menu
          document.getElementById('nav-menu').classList.remove('open');
        }
      });
    });
  }
});

// ========== APPLY PERSONAL CONFIG ==========
function applyPersonalConfig() {
  const c = PERSONAL_CONFIG;

  // Text content
  document.getElementById('hero-name').textContent = c.fullName;
  document.getElementById('hero-intro').textContent = c.shortIntroduction;
  document.getElementById('nav-logo').textContent = c.fullName.split(' ')[0];
  document.getElementById('footer-logo').textContent = c.fullName.split(' ')[0];
  document.getElementById('footer-text').textContent = c.footerText;
  document.getElementById('copyright-text').textContent = `© ${c.copyrightYear} ${c.fullName}. All rights reserved.`;
  document.getElementById('about-text').textContent = c.aboutMe;
  document.getElementById('contact-email').textContent = c.email;
  document.getElementById('contact-phone').textContent = c.phone;
  document.getElementById('contact-location').textContent = c.location;
  document.getElementById('download-cv').href = c.resumeCV;

  // About background, education, interests, goals
  document.getElementById('about-background').textContent = `Based in ${c.location}, I focus on building accessible and performant web applications with a strong emphasis on clean code and user experience.`;
  document.getElementById('education-text').textContent = c.experience;
  document.getElementById('interests-text').textContent = `${c.mainProfession}, ${c.secondaryProfession}`;
  document.getElementById('goals-text').textContent = c.personalMotto;

  // Profile image placeholder text
  const initials = c.fullName.split(' ').map(n => n[0]).join('').toUpperCase();
  document.getElementById('profile-placeholder').textContent = initials;
  document.getElementById('about-placeholder').textContent = initials;

  // Update page title
  document.title = `${c.fullName} | ${c.professionalTitle}`;
}

// ========== NAVIGATION ==========
function setupNavigation() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  // Close menu when clicking a link (mobile)
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    });
  });
}

// ========== THEME TOGGLE ==========
function setupThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const nightSky = document.getElementById('night-sky');

  if (!PERSONAL_CONFIG.enableNightMode) {
    toggle.style.display = 'none';
    return;
  }

  // Check saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'night') {
    document.body.classList.add('night-mode');
    nightSky.classList.remove('hidden');
    toggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('night-mode');
    const isNight = document.body.classList.contains('night-mode');
    nightSky.classList.toggle('hidden', !isNight);
    toggle.innerHTML = isNight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isNight ? 'night' : 'light');
  });
}

// ========== TYPING ANIMATION ==========
function initTypingAnimation() {
  const typedText = document.getElementById('typed-text');
  const professions = [
    PERSONAL_CONFIG.mainProfession,
    PERSONAL_CONFIG.secondaryProfession
  ];

  let professionIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';

  function type() {
    const currentProfession = professions[professionIndex];

    if (isDeleting) {
      currentText = currentProfession.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentText = currentProfession.substring(0, charIndex + 1);
      charIndex++;
    }

    typedText.textContent = currentText;

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentProfession.length) {
      speed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      professionIndex = (professionIndex + 1) % professions.length;
      speed = 500;
    }

    setTimeout(type, speed);
  }

  type();
}

// ========== POPULATE SKILLS ==========
function populateSkills() {
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = PERSONAL_CONFIG.skills.map(skill => `
    <div class="skill-card reveal">
      <div class="skill-header">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percent">${skill.percent}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" data-percent="${skill.percent}"></div>
      </div>
    </div>
  `).join('');

  // Animate skill bars on scroll
  setTimeout(() => {
    document.querySelectorAll('.skill-fill').forEach(fill => {
      fill.style.width = fill.dataset.percent + '%';
    });
  }, 500);
}

// ========== POPULATE SERVICES ==========
function populateServices() {
  const grid = document.getElementById('services-grid');
  grid.innerHTML = PERSONAL_CONFIG.services.map(service => `
    <div class="service-card reveal">
      <i class="fas ${service.icon}"></i>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
    </div>
  `).join('');
}

// ========== POPULATE PROJECTS ==========
function populateProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = PERSONAL_CONFIG.projects.map((project, index) => `
    <div class="project-card reveal">
      <div class="project-image" id="project-img-${index}">
        <img src="${project.image}" alt="${project.name}" onerror="this.style.display='none'; this.parentElement.classList.add('placeholder')">
        <div class="placeholder-text">P${index + 1}</div>
      </div>
      <div class="project-info">
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
        </div>
        <div class="project-links">
          <a href="${project.liveLink}" class="btn btn-primary" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i> Live Demo</a>
          <a href="${project.githubLink}" class="btn btn-outline" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>
        </div>
      </div>
    </div>
  `).join('');
}

// ========== POPULATE TIMELINE ==========
function populateTimeline() {
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = PERSONAL_CONFIG.timeline.map(item => `
    <div class="timeline-item reveal">
      <h3>${item.title}</h3>
      <span class="date">${item.date}</span>
      <p>${item.description}</p>
    </div>
  `).join('');
}

// ========== POPULATE SOCIALS ==========
function populateSocials() {
  const socials = PERSONAL_CONFIG.socials;
  const iconMap = {
    github: 'fa-github',
    linkedin: 'fa-linkedin-in',
    telegram: 'fa-telegram-plane',
    facebook: 'fa-facebook-f',
    instagram: 'fa-instagram'
  };

  const socialHTML = Object.entries(socials).map(([platform, url]) => {
    return `<a href="${url}" target="_blank" rel="noopener" aria-label="${platform}"><i class="fab ${iconMap[platform]}"></i></a>`;
  }).join('');

  document.getElementById('hero-socials').innerHTML = socialHTML;
  document.getElementById('contact-socials').innerHTML = socialHTML;
  document.getElementById('footer-socials').innerHTML = socialHTML;
}

// ========== SCROLL REVEAL ==========
function setupScrollReveal() {
  if (!PERSONAL_CONFIG.enableSectionReveal) return;

  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add visible class styles
  const style = document.createElement('style');
  style.textContent = '.reveal.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);
}

// ========== ACTIVE NAV LINK ON SCROLL ==========
function setupActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ========== CONTACT FORM VALIDATION ==========
function setupContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!name || !email || !subject || !message) {
      feedback.textContent = 'Please fill in all fields.';
      feedback.style.color = '#ef4444';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.style.color = '#ef4444';
      return;
    }

    // Build mailto link
    const mailtoLink = `mailto:${PERSONAL_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;

    feedback.textContent = 'Opening your email client...';
    feedback.style.color = '#10b981';

    // Reset form after delay
    setTimeout(() => {
      form.reset();
      feedback.textContent = '';
    }, 3000);
  });
}

// ========== BACK TO TOP ==========
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ========== NIGHT SKY ==========
function setupNightSky() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Create stars
  function createStars() {
    stars = [];
    const count = Math.min(300, Math.floor((canvas.width * canvas.height) / 8000));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        brightness: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.15,
        driftY: (Math.random() - 0.5) * 0.15,
        color: Math.random() > 0.7 ? 'soft-blue' : 'white'
      });
    }
  }

  createStars();

  // Animate stars
  let time = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    time += 0.016;

    stars.forEach(star => {
      // Twinkle
      const twinkle = Math.sin(time * star.twinkleSpeed * 60 + star.twinkleOffset) * 0.3 + 0.7;
      const alpha = star.brightness * twinkle;

      // Drift
      star.x += star.driftX;
      star.y += star.driftY;

      // Wrap around
      if (star.x < 0) star.x = canvas.width;
      if (star.x > canvas.width) star.x = 0;
      if (star.y < 0) star.y = canvas.height;
      if (star.y > canvas.height) star.y = 0;

      // Draw
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

      if (star.color === 'soft-blue') {
        ctx.fillStyle = `rgba(180, 200, 255, ${alpha})`;
      } else {
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      }
      ctx.fill();
    });

    animationId = requestAnimationFrame(animate);
  }

  animate();

  // Shooting stars
  function createShootingStar() {
    if (!document.body.classList.contains('night-mode')) return;

    const container = document.getElementById('shooting-stars');
    const star = document.createElement('div');
    star.className = 'shooting-star';

    const startX = Math.random() * window.innerWidth * 0.6;
    const startY = Math.random() * window.innerHeight * 0.4;

    star.style.left = startX + 'px';
    star.style.top = startY + 'px';
    star.style.animationDuration = (Math.random() * 2 + 2) + 's';

    container.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, 4000);
  }

  setInterval(() => {
    if (document.body.classList.contains('night-mode') && Math.random() > 0.6) {
      createShootingStar();
    }
  }, 3000);

  // Cleanup on theme change
  const observer = new MutationObserver(() => {
    if (!document.body.classList.contains('night-mode')) {
      cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
}