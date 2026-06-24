
    /*--------------------------------------------------------------
    # GLOBAL SETUP & ANIMATED PARTICLES CANVAS
    --------------------------------------------------------------*/
    // Remove loading screen on page loaded
    window.addEventListener('load', () => {
      const loader = document.getElementById('loader');
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 600);
      
      // Start Particles Canvas Loop
      initParticles();
    });

    // Custom Interactive Particle Loop Background (No external libraries required)
    function initParticles() {
      const canvas = document.getElementById('particles-js');
      const ctx = canvas.getContext('2d');
      
      let width = canvas.width = canvas.offsetWidth;
      let height = canvas.height = canvas.offsetHeight;
      
      const particleCount = 60;
      const particles = [];
      
      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * 0.8;
          this.vy = (Math.random() - 0.5) * 0.8;
          this.radius = Math.random() * 2.5 + 0.5;
        }
        
        update() {
          this.x += this.vx;
          this.y += this.vy;
          
          if (this.x < 0 || this.x > width) this.vx = -this.vx;
          if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }
        
        draw() {
          // Subtle colored particles based on current active accent theme color
          const color = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = color + '22'; // low opacity
          ctx.fill();
        }
      }
      
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
      
      window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      });
      
      function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        requestAnimationFrame(animate);
      }
      
      animate();
    }

    /*--------------------------------------------------------------
    # CUSTOM INTERACTIVE CURSOR EFFECT
    --------------------------------------------------------------*/
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    
    // Expand cursor on hovering interactive items
    const hoverElements = document.querySelectorAll('a, button, .theme-toggle, .filter-btn, .project-card, .service-card, .timeline-item');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
      });
    });

    /*--------------------------------------------------------------
    # SCROLL PROGRESS BAR & STICKY NAVBAR
    --------------------------------------------------------------*/
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
      // Calculation for scroll depth percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (window.pageYOffset / totalScroll) * 100;
      scrollProgress.style.width = scrollPercentage + '%';
      
      // Sticky header logic
      if (window.scrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
      
      // Back to top button visibility
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    /*--------------------------------------------------------------
    # RESPONSIVE MOBILE MENU TOGGLE
    --------------------------------------------------------------*/
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isOpened = navMenu.classList.contains('active');
      mobileBtn.innerHTML = isOpened ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });

    // Close menu when navigation link clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });

    /*--------------------------------------------------------------
    # ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL
    --------------------------------------------------------------*/
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
          link.classList.add('active');
        }
      });
    });

    /*--------------------------------------------------------------
    # THEME SWITCHER (DARK & LIGHT MODES)
    --------------------------------------------------------------*/
    const themeToggle = document.getElementById('theme-toggle');
    const rootEl = document.documentElement;
    
    // Default system setting check
    let currentTheme = localStorage.getItem('userTheme') || 'dark';
    rootEl.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
      let activeTheme = rootEl.getAttribute('data-theme');
      let targetTheme = activeTheme === 'dark' ? 'light' : 'dark';
      
      rootEl.setAttribute('data-theme', targetTheme);
      localStorage.setItem('userTheme', targetTheme);
      updateThemeIcon(targetTheme);
    });

    function updateThemeIcon(theme) {
      if (theme === 'dark') {
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      } else {
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      }
    }

    /*--------------------------------------------------------------
    # TYPING TEXT ANIMATION
    --------------------------------------------------------------*/
    const typingText = document.getElementById('typing-text');
    const professions = ['Web Developer', 'Frontend Engineer', 'Java Developer', 'UI/UX Creator'];
    let arrayIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
      const currentWord = professions[arrayIndex];
      
      if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typingSpeed = 1500; // Wait before deleting
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        arrayIndex = (arrayIndex + 1) % professions.length;
        typingSpeed = 500; // Gap before typing next
      }

      setTimeout(typeEffect, typingSpeed);
    }

    // Initialize typing loop
    setTimeout(typeEffect, 1000);

    /*--------------------------------------------------------------
    # SCROLL REVEAL & NUMERICAL COUNT UP ANIMATION
    --------------------------------------------------------------*/
    const statsElements = document.querySelectorAll('.stat-num');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    let animatedStats = false;
    let animatedSkillbars = false;

    const revealOnScroll = () => {
      const windowHeight = window.innerHeight;
      
      // Reveal entire content sections
      const revealEls = document.querySelectorAll('.reveal-el');
      revealEls.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 100) {
          el.classList.add('active');
        }
      });

      // Stats Count Up Animation Trigger on Scroll
      const statsSection = document.getElementById('about');
      if (statsSection) {
        const topOfStats = statsSection.getBoundingClientRect().top;
        if (topOfStats < windowHeight - 50 && !animatedStats) {
          statsElements.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const countUp = () => {
              const currentNum = +stat.textContent;
              const increment = target / 50; // increment rate
              if (currentNum < target) {
                stat.textContent = Math.ceil(currentNum + increment);
                setTimeout(countUp, 30);
              } else {
                stat.textContent = target;
              }
            };
            countUp();
          });
          animatedStats = true;
        }
      }

      // Skill Progress Bars Width Expansion on Scroll Reveal
      const skillsSection = document.getElementById('skills');
      if (skillsSection) {
        const topOfSkills = skillsSection.getBoundingClientRect().top;
        if (topOfSkills < windowHeight - 50 && !animatedSkillbars) {
          skillBars.forEach(bar => {
            const widthValue = bar.getAttribute('data-width');
            bar.style.width = widthValue;
          });
          animatedSkillbars = true;
        }
      }
    };

    window.addEventListener('scroll', revealOnScroll);
    // Call once initially
    revealOnScroll();

    /*--------------------------------------------------------------
    # PORTFOLIO PROJECT FILTERING
    --------------------------------------------------------------*/
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterVal = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterVal === 'all' || category === filterVal) {
            card.style.display = 'flex';
            setTimeout(() => card.style.opacity = '1', 50);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });

    /*--------------------------------------------------------------
    # TESTIMONIAL CAROUSEL / SLIDER
    --------------------------------------------------------------*/
    const track = document.getElementById('testimonial-track');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;

    function moveSlides() {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      moveSlides();
    });

    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      moveSlides();
    });

    // Auto rotate testimonials
    setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      moveSlides();
    }, 8000);

    /*--------------------------------------------------------------
    # CONTACT FORM VALIDATION & SUBMISSION HANDLER
    --------------------------------------------------------------*/
    const form = document.getElementById('contact-form');
    const backdrop = document.getElementById('modal-backdrop');
    const modal = document.getElementById('status-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    function handleFormSubmit(event) {
      event.preventDefault();
      
      let isValid = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      // Validation logic
      if (name.value.trim() === "") {
        document.getElementById('name-error').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('name-error').style.display = 'none';
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.value.match(emailPattern)) {
        document.getElementById('email-error').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('email-error').style.display = 'none';
      }

      if (subject.value.trim() === "") {
        document.getElementById('subject-error').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('subject-error').style.display = 'none';
      }

      if (message.value.trim() === "") {
        document.getElementById('message-error').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('message-error').style.display = 'none';
      }

      if (isValid) {
        // Trigger modal feedback screen
        modalTitle.textContent = "Thank you, " + name.value + "!";
        modalDesc.textContent = "Your inquiry has been logged. Meraj Ali will respond to your invitation shortly!";
        
        backdrop.classList.add('show');
        modal.classList.add('show');
        
        // Reset inputs
        form.reset();
      }
    }

    function closeModal() {
      backdrop.classList.remove('show');
      modal.classList.remove('show');
    }

   