// ── SKILL DATA ──
const skillData = {
  frontend: {note:'The stuff I use on every project, no exceptions.', items:[
    {name:'HTML5 & CSS3',pct:92},{name:'JavaScript (ES6+)',pct:85},
    {name:'Responsive Design',pct:88},{name:'DOM Manipulation',pct:82},
  ]},
  frameworks: {note:'Mostly picked up because a project specifically needed them.', items:[
    {name:'Leaflet.js',pct:88},{name:'Maps & Location APIs',pct:85},
    {name:'REST APIs',pct:80},{name:'React',pct:72},
  ]},
  tools: {note:'Day-to-day workflow, nothing exotic.', items:[
    {name:'VS Code',pct:95},{name:'Vercel',pct:90},{name:'Git & GitHub',pct:84},
  ]},
  cs: {note:'Still actively sharpening this through practice.', items:[
    {name:'Problem Solving',pct:78},{name:'Data Structures',pct:75},
    {name:'Algorithms',pct:72},{name:'SQL',pct:68},
  ]},
  cloud: {note:'Backed by the AWS Cloud Practitioner cert, applied in small projects so far.', items:[
    {name:'AWS EC2 & S3',pct:70},{name:'Cloud Architecture',pct:68},
    {name:'IAM & Lambda',pct:65},{name:'RDS & CloudFront',pct:62},
  ]},
};

function renderBars(cat) {
  const bars = document.getElementById('skillBars');
  const note = document.getElementById('skillNote');
  const data = skillData[cat];
  bars.innerHTML = data.items.map(s => `
    <div class="skill-bar-item">
      <div class="skill-bar-meta">
        <span class="skill-bar-name">${s.name}</span>
        <span class="skill-bar-pct">${s.pct}%</span>
      </div>
      <div class="skill-bar-track"><div class="skill-bar-fill" data-width="${s.pct}"></div></div>
    </div>
  `).join('');
  note.textContent = data.note;
  requestAnimationFrame(() => {
    bars.querySelectorAll('.skill-bar-fill').forEach(f => { f.style.width = f.dataset.width + '%'; });
  });
}
document.querySelectorAll('.skill-cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.skill-cat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderBars(btn.dataset.cat);
  });
});
renderBars('frontend');

// ── SCROLL / NAV ──
const backTop = document.getElementById('back-top');
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  backTop.classList.toggle('show', window.scrollY > 400);
  updateActiveNav();
});
backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
function updateActiveNav(){
  const secs = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-center a');
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
}

// ── MOBILE MENU ──
const ham = document.getElementById('hamburger');
const mmenu = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mmenu.classList.toggle('open');
  document.body.style.overflow = mmenu.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mm-link').forEach(l => {
  l.addEventListener('click', () => { ham.classList.remove('open'); mmenu.classList.remove('open'); document.body.style.overflow = ''; });
});

// ── SCROLL REVEAL ──
const ro = new IntersectionObserver(entries => {
  entries.forEach((e,i) => {
    if (e.isIntersecting) { setTimeout(()=>e.target.classList.add('up'), i*60); ro.unobserve(e.target); }
  });
}, {threshold:0.1});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => ro.observe(el));

// ── COPY EMAIL ──
const toast = document.getElementById('toast');
document.querySelectorAll('.email-copy').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigator.clipboard.writeText(el.dataset.email).then(() => {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2200);
    });
  });
});

// ── INTRO SEQUENCE: lines appear one after another, then hero copy reveals ──
(function(){
  const seqWrap = document.getElementById('introSequence');
  const heroCopy = document.getElementById('heroCopy');
  const lines = Array.from(document.querySelectorAll('.intro-line'));
  const HOLD_MS = 1500;   // how long each line stays fully visible
  let i = 0;

  function showNext(){
    if (i > 0) lines[i-1].classList.remove('in');
    if (i >= lines.length){
      seqWrap.classList.add('done');
      heroCopy.classList.add('in');
      return;
    }
    const line = lines[i];
    line.classList.remove('out');
    requestAnimationFrame(() => line.classList.add('in'));
    i++;
    setTimeout(() => {
      line.classList.add('out');
      setTimeout(showNext, 420);
    }, HOLD_MS);
  }
  showNext();
})();
