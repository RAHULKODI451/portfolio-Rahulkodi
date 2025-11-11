// Minimal JS: particle background, smooth scroll, contact form handler
// Particle background using <canvas> appended to #particles
(function(){
  // create canvas
  const container = document.getElementById('particles');
  const c = document.createElement('canvas');
  c.style.width='100%'; c.style.height='100%';
  c.width = innerWidth; c.height = innerHeight;
  c.style.position='absolute'; c.style.left='0'; c.style.top='0'; c.style.zIndex='0';
  container.appendChild(c);
  const ctx = c.getContext('2d');
  const particles = [];
  const colors = ['rgba(124,58,237,0.9)','rgba(6,182,212,0.9)','rgba(99,102,241,0.9)'];
  function rand(min,max){return Math.random()*(max-min)+min}
  for(let i=0;i<80;i++){
    particles.push({
      x: Math.random()*c.width,
      y: Math.random()*c.height,
      r: rand(0.6,2.4),
      vx: rand(-0.2,0.6),
      vy: rand(-0.2,0.2),
      c: colors[Math.floor(Math.random()*colors.length)],
      alpha: rand(0.06,0.22)
    });
  }
  function loop(){
    ctx.clearRect(0,0,c.width,c.height);
    for(let p of particles){
      p.x += p.vx; p.y += p.vy;
      if(p.x>c.width+20) p.x=-20;
      if(p.x<-20) p.x=c.width+20;
      if(p.y>c.height+20) p.y=-20;
      if(p.y<-20) p.y=c.height+20;
      ctx.beginPath();
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.alpha;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  window.addEventListener('resize', ()=>{c.width=innerWidth; c.height=innerHeight});
  loop();
})();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const t = document.querySelector(this.getAttribute('href'));
    if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Contact form: simple front-end handler (no backend). Will show a thank-you message.
document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const name = this.name.value || 'there';
  btn.disabled = true; btn.textContent = 'Sending...';
  setTimeout(()=>{
    btn.disabled = false; btn.textContent = 'Send Message';
    alert('Thanks, ' + name + '! This site is static — integrate an API (Formspree, Netlify Forms) to receive messages.');
    this.reset();
  }, 900);
});
