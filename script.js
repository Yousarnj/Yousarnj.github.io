const scene = document.querySelector('#scene');
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let pointerX = 0;
let pointerY = 0;
let sceneX = 0;
let sceneY = 0;

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

if (!prefersReducedMotion) {
  document.addEventListener('pointermove', (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    if (scene) {
      pointerX = x;
      pointerY = y;
    }

    if (cursor && cursorDot) {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursorDot.style.left = `${event.clientX}px`;
      cursorDot.style.top = `${event.clientY}px`;
    }
  });

  document.querySelectorAll('a, button').forEach((element) => {
    element.addEventListener('mouseenter', () => cursor?.classList.add('active'));
    element.addEventListener('mouseleave', () => cursor?.classList.remove('active'));
  });

  document.querySelectorAll('.magnetic').forEach((element) => {
    element.addEventListener('mousemove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * .12}px, ${y * .12}px)`;
    });
    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  });
}

function animateScene() {
  if (scene) {
    sceneX += (pointerX - sceneX) * .055;
    sceneY += (pointerY - sceneY) * .055;
    scene.style.transform = `rotateX(${-sceneY * 18}deg) rotateY(${sceneX * 22}deg)`;
  }
  requestAnimationFrame(animateScene);
}

if (!prefersReducedMotion) {
  animateScene();
}
