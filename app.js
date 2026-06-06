// --- INITIALIZE LIBRARIES AND CONFIG ---

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons safely
  try {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  } catch (err) {
    console.error("Lucide icons failed to render.", err);
  }
  
  // Initialize Lenis Smooth Scroll safely
  try {
    if (typeof Lenis !== 'undefined') {
      initSmoothScroll();
    }
  } catch (err) {
    console.error("Lenis Smooth Scroll failed to initialize.", err);
  }
  
  // Initialize Preloader
  try {
    initPreloader();
  } catch (err) {
    console.error("Preloader failed to initialize.", err);
  }
  
  // Initialize ThreeJS 3D Canvas safely
  try {
    if (typeof THREE !== 'undefined') {
      initThreeCanvas();
    }
  } catch (err) {
    console.error("ThreeJS failed to initialize.", err);
  }
  
  // Initialize GSAP Animations safely
  try {
    if (typeof gsap !== 'undefined') {
      initGSAPAnimations();
    }
  } catch (err) {
    console.error("GSAP Animations failed to initialize.", err);
  }
  
  // Initialize Interactive Hover Effects
  try {
    initInteractiveCards();
  } catch (err) {
    console.error("Interactive Cards failed to initialize.", err);
  }
  
  // Initialize Testimonial Slider
  try {
    initTestimonialSlider();
  } catch (err) {
    console.error("Testimonial Slider failed to initialize.", err);
  }
  
  // Initialize Contact Form
  try {
    initContactForm();
  } catch (err) {
    console.error("Contact Form failed to initialize.", err);
  }
});

// --- LENIS SMOOTH SCROLL ---
let lenis;
function initSmoothScroll() {
  if (typeof Lenis === 'undefined') {
    console.warn("Lenis not loaded. Smooth scrolling disabled.");
    return;
  }
  lenis = new Lenis({
    lerp: 0.07, // High-end float scrolling inertia (extremely smooth and luxurious)
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5,
    smoothWheel: true,
    smoothTouch: false
  });

  // Sync scroll events with GSAP ScrollTrigger updates
  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', () => ScrollTrigger.update());
  }

  function raf(time) {
    lenis.raf(time);
    onScrollInteraction(lenis.progress);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Bind links to smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        lenis.scrollTo(targetElement, {
          offset: -80 // Offset for sticky navbar
        });
      }
    });
  });

  // Sticky header active states based on scroll position
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('bg-opacity-80', 'backdrop-blur-md', 'border-b', 'border-white/5');
      header.classList.remove('bg-transparent');
    } else {
      header.classList.remove('bg-opacity-80', 'backdrop-blur-md', 'border-b', 'border-white/5');
      header.classList.add('bg-transparent');
    }

    // Scroll active links update
    const scrollPosition = window.scrollY + 120;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (activeLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });

    // Back to top button visibility
    const backToTop = document.getElementById('back-to-top');
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // Mobile navigation trigger
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      const isExpanded = mobileMenu.classList.contains('flex');
      menuBtn.innerHTML = isExpanded 
        ? `<svg class="w-6 h-6 text-white menu-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>` 
        : `<svg class="w-6 h-6 text-white menu-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>`;
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        menuBtn.innerHTML = `<svg class="w-6 h-6 text-white menu-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>`;
      });
    });
  }
}

