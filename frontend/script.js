// ==========================================
// DEVAN P - FUTURISTIC PORTFOLIO SCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initAvatar3D();
  initSkillsGalaxy3D();
  initCustomCursor();
  initTypewriter();
  initTiltCards();
  initCounters();
  initNavbar();
  initContactForm();
  
  // Footer Year
  const yearSpan = document.getElementById('year-span');
  if (yearSpan) yearSpan.innerText = new Date().getFullYear();

  // Back to Top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// ------------------------------------------
// 1. Matrix Loader & Canvas Particle Explosion
// ------------------------------------------
function initLoader() {
  const loader = document.getElementById('loader');
  const canvas = document.getElementById('loader-canvas');
  const progressText = document.getElementById('loader-progress');
  const hexFrame = document.getElementById('hex-frame');
  const logoD = document.getElementById('logo-d');
  const logoP = document.getElementById('logo-p');
  const loaderContent = document.getElementById('loader-content');

  let progress = 0;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 2;
    if (progress > 100) progress = 100;
    
    progressText.innerText = progress + '%';
    if (hexFrame) hexFrame.style.strokeDashoffset = 300 - (progress / 100) * 300;
    if (logoD) logoD.style.strokeDashoffset = 100 - (progress / 100) * 100;
    if (logoP) logoP.style.strokeDashoffset = 50 - (progress / 100) * 50;

    if (progress === 100) {
      clearInterval(timer);
      setTimeout(triggerExplosion, 200);
    }
  }, 30);

  function triggerExplosion() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const particleCount = 120;
    const particles = [];
    const colors = ['#38bdf8', '#2563eb', '#ffffff', '#60a5fa', '#0ea5e9'];

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 4;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    }

    gsap.to(loaderContent, { opacity: 0, scale: 0.5, duration: 0.3 });

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = 0;

      particles.forEach((p) => {
        if (p.alpha > 0) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05;
          p.alpha -= p.decay;
          active++;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();
        }
      });

      if (active > 0) {
        requestAnimationFrame(animateParticles);
      } else {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            loader.style.display = 'none';
          }
        });
      }
    }
    animateParticles();
  }
}

// ------------------------------------------
// 3. 3D Holographic Avatar Core
// ------------------------------------------
function initAvatar3D() {
  const container = document.getElementById('avatar-container');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
  camera.position.z = 7;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const ambient = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambient);
  const p1 = new THREE.PointLight(0x38bdf8, 2);
  p1.position.set(5, 5, 5);
  scene.add(p1);
  const p2 = new THREE.PointLight(0x2563eb, 1.5);
  p2.position.set(-5, -5, -5);
  scene.add(p2);

  const group = new THREE.Group();

  // Core mesh
  const coreGeo = new THREE.IcosahedronGeometry(1.8, 2);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.6 });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Inner sphere
  const innerGeo = new THREE.SphereGeometry(1.2, 32, 32);
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.4 });
  const innerSphere = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerSphere);

  // Orbit Rings
  const ring1Geo = new THREE.TorusGeometry(3.0, 0.04, 8, 100);
  const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.4 });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  group.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.5, 0.03, 8, 80);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.4 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = Math.PI / 4;
  ring2.rotation.y = Math.PI / 4;
  group.add(ring2);

  scene.add(group);

  window.addEventListener('resize', () => {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    group.position.y = Math.sin(t * 1.5) * 0.2;
    core.rotation.y = t * 0.4;
    core.rotation.x = t * 0.2;
    innerSphere.rotation.y = -t * 0.3;
    ring1.rotation.z = t * 0.5;
    ring1.rotation.x = t * 0.2;
    ring2.rotation.z = -t * 0.4;
    ring2.rotation.y = t * 0.3;

    renderer.render(scene, camera);
  }
  animate();
}

