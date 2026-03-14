(function(){
  const $ = (sel, el=document) => el.querySelector(sel);
  const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));

  const { services, pricing, masters, reviews, telegram } = window.COMPOT || {};

  // Header nav toggle
  const nav = $('.site-nav');
  const navToggle = $('.nav-toggle');
  if (navToggle){
    navToggle.addEventListener('click', ()=>{
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    // Close on link click (mobile)
    $$('.nav-list a').forEach(a => a.addEventListener('click', ()=>{
      if (nav.classList.contains('open')){
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
      }
    }));
  }

  // Year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Telegram links unify
  const tgLinks = ['#tgHero','#tgMasters','#tgBotBtn','#tgLink'].map(id=>$(id)).filter(Boolean);
  tgLinks.forEach(a => a.href = telegram?.botUrl || '#');
  // Auto-swap logo if high-res provided
  const brandLogo = $('.brand-logo');
  const brandWrap = $('.brand');
  if (brandLogo){
    const trySwap = (src)=>{
      const img = new Image();
      img.onload = ()=>{ brandLogo.src = src; brandWrap?.setAttribute('data-full-logo','1'); };
      img.onerror = ()=>{};
      img.src = src;
    };
    trySwap('assets/img/logo-full.webp');
    trySwap('assets/img/logo-full.png');
  }
  const telLink = $('#telLink');
  if (telLink && telLink.textContent.includes('000')) telLink.textContent = '+7 (___) ___‑__‑__';

  // Counters (fake dynamic)
  const statMasters = $('#statMasters');
  const statRating = $('#statRating');
  const statJobs = $('#statJobs');
  if (statMasters){ setTimeout(()=> statMasters.textContent = `${masters.items.length}+`, 300); }
  if (statRating){ setTimeout(()=> statRating.textContent = '4.95', 450); }
  if (statJobs){ setTimeout(()=> statJobs.textContent = '15k', 600); }

  // Services render
  const servicesGrid = $('#servicesGrid');
  if (servicesGrid){
    servicesGrid.innerHTML = services.map(s => `
      <article class="service">
        <div class="service-ico">${s.icon}</div>
        <div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      </article>
    `).join('');
  }

  // Pricing controls
  const catSel = $('#categorySelect');
  const devSel = $('#deviceSelect');
  const priceSearch = $('#priceSearch');
  const priceTable = $('#priceTable tbody');

  function fillSelect(select, items){
    select.innerHTML = `<option value="">Все</option>` + items.map(i => `<option value="${i.id}">${i.name}</option>`).join('');
  }
  function renderPrices(){
    const c = catSel?.value || '';
    const d = devSel?.value || '';
    const q = (priceSearch?.value || '').toLowerCase().trim();
    const filtered = pricing.items.filter(item =>
      (!c || item.category === c) && (!d || item.device === d) &&
      (!q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q))
    );
    priceTable.innerHTML = filtered.map(i => `
      <tr>
        <td>${i.name}</td>
        <td class="muted">${i.desc}</td>
        <td class="th-right">${i.price === 0 ? '<span style="color:var(--ok);font-weight:700">бесплатно</span>' : i.price.toLocaleString('ru-RU')}</td>
      </tr>
    `).join('');
  }
  if (catSel && devSel && priceTable){
    fillSelect(catSel, pricing.categories);
    fillSelect(devSel, pricing.devices);
    [catSel, devSel].forEach(s => s.addEventListener('change', renderPrices));
    priceSearch?.addEventListener('input', renderPrices);
    renderPrices();
  }

  // Masters render + filters
  const districtSel = $('#districtSelect');
  const skillSel = $('#skillSelect');
  const mastersGrid = $('#mastersGrid');
  if (districtSel && skillSel && mastersGrid){
    function unique(arr){ return Array.from(new Set(arr)); }
    const dds = unique(masters.items.map(m => m.district)).sort();
    const sks = unique(masters.items.flatMap(m => m.skills)).sort();
    districtSel.innerHTML = `<option value="">Все районы</option>` + dds.map(d => `<option>${d}</option>`).join('');
    skillSel.innerHTML = `<option value="">Все специализации</option>` + sks.map(s => `<option>${s}</option>`).join('');

    function renderMasters(){
      const d = districtSel.value;
      const s = skillSel.value;
      const data = masters.items.filter(m => (!d || m.district === d) && (!s || m.skills.includes(s)));
      mastersGrid.innerHTML = data.map(m => `
        <article class="master">
          <div class="master-top">
            <div class="avatar">${m.name[0]}</div>
            <div>
              <div class="name" style="font-weight:700">${m.name}</div>
              <div class="micro">${m.district} • <span class="rating">★ ${m.rating.toFixed(2)}</span> • ${m.jobs} работ</div>
            </div>
          </div>
          <div class="master-meta">
            ${m.skills.map(s => `<span class="tag">${s}</span>`).join(' ')}
          </div>
          <p style="margin:.6rem 0 0;color:var(--muted)">${m.bio}</p>
        </article>
      `).join('');
    }
    [districtSel, skillSel].forEach(s => s.addEventListener('change', renderMasters));
    renderMasters();
  }

  // Reviews render
  const reviewsGrid = $('#reviewsGrid');
  if (reviewsGrid){
    reviewsGrid.innerHTML = reviews.slice(0,6).map(r => `
      <article class="review">
        <div class="name">${r.name}</div>
        <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
        <p class="text">${r.text}</p>
      </article>
    `).join('');
  }

  // Accordion
  $$('.acc-item').forEach(item => {
    const btn = $('.acc-title', item);
    const body = $('.acc-body', item);
    btn.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      body.style.display = open ? 'block' : 'none';
    });
  });

  // Scroll animations
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  $$('[data-animate]').forEach(el => io.observe(el));

  // Booking modal
  const bookingModal = $('#bookingModal');
  const openers = ['#openBooking','#openBooking2','#openBookingHeader'].map(id=>$(id)).filter(Boolean);
  const closer = $('#closeBooking');
  const overlay = $('.modal-backdrop');
  function openModal(){ bookingModal.setAttribute('aria-hidden','false'); }
  function closeModal(){ bookingModal.setAttribute('aria-hidden','true'); }
  openers.forEach(b => b.addEventListener('click', openModal));
  closer?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', closeModal);

  // Booking form -> compose message -> open Telegram
  const bookingForm = $('#bookingForm');
  const toast = $('#toast');
  const openBotFromForm = $('#openBotFromForm');
  function showToast(text){
    toast.textContent = text; toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), 2200);
  }
  function composeMessage(data){
    const lines = [
      `Заявка с сайта CompotPC`,
      `Имя: ${data.name}`,
      `Телефон: ${data.phone}`,
      data.address ? `Адрес/район: ${data.address}` : null,
      data.device ? `Устройство: ${data.device}` : null,
      `Проблема: ${data.problem}`
    ].filter(Boolean);
    return lines.join('\n');
  }
  function copyToClipboard(text){
    try{ navigator.clipboard.writeText(text); showToast('Заявка скопирована'); }
    catch{ showToast('Скопируйте заявку вручную'); }
  }
  function openTelegram(){ window.open(telegram?.botUrl || telegram?.chatUrl || '#', '_blank'); }

  bookingForm?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData.entries());
    const msg = composeMessage(data);
    copyToClipboard(msg);
    openTelegram();
    closeModal();
  });
  openBotFromForm?.addEventListener('click', openTelegram);

  // Copy bot handle button
  const copyBot = $('#copyBot');
  copyBot?.addEventListener('click', () => {
    navigator.clipboard.writeText(telegram?.botHandle || '@compotpc');
    showToast('Ник бота скопирован');
  });
})();


