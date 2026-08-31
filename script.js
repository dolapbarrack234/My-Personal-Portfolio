// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu after clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the current section's nav link while scrolling
const sections = document.querySelectorAll('section[id], header[id]');
const navAnchors = document.querySelectorAll('#nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => observer.observe(section));

// ---- Typewriter effect in hero terminal ----
const terminalBody = document.getElementById('terminal-body');
const lines = [
  { type: 'cmd', prompt: 'mubarak@dev ~ % ', text: 'whoami' },
  { type: 'out', text: 'Frontend developer · Lagos, Nigeria' },
  { type: 'cmd', prompt: 'mubarak@dev ~ % ', text: 'stack --list' },
  { type: 'out', text: 'HTML · CSS · JavaScript · Vue' },
];

function typeLine(lineEl, text, speed, onDone) {
  let i = 0;
  const span = document.createElement('span');
  lineEl.appendChild(span);
  const interval = setInterval(() => {
    span.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (onDone) onDone();
    }
  }, speed);
}

function runTerminal() {
  terminalBody.innerHTML = '';
  let idx = 0;

  function nextLine() {
    if (idx >= lines.length) {
      const promptLine = document.createElement('div');
      promptLine.innerHTML = `<span class="prompt">mubarak@dev</span> ~ % <span class="cursor"></span>`;
      terminalBody.appendChild(promptLine);
      return;
    }
    const line = lines[idx];
    const div = document.createElement('div');
    if (line.type === 'cmd') {
      div.innerHTML = `<span class="prompt">mubarak@dev</span> ~ % `;
      terminalBody.appendChild(div);
      const cmdSpan = document.createElement('span');
      cmdSpan.className = 'cmd';
      div.appendChild(cmdSpan);
      let i = 0;
      const interval = setInterval(() => {
        cmdSpan.textContent += line.text[i];
        i++;
        if (i >= line.text.length) {
          clearInterval(interval);
          idx++;
          setTimeout(nextLine, 250);
        }
      }, 55);
    } else {
      div.className = 'out';
      terminalBody.appendChild(div);
      div.textContent = line.text;
      idx++;
      setTimeout(nextLine, 350);
    }
  }
  nextLine();
}

if (terminalBody) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    terminalBody.innerHTML = `
      <div><span class="prompt">mubarak@dev</span> ~ % <span class="cmd">whoami</span></div>
      <div class="out">Frontend developer · Lagos, Nigeria</div>
      <div><span class="prompt">mubarak@dev</span> ~ % <span class="cmd">stack --list</span></div>
      <div class="out">HTML · CSS · JavaScript · Vue</div>
      <div><span class="prompt">mubarak@dev</span> ~ % <span class="cursor"></span></div>`;
  } else {
    runTerminal();
  }
}

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ---- Skill bar fill on reveal ----
const skillBars = document.querySelectorAll('.skill-pill .bar i');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const w = el.getAttribute('data-width');
      el.style.setProperty('--fill', w + '%');
      el.classList.add('filled');
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
skillBars.forEach(bar => barObserver.observe(bar));

// ---- Project card tilt on mouse move ----
const cards = document.querySelectorAll('.project-card');
cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateX = ((y - midY) / midY) * -6;
    const rotateY = ((x - midX) / midX) * 6;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
  });
});