(() => {
  'use strict';

  /* ===== إعدادات تقدر تعدلها ===== */
  const START_DATE = new Date(2026, 10, 4, 0, 0, 0); // 4 نوفمبر 2026 (الشهور بتبدأ من 0)
  // كلمة السر: love (بأي حروف كبيرة أو صغيرة). الكلمتين التانيين لو الكيبورد كان عربي بالغلط.
  const PASSWORDS = ['love'];

  const TRACKS = [
    { title: 'يا أنا يا لأ',     artist: 'عمرو دياب',  src: 'music/track1.mp3' },
    { title: 'كلمة',             artist: 'رامي صبري',  src: 'music/track2.mp3' },
    { title: 'ولا عاش ولا كان',  artist: 'توليت',      src: 'music/track3.mp3' },
    { title: 'ساعات',            artist: 'محمد سعيد',  src: 'music/track4.mp3' },
    { title: 'مع الأيام',        artist: 'رامي صبري',  src: 'music/track5.mp3' },
    { title: 'مش جديد',          artist: 'عمرو دياب',  src: 'music/track6.mp3' }
  ];

  const REASONS = {
    laugh: 'ضحكتك بالنسبالي إدمان، كل ما أشوفها بحبك أكتر ونفسي أفضل طول عمري السبب فيها ❤️',
    voice: 'صوتك بالنسبالي أحلى حاجة ممكن أسمعها، ولو خيروني بين كل الأصوات هختار صوتك كل مرة 🎶',
    look: 'إنتِ بالنسبالي أجمل بنت في الدنيا، ومهما شوفت جمال حواليّا عيني مش هتشوف غيرك ❤️',
    hair: 'شعرك بيجنني، وكل مرة بشوفك بحس إنك حلوة بطريقة بتخليني مش عارف أبطل أبصلك ✨',
    height: 'طولك ده حكاية لوحده، وكل ما أتخيلك قدامي بحس إني نفسي أفضّل جنبك ومبعدش عنك 🤍',
    kindness: 'قلبك ده نفسي أحافظ عليه من كل حاجة تزعلُه، ونفسي أكون دايماً سبب فرحته مش زعلُه 🥹',
    gentle: 'رقتك بتخليني أحبك بطريقة مختلفة، نفسي أفضّل أعاملك بالحنية اللي تستاهليها طول عمري 🌸',
    hands: 'نفسي إيدك تفضل في إيدي، ونفضل نمشي سوا مهما الدنيا أخدتنا فين 🤲❤️',
    eyes: 'عيونك دي أنا ممكن أفضل أتأملها بالساعات، وكل مرة أحس إني بحبك من أول وجديد 👀',
    shy: 'كسوفك بيخليني أقع في حبك أكتر، وبتأكد كل مرة إنك أجمل بنت شوفتها في حياتي 🙈',
    features: 'ملامحك بقت أجمل صورة في خيالي، وكل ما أغمض عيني بتيجي صورتك في بالي 💗',
    talk: 'أنا بحب أرغي معاكي في أي حاجة وكل حاجة، وحتى لو مفيش كلام وجودك لوحده بالنسبالي كفاية ❤️'
  };

  const $ = (id) => document.getElementById(id);

  /* ===== سماء الليل (الخلفية) ===== */
  const sky = $('sky');
  const ctx = sky.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [], shooting = null, nextShoot = 0, W = 0, H = 0, running = true;

  function resizeSky() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    sky.width = W * dpr; sky.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((W * H) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.3 + .3, p: Math.random() * Math.PI * 2, s: Math.random() * .02 + .005
    }));
    drawSky(0);
  }

  function drawSky(t) {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const a = reduceMotion ? .7 : .45 + .45 * Math.sin(s.p + t * s.s * .06);
      ctx.globalAlpha = Math.max(.1, a);
      ctx.fillStyle = '#fff6e6';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
    }
    if (shooting) {
      const sh = shooting, k = (t - sh.t0) / 900;
      if (k >= 1) { shooting = null; }
      else {
        const x = sh.x + sh.dx * k, y = sh.y + sh.dy * k;
        const g = ctx.createLinearGradient(x, y, x - sh.dx * .18, y - sh.dy * .18);
        g.addColorStop(0, 'rgba(255,240,220,' + (1 - k) + ')'); g.addColorStop(1, 'rgba(255,240,220,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - sh.dx * .18, y - sh.dy * .18); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    if (!running) return;
    if (!shooting && t > nextShoot) {
      shooting = { x: Math.random() * W * .6 + W * .3, y: Math.random() * H * .3, dx: -W * .35, dy: H * .22, t0: t };
      nextShoot = t + 7000 + Math.random() * 6000;
    }
    drawSky(t);
    requestAnimationFrame(loop);
  }

  resizeSky();
  window.addEventListener('resize', resizeSky);
  if (!reduceMotion) {
    requestAnimationFrame((t) => { nextShoot = t + 4000; loop(t); });
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(loop);
    });
  }

  /* ===== المقدمة -> القفل ===== */
  function swap(from, to, after) {
    from.classList.add('leaving');
    setTimeout(() => {
      from.hidden = true;
      to.hidden = false;
      window.scrollTo(0, 0);
      if (after) after();
    }, 600);
  }

  $('introBtn').addEventListener('click', () => {
    swap($('intro'), $('lock'), () => $('password').focus({ preventScroll: true }));
  });

  /* ===== كلمة السر ===== */
  const form = $('passwordForm');
  const input = $('password');
  const errorEl = $('error');
  let unlocked = false;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (unlocked) return;
    const entered = input.value.trim().toLowerCase().replace(/\s+/g, '');
    if (PASSWORDS.includes(entered)) {
      unlocked = true;
      errorEl.textContent = '';
      swap($('lock'), $('main'), startCounter);
    } else {
      errorEl.textContent = 'مش دي كلمة السر 😁 بصي على التلميح اللي تحت';
      input.value = '';
      input.focus();
      form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
    }
  });

  /* ===== العداد + كوكبة الأيام ===== */
  const pad = (n) => String(n).padStart(2, '0');
  let lastStarCount = -1;

  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  function drawConstellation(n) {
    const svg = $('constellation');
    const W = 600, H = 230, padX = 40;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? .5 : i / (n - 1);
      pts.push([
        W - padX - t * (W - padX * 2),                       // القصة بتبدأ من اليمين
        H / 2 - 8 + Math.sin(i * .62) * 42 + (rnd(i) - .5) * 34
      ]);
    }
    const small = n > 90 ? 2 : 3;
    let out = '<polyline points="' + pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') +
      '" fill="none" stroke="rgba(167,155,214,.35)" stroke-width="1"/>';
    pts.forEach((p, i) => {
      const last = i === n - 1, first = i === 0 && n > 1;
      if (last) {
        out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="rgba(246,217,143,.18)"/>' +
               '<circle class="today-star" cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#f6d98f"/>';
      } else {
        out += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (first ? 5 : small) +
               '" fill="' + (first ? '#f2a6b3' : '#fff6e6') + '"/>';
      }
    });
    const f = pts[0], l = pts[n - 1];
    const clampX = (x) => Math.max(58, Math.min(W - 58, x));
    if (n > 1) {
      out += '<text class="sky-label" x="' + clampX(f[0]) + '" y="' + (H - 4) + '" text-anchor="middle">4 نوفمبر</text>';
    }
    out += '<text class="sky-label" x="' + clampX(l[0]) + '" y="' + (H - 4) + '" text-anchor="middle">النهاردة</text>';
    svg.innerHTML = out;
  }

  function updateCounter() {
    const diff = Date.now() - START_DATE.getTime();
    if (diff < 0) {
      $('days').textContent = '0';
      $('hours').textContent = $('minutes').textContent = $('seconds').textContent = '00';
      $('counterNote').textContent = 'العداد هيبدأ يوم 4 نوفمبر 2026 ❤️';
      if (lastStarCount !== 1) { lastStarCount = 1; drawConstellation(1); }
      return;
    }
    const total = Math.floor(diff / 1000);
    const days = Math.floor(total / 86400);
    $('days').textContent = days;
    $('hours').textContent = pad(Math.floor((total % 86400) / 3600));
    $('minutes').textContent = pad(Math.floor((total % 3600) / 60));
    $('seconds').textContent = pad(total % 60);
    $('counterNote').textContent = 'كل نجمة يوم من أول كلامنا، والنجمة الدهبي هي النهاردة';
    const n = days + 1;
    if (n !== lastStarCount) { lastStarCount = n; drawConstellation(n); }
  }

  /* ===== العد التنازلي ليوم التقدّم ===== */
  const PROPOSAL_DATE = new Date(2027, 6, 7, 0, 0, 0); // 7 يوليو 2027

  function updateCountdown() {
    const left = PROPOSAL_DATE.getTime() - Date.now();
    const done = left <= 0;
    const total = done ? 0 : Math.floor(left / 1000);
    $('cdDays').textContent = Math.floor(total / 86400);
    $('cdHours').textContent = pad(Math.floor((total % 86400) / 3600));
    $('cdMinutes').textContent = pad(Math.floor((total % 3600) / 60));
    $('cdSeconds').textContent = pad(total % 60);

    const span = PROPOSAL_DATE.getTime() - START_DATE.getTime();
    const pct = done ? 100 : Math.max(0, Math.min(100, ((Date.now() - START_DATE.getTime()) / span) * 100));
    $('journeyFill').style.width = pct + '%';
    $('journeyHeart').style.insetInlineStart = pct + '%';
    $('journeyBar').setAttribute('aria-valuenow', String(Math.round(pct)));
    $('journeyNote').textContent = done
      ? 'النهاردة هو اليوم 💍❤️'
      : 'قطعنا ' + Math.floor(pct) + '% من الطريق، وكل يوم بيقرّبنا أكتر ❤️';
  }

  function tick() { updateCounter(); updateCountdown(); }

  function startCounter() {
    tick();
    setInterval(tick, 1000);
  }

  /* ===== الصور (عرض كبير) ===== */
  const box = $('lightbox'), boxImg = $('lightboxImg');
  document.querySelectorAll('.photo').forEach((btn) => {
    btn.addEventListener('click', () => {
      boxImg.src = btn.dataset.full;
      boxImg.alt = btn.querySelector('img').alt;
      if (typeof box.showModal === 'function') box.showModal(); else box.setAttribute('open', '');
    });
  });
  $('lightboxClose').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box || e.target === boxImg) box.close(); });

  /* ===== فتح وقفل الرسايل ===== */
  function toggleReveal(btn, panel, openText, closeText) {
    btn.addEventListener('click', () => {
      const open = !panel.classList.contains('open');
      panel.classList.toggle('open', open);
      panel.setAttribute('aria-hidden', String(!open));
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? closeText : openText;
    });
  }
  toggleReveal($('surpriseBtn'), $('surprise'), 'افتحي رسالة صغيرة تانية 🎁', 'اقفلي الرسالة ♡');
  // الرسالة الأخيرة بتتفتح مرة واحدة وتفضل مفتوحة، والزرار بيختفي
  $('finalBtn').addEventListener('click', () => {
    const panel = $('finalReveal');
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    $('finalBtn').hidden = true;
    panel.setAttribute('tabindex', '-1');
    panel.focus({ preventScroll: true });
    setTimeout(() => panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }), 250);
  });

  /* ===== الأسباب ===== */
  const reasonCard = $('reasonMessage');
  const chips = document.querySelectorAll('.chip');
  chips.forEach((chip) => {
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      reasonCard.hidden = false;
      reasonCard.style.animation = 'none'; void reasonCard.offsetWidth; reasonCard.style.animation = '';
      reasonCard.textContent = REASONS[chip.dataset.reason] || 'في تفاصيل كتير حلوة فيكي ❤️';
    });
  });

  /* ===== مشغل الأغاني ===== */
  const audio = $('audioPlayer'), player = $('musicPlayer'), notice = $('audioNotice');
  const playBtn = $('playPause'), seek = $('seekBar'), list = $('songList');
  let current = -1;

  TRACKS.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = '<button class="song" type="button"><span class="song-icon" aria-hidden="true">♫</span>' +
      '<span class="song-info"><strong></strong><small></small></span><span class="song-state" aria-hidden="true">▶</span></button>';
    li.querySelector('strong').textContent = t.title;
    li.querySelector('small').textContent = t.artist;
    li.querySelector('button').addEventListener('click', () => (i === current ? togglePlay() : load(i, true)));
    list.appendChild(li);
  });

  const fmt = (s) => (Number.isFinite(s) ? Math.floor(s / 60) + ':' + pad(Math.floor(s % 60)) : '0:00');

  function setPlaying(on) {
    player.classList.toggle('playing', on);
    playBtn.textContent = on ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل');
    list.querySelectorAll('.song').forEach((b, i) => {
      b.querySelector('.song-state').textContent = i === current ? (on ? '❚❚' : '▶') : '▶';
    });
  }

  function play() {
    notice.hidden = true;
    return audio.play().then(() => setPlaying(true)).catch(() => { notice.hidden = false; setPlaying(false); });
  }
  function togglePlay() {
    if (current < 0) return load(0, true);
    if (audio.paused) play(); else { audio.pause(); setPlaying(false); }
  }

  function load(i, autoplay) {
    current = (i + TRACKS.length) % TRACKS.length;
    const t = TRACKS[current];
    audio.src = t.src;
    audio.load();
    $('playingTitle').textContent = t.title;
    $('playingArtist').textContent = t.artist;
    seek.value = 0; $('currentTime').textContent = '0:00'; $('duration').textContent = '0:00';
    list.querySelectorAll('.song').forEach((b, k) => b.setAttribute('aria-current', String(k === current)));
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist });
    }
    if (autoplay) play(); else setPlaying(false);
  }

  playBtn.addEventListener('click', togglePlay);
  $('nextBtn').addEventListener('click', () => load(current < 0 ? 0 : current + 1, true));
  $('prevBtn').addEventListener('click', () => {
    if (current >= 0 && audio.currentTime > 3) audio.currentTime = 0;
    else load(current < 0 ? 0 : current - 1, true);
  });

  audio.addEventListener('loadedmetadata', () => { $('duration').textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 1000;
    $('currentTime').textContent = fmt(audio.currentTime);
  });
  seek.addEventListener('input', () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = (seek.value / 1000) * audio.duration;
  });
  audio.addEventListener('ended', () => load(current + 1, true));
  audio.addEventListener('error', () => { if (audio.getAttribute('src')) { notice.hidden = false; setPlaying(false); } });
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('play', () => setPlaying(true));

  // الفيديو والأغاني ما يشتغلوش مع بعض
  const video = $('togetherVideo');
  video.addEventListener('play', () => { if (!audio.paused) audio.pause(); });
  audio.addEventListener('play', () => { if (!video.paused) video.pause(); });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('nexttrack', () => load(current + 1, true));
      navigator.mediaSession.setActionHandler('previoustrack', () => load(current - 1, true));
    } catch (e) { /* مش مدعوم */ }
  }
})();