// --- PRELOADER ---
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const percentage = document.getElementById('loader-percentage');
  const fill = document.getElementById('loader-fill');
  const loaderQuotes = document.getElementById('loader-quotes');
  
  const quotes = [
    "FORGING DISCIPLINE & CONSISTENCY...",
    "CONNECTING DIGITAL NEURONS...",
    "LOADING PHARMA PLUS HUB...",
    "LAUNCHING CREATIVE GRAPHICS...",
    "ESTABLISHING SECURE CONNECTION...",
    "MAKING HEALTHCARE ACCESSIBLE...",
    "PREPARING IMMERSIVE EXPERIENCE..."
  ];
  
  let currentQuote = 0;
  let count = 0;
  
  const quoteInterval = setInterval(() => {
    currentQuote = (currentQuote + 1) % quotes.length;
    loaderQuotes.textContent = quotes[currentQuote];
  }, 900);
  
  const progressInterval = setInterval(() => {
    count += Math.floor(Math.random() * 5) + 2;
    if (count >= 100) {
      count = 100;
      clearInterval(progressInterval);
      clearInterval(quoteInterval);
      
      // Animate percentage text scale and fade
      if (typeof gsap !== 'undefined') {
        gsap.to(percentage, { scale: 1.1, opacity: 0, duration: 0.3, delay: 0.1 });
        gsap.to(loaderQuotes, { opacity: 0, duration: 0.3, delay: 0.1 });
        gsap.to(fill.parentElement, { opacity: 0, duration: 0.3, delay: 0.1 });
      } else {
        percentage.style.opacity = '0';
        loaderQuotes.style.opacity = '0';
        fill.parentElement.style.opacity = '0';
      }
      
      // Slide preloader out
      setTimeout(() => {
        preloader.classList.add('loaded');
        
        // Trigger Hero entrance animations
        if (typeof gsap !== 'undefined') {
          animateHeroEntrance();
        }
        
        // Recalculate ScrollTrigger markers after preloader slides out and layout settles
        if (typeof ScrollTrigger !== 'undefined') {
          setTimeout(() => {
            ScrollTrigger.refresh();
          }, 800);
        }
      }, 500);
    }
    percentage.textContent = String(count).padStart(2, '0') + '%';
    fill.style.width = count + '%';
  }, 60);
}

// --- THREE.JS INTERACTIVE 3D CANVAS ---
let scene, camera, renderer, particleSystem, particleSystem2;
let mouseX = 0, mouseY = 0;
let targetX = 0, targetY = 0;

