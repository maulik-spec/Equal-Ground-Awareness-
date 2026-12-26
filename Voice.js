(() => {
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const menuButton = document.querySelector('.menu-toggle');
 const nav = document.querySelector('#primary-navigation');
 if (menuButton && nav) {
  const closeMenu = () => { menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation'); nav.classList.remove('is-open'); };
  menuButton.addEventListener('click', () => { const open=menuButton.getAttribute('aria-expanded')!=='true'; menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation'); nav.classList.toggle('is-open',open); });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menuButton.contains(e.target))closeMenu()});
  window.addEventListener('resize',()=>{if(innerWidth>760)closeMenu()});
 }
 // Scroll progress gives a subtle sense of movement through the long-form story.
 const progress=document.querySelector('#scroll-progress');
 let scrollFrame=0;
 const updateProgress=()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?scrollY/max*100:0;if(progress)progress.style.width=pct+'%';});};
 window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
 // Reveal sections as they enter the viewport; no motion is forced for reduced-motion users.
 const revealItems=document.querySelectorAll('.mission-layout,.mission-statement,.principle-card,.boys-art,.boys-copy,.coercion-heading,.consent-banner,.coercion-grid article,.consent-panel,.survivor-panel,.support-card,.rights-layout,.research-stamp,.research-section>div:last-child,.action-bottom');
 if(!reduced && 'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(el=>{el.classList.add('reveal');observer.observe(el)});}else revealItems.forEach(el=>el.classList.add('is-visible'));
 // Pointer-responsive tilt: restrained depth, disabled on touch and reduced-motion devices.
 if(!reduced && matchMedia('(pointer:fine)').matches){document.querySelectorAll('[data-tilt]').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg) translateY(-3px)`;});card.addEventListener('pointerleave',()=>{card.style.transform='';});});}
 // Heart scene responds gently to pointer and scroll without taking control of the page.
 const scene=document.querySelector('#heart-scene');const hero=document.querySelector('.hero');let sceneFrame=0;
 if(scene && !reduced && matchMedia('(pointer:fine)').matches){hero.addEventListener('pointermove',e=>{if(sceneFrame)cancelAnimationFrame(sceneFrame);sceneFrame=requestAnimationFrame(()=>{const r=scene.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5;const ny=(e.clientY-r.top)/r.height-.5;scene.style.transform=`rotateY(${(nx*10).toFixed(2)}deg) rotateX(${(-ny*8).toFixed(2)}deg)`;});});hero.addEventListener('pointerleave',()=>{scene.style.transform='';});}
 // Supportive-response learning interaction.
 const lab=document.querySelector('.response-lab');
 if(lab){const feedback=lab.querySelector('.response-feedback');const buttons=lab.querySelectorAll('[data-response]');const answers={
  thank:{kind:'safe',text:'A supportive first response. Thank the child, listen calmly, reassure them they are not in trouble, and connect with trained child-protection professionals. Do not promise secrecy.'},
  blame:{kind:'avoid',text:'Avoid asking why they waited. It can sound like blame. Stay calm, let the child share at their pace, and seek help from trained professionals.'},
  secret:{kind:'avoid',text:'Do not promise secrecy. Explain gently that you may need to involve someone who can help keep them safe. Share information only with appropriate professionals.'}
 };buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const a=answers[button.dataset.response];feedback.dataset.kind=a.kind;feedback.textContent=a.text;}));}
 // Copyable personal commitment; graceful fallback for browsers without Clipboard API.
 const copyButton=document.querySelector('#copy-commitment');
 if(copyButton){const original=copyButton.innerHTML;copyButton.addEventListener('click',async()=>{const commitment='I will listen without ridicule, learn about safeguarding, share verified resources, and help build support that sees every person.';let copied=false;try{await navigator.clipboard.writeText(commitment);copied=true;}catch{const field=document.createElement('textarea');field.value=commitment;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();copied=document.execCommand('copy');field.remove();}copyButton.textContent=copied?'Commitment copied ✓':'Copy unavailable — please select the text';window.setTimeout(()=>copyButton.innerHTML=original,2600);});}
})();

/* Cinematic interaction layer */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.querySelector('#scroll-progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, {passive:true});

  if (!reduce && matchMedia('(pointer:fine)').matches) {
    const scene = document.querySelector('#heart-scene');
    const core = document.querySelector('.heart-core');
    if (scene) {
      scene.addEventListener('pointermove', e => {
        const r = scene.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width-.5;
        const y = (e.clientY-r.top)/r.height-.5;
        scene.style.transform = 'rotateY('+(x*13).toFixed(2)+'deg) rotateX('+(-y*10).toFixed(2)+'deg) scale(1.025)';
        if(core) core.style.transform='translateZ(65px) translateX('+(x*9).toFixed(1)+'px) translateY('+(y*9).toFixed(1)+'px)';
      });
      scene.addEventListener('pointerleave',()=>{
        scene.style.transform=''; if(core) core.style.transform='';
      });
    }
    document.querySelectorAll('[data-tilt],.principle-card,.support-card,.coercion-grid article').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        card.style.transform='perspective(900px) rotateX('+(-y*3.5).toFixed(2)+'deg) rotateY('+(x*4).toFixed(2)+'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
  }
  if (!reduce && 'IntersectionObserver' in window) {
    const targets=document.querySelectorAll('main section:not(.hero),.principle-card,.coercion-grid article,.support-card,.response-lab,.mission-statement');
    targets.forEach((el,i)=>{el.classList.add('js-reveal');el.style.transitionDelay=(i%3)*75+'ms'});
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
    }),{threshold:.1,rootMargin:'0px 0px -35px 0px'});
    targets.forEach(el=>observer.observe(el));
  }
  const hero=document.querySelector('.hero'),heart=document.querySelector('.heart-scene');
  let ticking=false;
  const parallax=()=>{
    if(reduce||!hero||!heart||ticking)return;
    ticking=true;requestAnimationFrame(()=>{
      const r=hero.getBoundingClientRect(),p=Math.max(-1,Math.min(1,-r.top/Math.max(r.height,1)));
      heart.style.setProperty('--scroll-shift',(p*24)+'px');
      heart.style.translate='0 '+(p*18)+'px';
      ticking=false;
    });
  };
  window.addEventListener('scroll',parallax,{passive:true});parallax();
})();


/* Frost Veil — subtle liquid-glass cursor lens */
(() => {
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduce) return;
  const lens = document.querySelector('.frost-veil-cursor');
  if (!lens) return;
  let x = -100, y = -100, tx = x, ty = y, raf = 0;
  const move = e => {
    tx = e.clientX; ty = e.clientY;
    lens.classList.add('is-active');
    if (!raf) raf = requestAnimationFrame(render);
  };
  function render(){
    x += (tx-x)*.22; y += (ty-y)*.22;
    lens.style.transform = 'translate3d('+(x-34)+'px,'+(y-34)+'px,0)';
    if (Math.abs(tx-x)>.2 || Math.abs(ty-y)>.2) raf=requestAnimationFrame(render);
    else raf=0;
  }
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerdown',()=>lens.classList.add('is-pressed'));
  document.addEventListener('pointerup',()=>lens.classList.remove('is-pressed'));
  document.addEventListener('pointerleave',()=>lens.classList.remove('is-active'));
  document.querySelectorAll('a,button,input,textarea,select,[role="button"]').forEach(el=>{
    el.addEventListener('pointerenter',()=>lens.classList.add('is-hovering'));
    el.addEventListener('pointerleave',()=>lens.classList.remove('is-hovering'));
  });
})();
