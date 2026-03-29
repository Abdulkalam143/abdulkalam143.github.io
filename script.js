document.addEventListener("DOMContentLoaded", () => {

  // ================== TYPING EFFECT ==================
  const text = ["Frontend Developer", "MERN Stack Enthusiast", "UI Designer"];
  let i = 0, j = 0;
  let isDeleting = false;

  function type() {
    const el = document.getElementById("typing");
    if (!el) return;

    let current = text[i];

    if (!isDeleting) {
      el.innerHTML = current.substring(0, j++);
    } else {
      el.innerHTML = current.substring(0, j--);
    }

    if (j === current.length) isDeleting = true;
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
  }

  type();

  // ================== SCROLL ANIMATION ==================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade').forEach(el => {
    observer.observe(el);
  });

  // ================== SCROLL PROGRESS BAR ==================
  window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrolled = (scrollTop / scrollHeight) * 100;

    const bar = document.getElementById("progress-bar");
    if (bar) {
      bar.style.width = scrolled + "%";
    }
  });

  // ================== CURSOR GLOW ==================
  if (window.innerWidth > 768) {
  const cursor = document.querySelector(".cursor");

  document.addEventListener("mousemove", (e) => {
    if (cursor) {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    }
  });
}
  // ================== PARTICLE BACKGROUND ==================
  const canvas = document.getElementById("bg");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let particles = [];

    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
        dx: (Math.random() - 0.5),
        dy: (Math.random() - 0.5)
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      requestAnimationFrame(draw);
    }

    draw();
  }

});