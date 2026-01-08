/* =====================================================
   DOM READY
===================================================== */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- Hire Me Button ---------------- */
  const hireBtn = document.getElementById("hireBtn");
  const contact = document.getElementById("contact");

  hireBtn?.addEventListener("click", () => {
    contact?.scrollIntoView({ behavior: "smooth" });
  });

  /* ---------------- Mobile Menu ---------------- */
  const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.querySelector(".nav-links");

  menuBtn?.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });

  /* ---------------- Scroll Reveal ---------------- */
  const reveals = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach(el => revealObserver.observe(el));
});

/* =====================================================
   NAVBAR ACTIVE + HERO FADE (ONE SCROLL LISTENER)
===================================================== */
const hero = document.getElementById("hero");
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  /* Hero fade */
  if (scrollY > hero.offsetHeight * 0.6) {
    hero.classList.add("fade-out");
  } else {
    hero.classList.remove("fade-out");
  }
});

/* =====================================================
   THREE.JS HERO BACKGROUND
===================================================== */
const container = document.getElementById("three-container");

if (container && window.THREE) {

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  container.appendChild(renderer.domElement);

  /* Lights */
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  const keyLight = new THREE.PointLight(0x38bdf8, 1.5, 20);
  keyLight.position.set(5, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xf472b6, 1, 15);
  rimLight.position.set(-5, -5, 5);
  scene.add(rimLight);

  /* Geometry */
  const geoMain = new THREE.IcosahedronGeometry(1.2, 1);
  const geoAltA = new THREE.TorusKnotGeometry(0.8, 0.25, 100, 16);
  const geoAltB = new THREE.OctahedronGeometry(1.2);

  const matA = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.25,
    metalness: 0.7,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.4
  });

  const matB = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    roughness: 0.25,
    metalness: 0.7,
    emissive: 0xdb2777,
    emissiveIntensity: 0.4
  });

  const meshA = new THREE.Mesh(geoMain, matA);
  const meshB = new THREE.Mesh(geoMain, matB);

  meshA.position.x = -4;
  meshB.position.x = 4;

  scene.add(meshA, meshB);

  /* Mouse */
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.3;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
  });

  let changed = false;
  const speed = 0.02;

  function animate() {
    requestAnimationFrame(animate);

    meshA.position.x += speed;
    meshB.position.x -= speed;

    meshA.rotation.x += 0.01 + mouseY;
    meshA.rotation.y += 0.01 + mouseX;
    meshB.rotation.x += 0.01 - mouseY;
    meshB.rotation.y -= 0.01 - mouseX;

    const dist = meshA.position.distanceTo(meshB.position);

    if (dist < 1.5 && !changed) {
  meshA.geometry = geoAltA;
  meshB.geometry = geoAltB;

  matA.color.set(0xffffff);
  matB.color.set(0xffffff);

  hero.classList.add("show-photo");
  changed = true;
}

    if (dist >= 1.5 && changed) {
  meshA.geometry = geoMain;
  meshB.geometry = geoMain;

  matA.color.set(0x38bdf8);
  matB.color.set(0xf472b6);

  hero.classList.remove("show-photo");
  changed = false;
}


    if (meshA.position.x > 5) meshA.position.x = -5;
    if (meshB.position.x < -5) meshB.position.x = 5;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* =====================================================
   PROJECT CARD 3D TILT
===================================================== */
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

(function () {
  emailjs.init("_8WA9rHD9zOl9hfJt");
})();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };

  // 1️⃣ Send message to YOU
  emailjs.send(
    "service_u17auda",
    "template_u0i85ih",
    formData
  )
  .then(() => {

    // 2️⃣ Auto-reply to CLIENT (light payload)
    emailjs.send(
      "service_u17auda",
      "template_7v35z2m",
      {
        name: formData.name,
        email: formData.email
      }
    );

    alert("Message sent successfully! I’ll contact you soon 🚀");
    form.reset();

  })
  .catch((error) => {
    console.error(error);
    alert("Something went wrong ❌");
  });
});