// ------------------------------------------
// 4. Interactive 3D Skills Galaxy
// ------------------------------------------
function initSkillsGalaxy3D() {
  const container = document.getElementById('skills-galaxy-container');
  if (!container || typeof THREE === 'undefined') return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.set(0, 0, 9.5);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI / 1.5;
  controls.minPolarAngle = Math.PI / 3;

  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);
  const p1 = new THREE.PointLight(0x38bdf8, 1.5);
  p1.position.set(10, 10, 10);
  scene.add(p1);
  const p2 = new THREE.PointLight(0x2563eb, 1);
  p2.position.set(-10, -10, -10);
  scene.add(p2);

  const skillsList = [
    { name: 'Flutter', percentage: 92, color: 0x38bdf8 },
    { name: 'Dart', percentage: 88, color: 0x0ea5e9 },
    { name: 'Swift', percentage: 80, color: 0xff4500 },
    { name: 'Firebase', percentage: 85, color: 0xf59e0b },
    { name: 'REST API', percentage: 88, color: 0x10b981 },
    { name: 'Git', percentage: 80, color: 0xf43f5e },
    { name: 'GitHub', percentage: 85, color: 0xa855f7 },
    { name: 'HTML', percentage: 90, color: 0xef4444 },
    { name: 'CSS', percentage: 85, color: 0x3b82f6 },
    { name: 'JavaScript', percentage: 82, color: 0xeab308 },
    { name: 'UI/UX', percentage: 78, color: 0xec4899 },
    { name: 'Problem Solving', percentage: 88, color: 0x22c55e },
  ];

  const galaxyGroup = new THREE.Group();
  const sphereMeshes = [];

  // Create Skill Spheres on Fibonacci Shell
  const count = skillsList.length;
  for (let i = 0; i < count; i++) {
    const skill = skillsList[i];
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const phi = i * 2.399963;
    const x = Math.cos(phi) * radius;
    const z = Math.sin(phi) * radius;

    const scaleX = 4.2;
    const scaleY = 3.0;
    const scaleZ = 4.2;

    const group = new THREE.Group();
    group.position.set(x * scaleX, y * scaleY, z * scaleZ);

    const geo = new THREE.SphereGeometry(0.55, 32, 32);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: skill.color,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.8,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { skill, originalScale: 1, baseEmissive: 0.4 };

    // Outer wireframe shell
    const shellGeo = new THREE.SphereGeometry(0.65, 16, 16);
    const shellMat = new THREE.MeshBasicMaterial({ color: skill.color, wireframe: true, transparent: true, opacity: 0.15 });
    const shell = new THREE.Mesh(shellGeo, shellMat);

    group.add(mesh);
    group.add(shell);
    galaxyGroup.add(group);
    sphereMeshes.push(mesh);
  }
  scene.add(galaxyGroup);

  // Raycasting for interactive hover
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  // Floating HTML Tooltip on hover
  let tooltip = document.getElementById('skill-tooltip');
  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'skill-tooltip';
    tooltip.className = 'fixed px-3 py-1.5 rounded-lg border border-sky-400/40 glass-intense text-white shadow-2xl font-space text-xs font-bold pointer-events-none transition-opacity duration-200 opacity-0 z-50';
    document.body.appendChild(tooltip);
  }

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(sphereMeshes);

    if (intersects.length > 0) {
      const hit = intersects[0].object;
      const skill = hit.userData.skill;
      hit.scale.set(1.3, 1.3, 1.3);
      hit.material.emissiveIntensity = 1.2;

      tooltip.innerHTML = `<span class="inline-block w-2 h-2 rounded-full mr-1.5" style="background-color:#${skill.color.toString(16)}"></span>${skill.name} <span class="text-sky-400 font-extrabold ml-1">${skill.percentage}%</span>`;
      tooltip.style.left = (e.clientX + 15) + 'px';
      tooltip.style.top = (e.clientY + 15) + 'px';
      tooltip.style.opacity = '1';
    } else {
      sphereMeshes.forEach(m => {
        m.scale.set(1, 1, 1);
        m.material.emissiveIntensity = m.userData.baseEmissive;
      });
      tooltip.style.opacity = '0';
    }
  });

  container.addEventListener('mouseleave', () => {
    tooltip.style.opacity = '0';
    sphereMeshes.forEach(m => {
      m.scale.set(1, 1, 1);
      m.material.emissiveIntensity = m.userData.baseEmissive;
    });
  });

  window.addEventListener('resize', () => {
    if (!container) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    galaxyGroup.rotation.y = t * 0.06;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
}

// ------------------------------------------
// 5. Custom Cursor & Interactive Ripples
// ------------------------------------------
function initCustomCursor() {
  const outer = document.getElementById('cursor-outer');
  const inner = document.getElementById('cursor-inner');
  if (!outer || !inner) return;

  let mouseX = 0;
  let mouseY = 0;
  let outerX = 0;
  let outerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  });

  function tick() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;
    outer.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
    requestAnimationFrame(tick);
  }
  tick();

  window.addEventListener('mousedown', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'cursor-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(0.5)`;
  });

  window.addEventListener('mouseup', () => {
    inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1)`;
  });

  // Magnetic & Hover styling
  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      outer.style.width = '50px';
      outer.style.height = '50px';
      outer.style.marginLeft = '-25px';
      outer.style.marginTop = '-25px';
      outer.style.backgroundColor = 'rgba(56, 189, 248, 0.1)';
      outer.style.borderColor = '#38bdf8';
      inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1.5)`;
    });
    el.addEventListener('mouseleave', () => {
      outer.style.width = '32px';
      outer.style.height = '32px';
      outer.style.marginLeft = '-16px';
      outer.style.marginTop = '-16px';
      outer.style.backgroundColor = 'transparent';
      outer.style.borderColor = 'rgba(56, 189, 248, 0.5)';
      inner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1)`;
    });
  });
}

// ------------------------------------------
// 6. Dynamic Typewriter Effect
// ------------------------------------------
function initTypewriter() {
  const textEl = document.getElementById('typewriter-text');
  if (!textEl) return;

  const roles = ['Flutter Developer', 'iOS Developer', 'Mobile Application Developer'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      textEl.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      textEl.textContent = current.substring(0, charIndex);
    }

    let speed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 500;
    }

    setTimeout(type, speed);
  }
  type();
}

// ------------------------------------------
// 7. 3D Tilt Cards with Spotlight Glow
// ------------------------------------------
function initTiltCards() {
  document.querySelectorAll('.project-tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotX = -y * 12;
      const rotY = x * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// ------------------------------------------
// 8. Stats Counters On Scroll
// ------------------------------------------
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  let animated = false;

  function runCounters() {
    counters.forEach((counter) => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
      let current = 0;
      const duration = 1500;
      const start = performance.now();

      function step(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        current = progress * target;
        counter.textContent = current.toFixed(decimals) + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = target.toFixed(decimals) + suffix;
        }
      }
      requestAnimationFrame(step);
    });
  }

  window.addEventListener('scroll', () => {
    const aboutSection = document.getElementById('about');
    if (!aboutSection || animated) return;
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animated = true;
      runCounters();
    }
  });
}

// ------------------------------------------
// 9. Navbar & Mobile Drawer
// ------------------------------------------
function initNavbar() {
  const nav = document.getElementById('navbar');
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('glass-intense', 'shadow-2xl', 'border-white/10');
      nav.classList.remove('bg-transparent', 'border-transparent');
    } else {
      nav.classList.remove('glass-intense', 'shadow-2xl', 'border-white/10');
      nav.classList.add('bg-transparent', 'border-transparent');
    }
  });

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
      menu.classList.toggle('flex');
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
        menu.classList.remove('flex');
      });
    });
  }
}

// ------------------------------------------
// 10. Contact Form Transmission
// ------------------------------------------
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.innerText = 'CONNECTING ENCRYPTED PIPE...';
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerText = 'TRANSMISSION COMPLETE';
      form.reset();
      setTimeout(() => {
        submitBtn.innerText = 'TRANSMIT MESSAGE';
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}
