// ── 1. FLOATING PARTICLE BACKGROUND ───────────────────────────────────────────
(function () {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  const COUNT  = 55;
  let particles = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x:     rand(0, canvas.width),
      y:     rand(0, canvas.height),
      r:     rand(1, 2.5),
      dx:    rand(-0.4, 0.4),
      dy:    rand(-0.4, 0.4),
      alpha: rand(0.2, 0.6)
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connecting lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255,255,255,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth   = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Move and draw each particle
    particles.forEach(function (p) {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height)  p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
})();


// ── 2. TYPEWRITER EFFECT ──────────────────────────────────────────────────────
(function () {
  const fullText = "B.Sc. Computer Science (In View)  \u00b7  Software Engineer  \u00b7  Cybersecurity Enthusiast";
  const el       = document.getElementById('typing-text');
  let index      = 0;

  // Delay start until the hero name has finished fading in (~1.4s)
  setTimeout(function type() {
    if (index < fullText.length) {
      el.innerHTML = fullText.slice(0, index + 1) + '<span class="cursor"></span>';
      index++;
      setTimeout(type, 40);
    } else {
      // Remove the cursor 2 seconds after typing finishes
      setTimeout(function () {
        el.innerHTML = fullText;
      }, 2000);
    }
  }, 1400);
})();


// ── 3. SCROLL REVEAL ──────────────────────────────────────────────────────────
(function () {
  const items = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Stop watching once revealed
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (el) {
    observer.observe(el);
  });
})();