function initThreeCanvas() {
  const container = document.getElementById('bg-canvas');
  if (!container) return;

  // 1. Scene setup
  scene = new THREE.Scene();

  // 2. Camera setup
  camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.z = 250;

  // 3. Renderer setup
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // Transparent background
  container.appendChild(renderer.domElement);

  // 4. Create main particle field (representing drifting crimson embers)
  const particleCount = 1000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const colorDeepRed = new THREE.Color('#8b0000');
  const colorCrimson = new THREE.Color('#b8001c');
  const colorNeonRed = new THREE.Color('#ff003c');

  for (let i = 0; i < particleCount; i++) {
    // Distribute randomly in a large rectangular bounding box
    const x = (Math.random() - 0.5) * 500;
    const y = (Math.random() - 0.5) * 400;
    const z = (Math.random() - 0.5) * 300;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Gradient colors matching the deep red palette
    const mixedColor = new THREE.Color();
    const rand = Math.random();
    if (rand < 0.33) {
      mixedColor.copy(colorDeepRed).lerp(colorCrimson, Math.random());
    } else if (rand < 0.66) {
      mixedColor.copy(colorCrimson).lerp(colorNeonRed, Math.random());
    } else {
      mixedColor.copy(colorNeonRed).lerp(colorDeepRed, Math.random());
    }

    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Circular texture using HTML canvas
  const canvasTexture = createCircleTexture();
  const material = new THREE.PointsMaterial({
    size: 2.8,
    map: canvasTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);

  // 5. Create secondary helical wave (vortex wave) in deep red
  const ringCount = 400;
  const geometry2 = new THREE.BufferGeometry();
  const positions2 = new Float32Array(ringCount * 3);
  const colors2 = new Float32Array(ringCount * 3);

  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2 * 3; // helical twist
    const x = Math.cos(angle) * 70 + (Math.random() - 0.5) * 15;
    const y = (i / ringCount - 0.5) * 400;
    const z = Math.sin(angle) * 70 + (Math.random() - 0.5) * 15;

    positions2[i * 3] = x;
    positions2[i * 3 + 1] = y;
    positions2[i * 3 + 2] = z;

    const mixedColor = new THREE.Color().copy(colorNeonRed).lerp(colorDeepRed, Math.random());
    colors2[i * 3] = mixedColor.r;
    colors2[i * 3 + 1] = mixedColor.g;
    colors2[i * 3 + 2] = mixedColor.b;
  }

  geometry2.setAttribute('position', new THREE.BufferAttribute(positions2, 3));
  geometry2.setAttribute('color', new THREE.BufferAttribute(colors2, 3));

  const material2 = new THREE.PointsMaterial({
    size: 3.5,
    map: canvasTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  particleSystem2 = new THREE.Points(geometry2, material2);
  scene.add(particleSystem2);

  // Lights for canvas
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  // 6. Listeners
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);

  // 7. Animation Loop
  function animate() {
    requestAnimationFrame(animate);
    
    // Smooth mouse inertia
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    const time = Date.now() * 0.0006;
    const positionsArr = particleSystem.geometry.attributes.position.array;
    const positionsArr2 = particleSystem2.geometry.attributes.position.array;

    // Upward drifting motion for main embers
    for (let i = 0; i < particleCount; i++) {
      positionsArr[i * 3 + 1] += 0.35; // y velocity
      positionsArr[i * 3] += Math.sin(time + i) * 0.08; // subtle horizontal wave

      // Reset when particle goes above screen bounding box
      if (positionsArr[i * 3 + 1] > 200) {
        positionsArr[i * 3 + 1] = -200;
        positionsArr[i * 3] = (Math.random() - 0.5) * 500;
      }
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    // Upward drifting and rotation for secondary helix
    for (let i = 0; i < ringCount; i++) {
      positionsArr2[i * 3 + 1] += 0.5; // faster y velocity
      if (positionsArr2[i * 3 + 1] > 200) {
        positionsArr2[i * 3 + 1] = -200;
      }
    }
    particleSystem2.geometry.attributes.position.needsUpdate = true;
    
    // Rotate helix slowly around central axis
    particleSystem2.rotation.y += 0.003;
    
    // Apply mouse parallax rotation
    particleSystem.rotation.y += targetX * 0.001;
    particleSystem.rotation.x += targetY * 0.001;
    particleSystem2.rotation.y += targetX * 0.0015;

    renderer.render(scene, camera);
  }
  animate();
}

function createCircleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  
  // Radial gradient for smooth glow point
  const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.3, 'rgba(255,255,255,0.8)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 16, 16);
  
  return new THREE.CanvasTexture(canvas);
}

function onMouseMove(event) {
  // Normalize coordinates (-1 to 1)
  mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  
  // Hero portrait mouse-interactive parallax
  const heroImage = document.querySelector('.hero-parallax');
  if (heroImage) {
    const rx = mouseX * 10; // degrees
    const ry = -mouseY * 10;
    heroImage.style.transform = `rotateY(${rx}deg) rotateX(${ry}deg) translateZ(10px)`;
  }
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

function onScrollInteraction(scrollPercent) {
  // Translate scroll offset to camera movements or rotation speeds
  if (scrollPercent === undefined || isNaN(scrollPercent)) {
    const denom = document.documentElement.scrollHeight - window.innerHeight;
    scrollPercent = denom > 0 ? window.scrollY / denom : 0;
  }
  if (isNaN(scrollPercent)) scrollPercent = 0;
  
  if (camera) {
    // Zoom out slightly as the user scrolls down
    camera.position.z = 250 + scrollPercent * 120;
    // Rotate the scene relative to scroll
    if (particleSystem && particleSystem2) {
      particleSystem.rotation.z = scrollPercent * Math.PI * 0.5;
      particleSystem2.position.y = -scrollPercent * 60;
    }
  }

  // Parallax for ambient background image mesh (ultra background) - makes it dip/sink downward on scroll
  const bgMesh = document.getElementById('bg-watermark');
  if (bgMesh) {
    const yOffset = scrollPercent * 70; // positive translation makes it sink (dip) downward
    const scaleFactor = 1.0 + scrollPercent * 0.08; // smooth zoom
    bgMesh.style.transform = `translateY(${yOffset}px) scale(${scaleFactor})`;
  }

  // Update ultra smooth scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    progressBar.style.width = (scrollPercent * 100) + '%';
  }
}

// --- GSAP ANIMATIONS ---
function initGSAPAnimations() {
  // Register plugins
  gsap.registerPlugin(ScrollTrigger);

  // 1. Section Headers Reveal (Animates once on entering viewport)
  const headers = document.querySelectorAll('section:not(#hero) .mb-16');
  headers.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: "top 95%",
        once: true
      },
      y: 35,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    });
  });

  // 2. About Section Cards Stagger Reveal
  gsap.from("#about .about-fade-card", {
    scrollTrigger: {
      trigger: "#about",
      start: "top 92%",
      once: true
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power3.out"
  });

  // 3. Education Timeline Cards Reveal
  gsap.from("#education .timeline-card", {
    scrollTrigger: {
      trigger: "#education",
      start: "top 92%",
      once: true
    },
    x: -40,
    opacity: 0,
    duration: 1.1,
    stagger: 0.25,
    ease: "power3.out"
  });

  // 4. Pharma Plus Mockup & Features Reveal
  gsap.from("#pharma-plus-mockup", {
    scrollTrigger: {
      trigger: "#pharma-plus",
      start: "top 90%",
      once: true
    },
    scale: 0.96,
    y: 35,
    opacity: 0,
    duration: 1.2,
    ease: "power2.out"
  });

  gsap.from("#pharma-plus .pharma-plus-feature", {
    scrollTrigger: {
      trigger: "#pharma-plus-features-grid",
      start: "top 95%",
      once: true
    },
    y: 20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  });

  // 5. Services Cards Stagger Reveal
  gsap.from("#services .service-card", {
    scrollTrigger: {
      trigger: "#services",
      start: "top 92%",
      once: true
    },
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out"
  });

  // 6. YouTube Dashboard Panels Reveal
  gsap.from("#youtube-dashboard > div", {
    scrollTrigger: {
      trigger: "#creator",
      start: "top 90%",
      once: true
    },
    y: 45,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "power3.out"
  });

  // 7. Testimonials Slider Reveal
  gsap.from("#testimonials #testimonial-slider", {
    scrollTrigger: {
      trigger: "#testimonials",
      start: "top 92%",
      once: true
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });

  // 8. Contact Section Left Info Panel & Right Form Reveal
  gsap.from("#contact .contact-info-panel", {
    scrollTrigger: {
      trigger: "#contact",
      start: "top 92%",
      once: true
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });

  gsap.from("#contact .contact-form-panel", {
    scrollTrigger: {
      trigger: "#contact",
      start: "top 90%",
      once: true
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });

  // 9. Statistics counters animation trigger
  ScrollTrigger.create({
    trigger: "#achievements",
    start: "top 92%",
    onEnter: () => animateCounters()
  });
  
  ScrollTrigger.create({
    trigger: "#creator",
    start: "top 90%",
    onEnter: () => animateCreatorCounters()
  });
}

function animateHeroEntrance() {
  const tl = gsap.timeline();
  
  tl.from("header", { y: -50, opacity: 0, duration: 1, ease: "power3.out" })
    .from(".hero-glow-back", { opacity: 0, duration: 1.5, ease: "power2.out" }, "-=0.8")
    .from(".hero-reveal-1", { y: 60, opacity: 0, duration: 1, ease: "power4.out" }, "-=1.2")
    .from(".hero-reveal-2", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.8")
    .from(".hero-reveal-3", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.7")
    .from(".hero-reveal-buttons a", { y: 20, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, "-=0.6")
    .from(".hero-reveal-socials", { y: 15, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.5")
    .from(".hero-profile-container", { scale: 0.95, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=1.2");
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter-val');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const obj = { value: 0 };
    
    gsap.to(obj, {
      value: target,
      duration: 2.5,
      ease: "power2.out",
      onUpdate: () => {
        counter.textContent = Math.floor(obj.value).toLocaleString() + suffix;
      }
    });
  });
}

function animateCreatorCounters() {
  const counters = document.querySelectorAll('.creator-counter-val');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const obj = { value: 0 };
    
    gsap.to(obj, {
      value: target,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        counter.textContent = Math.floor(obj.value).toLocaleString() + suffix;
      }
    });
  });
}

// --- INTERACTIVE CARDS (3D TILT EFFECT) ---
function initInteractiveCards() {
  const cards = document.querySelectorAll('.tilt-effect');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate inside card
      const y = e.clientY - rect.top;  // y coordinate inside card
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation offset based on mouse position relative to center
      const rotateX = ((y / height) - 0.5) * -12; // max rotation degrees
      const rotateY = ((x / width) - 0.5) * 12;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        ease: "power1.out",
        duration: 0.3,
        overwrite: "auto"
      });
      
      // Glowing highlight offset follow cursor
      const reflection = card.querySelector('.card-reflection');
      if (reflection) {
        gsap.to(reflection, {
          x: x - (width / 2),
          y: y - (height / 2),
          opacity: 0.35,
          duration: 0.1,
          overwrite: "auto"
        });
      }
    });
    
    card.addEventListener('mouseleave', () => {
      // Reset position
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        ease: "power3.out",
        duration: 0.6,
        overwrite: "auto"
      });
      
      const reflection = card.querySelector('.card-reflection');
      if (reflection) {
        gsap.to(reflection, {
          opacity: 0,
          duration: 0.5,
          overwrite: "auto"
        });
      }
    });
  });
}

// --- TESTIMONIAL SLIDER ---
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const nextBtn = document.getElementById('slider-next');
  const prevBtn = document.getElementById('slider-prev');
  const dotsContainer = document.getElementById('slider-dots');
  
  if (!track || slides.length === 0) return;
  
  let currentIndex = 0;
  
  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === 0 ? 'bg-cyan-400 w-6' : 'bg-white/20'}`;
    dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = dotsContainer.querySelectorAll('button');
  
  function updateSlider() {
    // Translate the track
    gsap.to(track, {
      xPercent: -currentIndex * 100,
      duration: 0.6,
      ease: "power3.out"
    });
    
    // Update dots style
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('bg-cyan-400', 'w-6');
        dot.classList.remove('bg-white/20');
      } else {
        dot.classList.remove('bg-cyan-400', 'w-6');
        dot.classList.add('bg-white/20');
      }
    });
  }
  
  function goToSlide(index) {
    currentIndex = index;
    updateSlider();
  }
  
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  });
  
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  });
  
  // Auto slide option
  let autoPlay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }, 8000);
  
  // Clear interval on user hover or interaction
  const sliderArea = document.getElementById('testimonial-slider');
  sliderArea.addEventListener('mouseenter', () => clearInterval(autoPlay));
  sliderArea.addEventListener('mouseleave', () => {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider();
    }, 8000);
  });
}

// --- CONTACT FORM & EMAILJS ---
function initContactForm() {
  const form = document.getElementById('contact-form');
  const checkboxSpam = document.getElementById('spam-protect');
  const btnSubmit = document.getElementById('submit-btn');
  const btnText = document.getElementById('submit-btn-text');
  const successOverlay = document.getElementById('contact-success');
  const errorOverlay = document.getElementById('contact-error');
  
  if (!form) return;

  // Initialize EmailJS with Public Key
  // Note: Users can replace the Public Key string below with their own key.
  // We initialize the client if EmailJS SDK is loaded.
  try {
    emailjs.init({
      publicKey: "tuhindasofficial28-public-key-placeholder", 
    });
  } catch (err) {
    console.warn("EmailJS not initialized: Public key missing or SDK offline. Form will operate in simulator mode.", err);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 1. Validation check
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();
    
    if (!name || !email || !message) {
      showError("Please fill out all required fields: Name, Email, and Message.");
      return;
    }
    
    // Spam protection check
    if (!checkboxSpam.checked) {
      showError("Please verify that you are a human by ticking the Spam Protection checkbox.");
      return;
    }

    // Honey pot check (if honeypot field is filled, silently discard or block)
    const honeypot = document.getElementById('form-honeypot').value;
    if (honeypot) {
      console.log("Honeypot filled. Blocking submit.");
      showSuccessSimulated();
      return;
    }
    
    // 2. Loading state
    btnSubmit.disabled = true;
    btnSubmit.classList.add('opacity-70', 'cursor-not-allowed');
    btnText.textContent = "TRANSMITTING DATA...";
    
    const spinner = btnSubmit.querySelector('.btn-spinner');
    if (spinner) spinner.classList.remove('hidden');

    // EmailJS transmission variables
    const templateParams = {
      from_name: name,
      from_email: email,
      from_phone: phone,
      subject: subject,
      message: message,
      to_email: 'tuhindasofficial28@gmail.com'
    };

    // Note: To send using EmailJS, the user needs to hook up their Service ID and Template ID.
    // We try sending via EmailJS. If it fails due to placeholders or lack of internet, we fall back to a simulation.
    emailjs.send('service_placeholder', 'template_placeholder', templateParams)
      .then((response) => {
         console.log('SUCCESS! EmailJS Sent.', response.status, response.text);
         showSuccess();
      })
      .catch((error) => {
         console.warn('EmailJS failed or is unconfigured. Simulating transmission for demo purposes.', error);
         // Simulate network transmission latency (1.5 seconds)
         setTimeout(() => {
           showSuccessSimulated();
         }, 1500);
      });
  });

  function showError(msg) {
    const errorText = document.getElementById('error-message-text');
    errorText.textContent = msg;
    errorOverlay.classList.remove('hidden');
    errorOverlay.classList.add('flex');
    gsap.from(errorOverlay.querySelector('.overlay-card'), { scale: 0.9, opacity: 0, duration: 0.4, ease: "back.out(1.7)" });
  }

  function showSuccess() {
    resetButton();
    successOverlay.classList.remove('hidden');
    successOverlay.classList.add('flex');
    gsap.from(successOverlay.querySelector('.overlay-card'), { scale: 0.9, opacity: 0, duration: 0.4, ease: "back.out(1.7)" });
    form.reset();
  }

  function showSuccessSimulated() {
    resetButton();
    successOverlay.classList.remove('hidden');
    successOverlay.classList.add('flex');
    gsap.from(successOverlay.querySelector('.overlay-card'), { scale: 0.9, opacity: 0, duration: 0.4, ease: "back.out(1.7)" });
    
    // Append a notice to explain simulator mode
    const notice = document.getElementById('simulation-notice');
    if (notice) notice.classList.remove('hidden');
    
    form.reset();
  }

  function resetButton() {
    btnSubmit.disabled = false;
    btnSubmit.classList.remove('opacity-70', 'cursor-not-allowed');
    btnText.textContent = "SEND TRANSMISSION";
    const spinner = btnSubmit.querySelector('.btn-spinner');
    if (spinner) spinner.classList.add('hidden');
  }

  // Close overlays
  document.querySelectorAll('.close-overlay').forEach(btn => {
    btn.addEventListener('click', () => {
      successOverlay.classList.add('hidden');
      successOverlay.classList.remove('flex');
      errorOverlay.classList.add('hidden');
      errorOverlay.classList.remove('flex');
    });
  });
}
