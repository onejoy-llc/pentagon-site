(() => {
  const d = document;
  const root = d.documentElement;
  const body = d.body;
  const page = body.dataset.page || '';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PENT = '50,2 95.65,35.17 78.21,88.83 21.79,88.83 4.35,35.17';
  const STAR = '50,2 78.21,88.83 4.35,35.17 95.65,35.17 21.79,88.83 50,2';
  const pent = (cls) => `<svg viewBox="0 0 100 92" aria-hidden="true"><polygon class="${cls || ''}" points="${PENT}" pathLength="1"/></svg>`;

  const NAV = [
    ['projects', 'プロジェクト', 'Projects', 'projects.html'],
    ['services', 'サービス', 'Services', 'services.html'],
    ['company', 'カンパニー', 'Company', 'company.html'],
    ['vision', 'ビジョン', 'Vision', 'vision.html'],
    ['news', 'ニュース', 'News', 'news.html'],
    ['contact', 'コンタクト', 'Contact', 'contact.html'],
  ];
  const ADDR = '〒810-0003 福岡県福岡市中央区春吉3-21-18 Gest25ビル702号';

  /* ---------- chrome ---------- */
  const logo = `<a class="logo" href="index.html" aria-label="Pentagon ホーム">${pent()}<span>Pentagon</span></a>`;
  body.insertAdjacentHTML('afterbegin', `
<header class="hd">
  ${logo}
  <nav class="gnav" aria-label="メインメニュー">${NAV.map(n => `<a href="${n[3]}"${n[0] === page ? ' class="now" aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav>
  <button class="burger" aria-label="メニューを開く" aria-expanded="false"><i></i><i></i></button>
</header>
<div class="menu" aria-hidden="true">
  <ul>${[['home', 'ホーム', 'Home', 'index.html'], ...NAV].map((n, i) => `<li><a href="${n[3]}" style="--i:${i}">${n[1]}<span>${n[2]}</span></a></li>`).join('')}</ul>
  <p>株式会社Pentagon<br>${ADDR}</p>
</div>`);

  const mq = 'まだ見ぬ<em>表現</em>を、共につくる。';
  body.insertAdjacentHTML('beforeend', `
<footer class="ft">
  <div class="mq" aria-label="まだ見ぬ表現を、共につくる。"><div aria-hidden="true">${mq}</div><div aria-hidden="true">${mq}</div><div aria-hidden="true">${mq}</div></div>
  <div class="ft-c"><a class="go" href="contact.html">ご相談・お問い合わせ<b></b></a></div>
  <div class="ft-g">
    <div>${logo}<p>株式会社Pentagon<br>${ADDR}</p></div>
    <nav class="ft-n" aria-label="フッターメニュー">${NAV.map(n => `<a href="${n[3]}">${n[1]}</a>`).join('')}<a href="privacy.html">プライバシーポリシー</a></nav>
    <p class="cp">© 2024 Pentagon AI Creative Studio</p>
  </div>
</footer>
<div class="gauge" aria-hidden="true"><svg viewBox="-2 -2 104 96"><polygon class="g0" points="${PENT}"/><polygon class="g1" points="${PENT}" pathLength="1"/></svg></div>
<div class="cur" aria-hidden="true">${pent()}</div>`);

  const hd = d.querySelector('.hd');
  const burger = d.querySelector('.burger');
  const menu = d.querySelector('.menu');
  burger.addEventListener('click', () => {
    const o = body.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
    burger.setAttribute('aria-label', o ? 'メニューを閉じる' : 'メニューを開く');
    menu.setAttribute('aria-hidden', !o);
  });

  /* ---------- works ---------- */
  const SITE = window.SITE || {};
  const WK = (SITE.works || []).filter(w => w.pub !== false);
  const CATS = {
    mv: ['ミュージックビデオ', 'Music Video', 'アーティストの世界観を、映像で。'],
    cm: ['CM', 'Commercial', '企業・店舗・サービスのブランドイメージを高めるCM映像。'],
    sns: ['SNS動画', 'Short-form', 'TikTok・Instagram Reels・YouTube Shortsに最適化した縦型ショート動画。'],
  };
  const KAN = ['一', '二', '三', '四', '五'];
  const p2 = (n) => String(n).padStart(2, '0');
  const escH = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const card = (w, n) => {
    const poster = w.p || (w.yt ? `https://i.ytimg.com/vi/${w.yt}/maxresdefault.jpg` : '');
    return `<figure class="wk" data-rv data-i="${WK.indexOf(w)}" tabindex="0" role="button" aria-label="${escH(w.cl + ' ' + w.t)} を再生">
      <div class="wk-m${w.vt ? ' v' : ''}">
        ${poster ? `<img src="${poster}" alt="" loading="lazy">` : (w.v ? `<video class="still" src="${w.v}#t=0.5" muted playsinline preload="metadata"></video>` : '')}
        ${w.pv ? `<video class="pv" data-src="${w.pv}" muted loop playsinline preload="none"></video>` : ''}
        <span class="wk-t">${CATS[w.c][1]}</span><span class="wk-pl">Play</span><span class="wk-n">${p2(n)}</span>
      </div>
      <figcaption><b>${escH(w.cl)}</b><span>${escH(w.t)}</span></figcaption>
    </figure>`;
  };
  d.querySelectorAll('[data-works]').forEach(box => {
    if (box.dataset.works === 'featured') {
      box.innerHTML = WK.filter(w => w.f).map((w, i) => card(w, i + 1)).join('');
      return;
    }
    const keys = Object.keys(CATS).filter(k => WK.some(w => w.c === k));
    box.innerHTML = `<div class="wbar">
        <div class="wtabs" role="tablist"><button class="on" data-f="all">すべて<sup>${p2(WK.length)}</sup></button>${keys.map(k => `<button data-f="${k}">${k === 'sns' ? 'SNS動画' : CATS[k][0]}<sup>${p2(WK.filter(w => w.c === k).length)}</sup></button>`).join('')}</div>
        <p class="wcount" data-rv>${p2(WK.length)}<small>Works</small></p>
      </div>` + keys.map((k, gi) => {
      const list = WK.filter(w => w.c === k);
      const cards = list.map((w, i) => card(w, i + 1)).join('');
      return `<section class="wg" data-g="${k}">
        <div class="sec-h"><span class="n">${KAN[gi]}</span><h2 data-split>${CATS[k][0]}</h2><span class="lat">${CATS[k][1]}</span></div><hr class="rule" data-ln>
        <p class="wg-p" data-rv>${CATS[k][2]}</p>
        ${k === 'sns' ? `<div class="rail-w"><div class="rail">${cards}</div><div class="rail-n"><button aria-label="前へ"></button><button aria-label="次へ"></button></div></div>` : `<div class="wgrid">${cards}</div>`}
      </section>`;
    }).join('');
    box.querySelectorAll('.wtabs button').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('.wtabs button').forEach(x => x.classList.toggle('on', x === b));
      box.querySelectorAll('.wg').forEach(g => { g.hidden = b.dataset.f !== 'all' && g.dataset.g !== b.dataset.f; });
    }));
    box.querySelectorAll('.rail-w').forEach(rw => {
      const rail = rw.querySelector('.rail');
      rw.querySelectorAll('.rail-n button').forEach((b, i) => b.addEventListener('click', () => rail.scrollBy({ left: (i ? 1 : -1) * rail.clientWidth * .7, behavior: RM ? 'auto' : 'smooth' })));
    });
  });
  // youtube thumbnails: fall back when the large one is missing
  d.querySelectorAll('.wk-m img[src*="maxresdefault"]').forEach(img => {
    const fb = () => { if (img.naturalWidth && img.naturalWidth <= 120) img.src = img.src.replace('maxresdefault', 'hqdefault'); };
    img.complete ? fb() : img.addEventListener('load', fb, { once: true });
  });

  /* lightbox */
  let lb = null, lbLast = null;
  const lbPoly = (r) => 'polygon(' + [0, 1, 2, 3, 4].map(k => {
    const a = (-90 + 72 * k) * Math.PI / 180;
    return `calc(50% + ${(r * Math.cos(a)).toFixed(2)}vmax) calc(50% + ${(r * Math.sin(a)).toFixed(2)}vmax)`;
  }).join(',') + ')';
  const closeLb = () => {
    if (!lb || !lb.classList.contains('on')) return;
    const done = () => { lb.classList.remove('on'); lb.querySelector('.lb-f').innerHTML = ''; root.style.overflow = ''; if (lbLast) lbLast.focus({ preventScroll: true }); };
    if (RM) return done();
    lb.animate([{ clipPath: lbPoly(112) }, { clipPath: lbPoly(0) }], { duration: 600, easing: 'cubic-bezier(.76,0,.24,1)' }).onfinish = done;
  };
  const openLb = (w, from) => {
    if (!lb) {
      body.insertAdjacentHTML('beforeend', '<div class="lb" role="dialog" aria-modal="true"><button class="lb-x">Close</button><div class="lb-f"></div><p class="lb-c"></p></div>');
      lb = d.querySelector('.lb');
      lb.addEventListener('click', (e) => { if (!e.target.closest('.lb-f')) closeLb(); });
      addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
    }
    lbLast = from;
    lb.classList.toggle('vt', !!w.vt);
    lb.querySelector('.lb-c').innerHTML = `${escH(w.cl)}<span>${escH(w.t)}</span>`;
    lb.querySelector('.lb-f').innerHTML = w.yt
      ? `<iframe src="https://www.youtube.com/embed/${w.yt}?autoplay=1&rel=0" title="${escH(w.cl + ' ' + w.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
      : `<video src="${w.v}" controls autoplay playsinline${w.p ? ` poster="${w.p}"` : ''}></video>`;
    lb.classList.add('on');
    root.style.overflow = 'hidden';
    lb.querySelector('.lb-x').focus({ preventScroll: true });
    if (!RM) lb.animate([{ clipPath: lbPoly(0) }, { clipPath: lbPoly(112) }], { duration: 800, easing: 'cubic-bezier(.76,0,.24,1)' });
  };
  const hoverOK = matchMedia('(hover: hover) and (pointer: fine)').matches;
  d.querySelectorAll('.wk').forEach(el => {
    const w = WK[+el.dataset.i], v = el.querySelector('video.pv');
    if (v && hoverOK) {
      el.addEventListener('pointerenter', () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => el.classList.add('playing')).catch(() => {}); });
      el.addEventListener('pointerleave', () => { v.pause(); el.classList.remove('playing'); });
    }
    el.addEventListener('click', () => openLb(w, el));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(w, el); } });
  });

  /* ---------- news / company (from data) ---------- */
  const NEWS = (SITE.news || []).filter(n => n.pub !== false).sort((a, b) => (a.date < b.date ? 1 : -1));
  const dot = (dt) => String(dt).replace(/-/g, '.');
  const nrow = (n) => `<a class="nrow" href="news-detail.html?id=${encodeURIComponent(n.id)}" data-rv>
      <time datetime="${escH(n.date)}">${dot(escH(n.date))}</time><span class="c">${escH(n.cat)}</span>
      <h3>${escH(n.title)}</h3><i class="ar"></i>
      <p>${escH(n.excerpt)}</p>
    </a>`;
  d.querySelectorAll('[data-news]').forEach(box => {
    const mode = box.dataset.news;
    if (mode === 'list' || mode === 'latest') {
      const list = mode === 'latest' ? NEWS.slice(0, 3) : NEWS;
      box.innerHTML = list.length ? list.map(nrow).join('') : '<p style="color:var(--mute)">現在、お知らせはありません。</p>';
    } else if (mode === 'detail') {
      const n = NEWS.find(x => x.id === new URLSearchParams(location.search).get('id'));
      if (!n) { location.replace('news.html'); return; }
      d.title = `${n.title}｜株式会社Pentagon`;
      box.innerHTML = `<div class="art-m"><time datetime="${escH(n.date)}">${dot(escH(n.date))}</time><span>${escH(n.cat).toUpperCase()}</span></div>
        <h1 data-split>${escH(n.title)}</h1>
        <div class="tx" data-rv style="--d:.4s">${String(n.body).split(/\n\s*\n/).map(t => `<p>${escH(t).replace(/\n/g, '<br>')}</p>`).join('')}</div>`;
    }
  });
  d.querySelectorAll('[data-company]').forEach(box => {
    box.innerHTML = (SITE.company || []).map(r => `<div data-rv><dt>${escH(r.k)}</dt><dd>${escH(r.v)}</dd><hr class="rule" data-ln></div>`).join('');
  });

  /* ---------- split text ---------- */
  d.querySelectorAll('[data-split]').forEach(el => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const f = d.createDocumentFragment();
          [...c.textContent].forEach(ch => {
            if (!ch.trim()) { f.append(ch); return; }
            const s = d.createElement('span'); s.className = 'ch';
            const k = d.createElement('i'); k.textContent = ch; k.style.setProperty('--i', i++);
            s.append(k); f.append(s);
          });
          c.replaceWith(f);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    };
    el.setAttribute('aria-label', el.textContent.trim());
    walk(el);
  });

  /* page-head figure */
  const ph = d.querySelector('.ph');
  if (ph && !ph.hasAttribute('data-nofig')) {
    ph.insertAdjacentHTML('afterbegin', `<div class="ph-fig" data-io aria-hidden="true"><svg viewBox="-12 -16 124 124">
      <circle class="c" cx="50" cy="50" r="60" pathLength="1"/>
      <polygon class="a" points="${PENT}" pathLength="1"/>
      <polyline class="b" points="${STAR}" pathLength="1"/></svg></div>`);
  }

  /* ---------- in-view ---------- */
  const io = new IntersectionObserver((es) => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  const start = () => d.querySelectorAll('[data-split],[data-rv],[data-ln],[data-io]').forEach(el => io.observe(el));

  /* ---------- veil ---------- */
  const veil = d.querySelector('.veil');
  const poly = (r, rot) => 'polygon(' + [0, 1, 2, 3, 4].map(k => {
    const a = (-90 + rot + 72 * k) * Math.PI / 180;
    return `calc(50% + ${(r * Math.cos(a)).toFixed(2)}vmax) calc(50% + ${(r * Math.sin(a)).toFixed(2)}vmax)`;
  }).join(',') + ')';
  const EASE = 'cubic-bezier(.76,0,.24,1)';
  const openVeil = () => {
    start();
    if (!veil) return;
    if (RM) { veil.style.display = 'none'; return; }
    const a = veil.animate([{ clipPath: poly(112, 0) }, { clipPath: poly(0, 36) }], { duration: 1250, easing: EASE, fill: 'forwards' });
    a.onfinish = () => { veil.classList.add('gone'); veil.style.visibility = 'hidden'; };
  };
  if (veil) {
    veil.innerHTML = pent();
    let first = false;
    try { first = !sessionStorage.getItem('pg'); sessionStorage.setItem('pg', '1'); } catch (e) {}
    requestAnimationFrame(() => veil.classList.add('draw'));
    setTimeout(openVeil, RM ? 0 : (first ? 1500 : 420));
  } else start();

  const leave = (href) => {
    if (!veil || RM) { location.href = href; return; }
    body.classList.remove('open');
    veil.classList.remove('gone', 'draw');
    veil.style.visibility = 'visible';
    veil.getAnimations().forEach(a => a.cancel());
    const a = veil.animate([{ clipPath: poly(0, -36) }, { clipPath: poly(112, 0) }], { duration: 850, easing: EASE, fill: 'forwards' });
    a.onfinish = () => { location.href = href; };
  };
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const h = a.getAttribute('href');
    if (!h || h.startsWith('#') || /^(mailto:|tel:|https?:)/.test(h)) return;
    e.preventDefault();
    leave(h);
  });
  addEventListener('pageshow', (e) => {
    if (e.persisted && veil) { veil.getAnimations().forEach(a => a.cancel()); veil.style.visibility = 'hidden'; veil.classList.add('gone'); start(); }
  });

  /* ---------- scroll: header + gauge ---------- */
  const g1 = d.querySelector('.gauge .g1');
  let ticking = false;
  let ly = scrollY;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    hd.classList.toggle('sc', y > 40);
    if (Math.abs(y - ly) > 6) { hd.classList.toggle('hide', y > ly && y > 240); ly = y; }
    const max = root.scrollHeight - innerHeight;
    g1.style.strokeDashoffset = max > 0 ? 1 - Math.min(1, y / max) : 1;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- cursor follower ---------- */
  const cur = d.querySelector('.cur');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !RM) {
    let tx = 0, ty = 0, x = 0, y = 0, live = false;
    addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!live) { live = true; x = tx; y = ty; cur.classList.add('on'); loop(); }
      cur.classList.toggle('hv', !!e.target.closest('a,button,.yt,.wk,input,textarea,label'));
    }, { passive: true });
    d.addEventListener('mouseleave', () => cur.classList.remove('on'));
    d.addEventListener('mouseenter', () => cur.classList.add('on'));
    const loop = () => {
      x += (tx - x) * .16; y += (ty - y) * .16;
      cur.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      requestAnimationFrame(loop);
    };
  }

  /* ---------- youtube: load on click ---------- */
  d.querySelectorAll('.yt[data-id]').forEach(el => {
    const id = el.dataset.id;
    const img = new Image();
    img.alt = '';
    img.loading = 'lazy';
    const poster = () => {
      img.remove();
      if (el.querySelector('iframe') || el.querySelector('.ps')) return;
      el.insertAdjacentHTML('afterbegin', `<div class="ps"><svg viewBox="0 0 100 92"><polygon points="${PENT}"/><polyline points="${STAR}"/></svg><b>${el.dataset.no || ''}</b></div>`);
    };
    img.onerror = poster;
    img.onload = () => {
      if (img.naturalWidth > 120) return;
      if (!img.dataset.fb) { img.dataset.fb = 1; img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; } else poster();
    };
    img.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
    el.prepend(img);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
    el.addEventListener('click', () => {
      if (el.querySelector('iframe')) return;
      el.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="${el.dataset.title || 'YouTube video player'}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    });
  });

  /* ---------- vision pentagon ---------- */
  const vf = d.querySelector('.vis-fig');
  if (vf) {
    const items = [...d.querySelectorAll('[data-v]')];
    const set = (n) => {
      vf.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('on', +el.dataset.k <= n));
    };
    const vio = new IntersectionObserver((es) => {
      es.forEach(e => { e.target._v = e.isIntersecting; });
      let n = 0;
      items.forEach(it => { if (it._v || it.getBoundingClientRect().top < innerHeight * .5) n = Math.max(n, +it.dataset.v); });
      set(n);
    }, { rootMargin: '-35% 0px -35% 0px' });
    items.forEach(it => vio.observe(it));
  }

  /* ---------- contact (same behaviour as the current site: opens the mail app) ---------- */
  const form = d.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = form.elements;
      if (!f.human.checked || !f.agree.checked) return;
      const btn = form.querySelector('.send');
      btn.disabled = true;
      const subject = encodeURIComponent(`【お問い合わせ】${f.name.value || 'ご担当者様'}`);
      const text = encodeURIComponent(`お名前: ${f.name.value}\nメールアドレス: ${f.email.value}\n\nお問い合わせ内容:\n${f.message.value}`);
      location.href = `mailto:hello@5gon.jp?subject=${subject}&body=${text}`;
      setTimeout(() => { btn.disabled = false; }, 1200);
    });
  }

  /* ---------- hero: dodecahedron ---------- */
  const cv = d.querySelector('.hero canvas');
  if (cv) hero(cv);

  function hero(cv) {
    const ctx = cv.getContext('2d');
    const P = (1 + Math.sqrt(5)) / 2, q = 1 / P;
    const V = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]);
    for (const a of [-1, 1]) for (const b of [-1, 1]) V.push([0, a * q, b * P], [a * q, b * P, 0], [a * P, 0, b * q]);
    const E = [], ADJ = V.map(() => []);
    for (let i = 0; i < 20; i++) for (let j = i + 1; j < 20; j++) {
      const dx = V[i][0] - V[j][0], dy = V[i][1] - V[j][1], dz = V[i][2] - V[j][2];
      if (Math.abs(dx * dx + dy * dy + dz * dz - 4 * q * q) < .01) { E.push([i, j]); ADJ[i].push(j); ADJ[j].push(i); }
    }
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const NRM = [];
    for (const a of [-1, 1]) for (const b of [-1, 1]) NRM.push([0, a, b * P], [a, b * P, 0], [b * P, 0, a]);
    const F = NRM.map(n => {
      const l = Math.hypot(...n), nn = n.map(v => v / l);
      const idx = V.map((v, i) => [dot(v, nn), i]).sort((a, b) => b[0] - a[0]).slice(0, 5).map(a => a[1]);
      const c = [0, 1, 2].map(k => idx.reduce((s, i) => s + V[i][k], 0) / 5);
      const u = [0, 1, 2].map(k => V[idx[0]][k] - c[k]);
      const w = [nn[1] * u[2] - nn[2] * u[1], nn[2] * u[0] - nn[0] * u[2], nn[0] * u[1] - nn[1] * u[0]];
      idx.sort((i, j) => {
        const pi = [0, 1, 2].map(k => V[i][k] - c[k]), pj = [0, 1, 2].map(k => V[j][k] - c[k]);
        return Math.atan2(dot(pi, w), dot(pi, u)) - Math.atan2(dot(pj, w), dot(pj, u));
      });
      return { n: nn, idx };
    });

    let W = 0, H = 0, dpr = 1, mx = 0, my = 0, smx = 0, smy = 0, vis = true, sp = 0;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener('resize', () => { size(); if (RM) draw(0); });
    addEventListener('mousemove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);

    const pulse = { a: 0, b: ADJ[0][0], p: 0 };
    const R = new Array(20);
    let last = 0;

    function draw(ms) {
      const t = ms / 1000, dt = Math.min(.05, t - last); last = t;
      sp = Math.min(1, scrollY / (H || 1));
      smx += (mx - smx) * .04; smy += (my - smy) * .04;
      const wide = W > 800;
      const cx = W * (wide ? .62 : .42), cy = H * (wide ? .45 : .4);
      const S = Math.min(W, H) * (wide ? .2 : .19) * (1 + sp * .9);
      const ry = t * .11 + smx * .9 + sp * 1.4, rx = .42 + Math.sin(t * .07) * .22 + smy * .6;
      const cyy = Math.cos(ry), syy = Math.sin(ry), cxx = Math.cos(rx), sxx = Math.sin(rx);
      const rot = (v) => {
        const x = v[0] * cyy + v[2] * syy, z0 = -v[0] * syy + v[2] * cyy;
        return [x, v[1] * cxx - z0 * sxx, v[1] * sxx + z0 * cxx];
      };
      const pr = (r) => { const k = 5 / (5 - r[2]); return [cx + r[0] * S * k, cy + r[1] * S * k]; };
      const G = 1 - sp * .85;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';

      // instrument ring
      const RR = S * 2.5;
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(236,231,221,${.09 * G})`;
      ctx.beginPath(); ctx.arc(cx, cy, RR, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 90; i++) {
        const a = i / 90 * Math.PI * 2 - t * .035, big = i % 18 === 0;
        const r1 = RR + (big ? -9 : 0), r2 = RR + (big ? 9 : 4);
        ctx.strokeStyle = `rgba(236,231,221,${(big ? .5 : .16) * G})`;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
      }
      // counter-rotating orbit point
      const oa = t * .21;
      ctx.fillStyle = `rgba(185,73,45,${.9 * G})`;
      ctx.beginPath(); ctx.arc(cx + Math.cos(oa) * RR, cy + Math.sin(oa) * RR, 2.2, 0, 7); ctx.fill();

      for (let i = 0; i < 20; i++) R[i] = rot(V[i]);

      // pentagrams breathing on the faces
      F.forEach((f, i) => {
        const nz = rot(f.n)[2];
        const br = Math.pow(.5 + .5 * Math.sin(t * .5 + i * 1.9), 4);
        const al = Math.max(0, nz) * br * .34 * G;
        if (al < .01) return;
        ctx.strokeStyle = `rgba(236,231,221,${al})`;
        ctx.lineWidth = .7;
        ctx.beginPath();
        [0, 2, 4, 1, 3, 0].forEach((k, j) => { const p = pr(R[f.idx[k]]); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
        ctx.stroke();
      });

      // edges
      E.forEach(([i, j]) => {
        const z = (R[i][2] + R[j][2]) / 2, a = pr(R[i]), b = pr(R[j]);
        ctx.strokeStyle = `rgba(236,231,221,${(.1 + .62 * (z + 1.9) / 3.8) * G})`;
        ctx.lineWidth = .6 + .5 * (z + 1.9) / 3.8;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      });
      // vertices
      for (let i = 0; i < 20; i++) {
        const p = pr(R[i]);
        ctx.fillStyle = `rgba(236,231,221,${(.25 + .6 * (R[i][2] + 1.9) / 3.8) * G})`;
        ctx.beginPath(); ctx.arc(p[0], p[1], 1.4, 0, 7); ctx.fill();
      }
      // a single vermilion stroke that travels the edges
      pulse.p += dt * 1.25;
      if (pulse.p >= 1.4) {
        const nx = ADJ[pulse.b].filter(n => n !== pulse.a);
        const n = nx[(Math.random() * nx.length) | 0];
        pulse.a = pulse.b; pulse.b = n; pulse.p = 0;
      }
      const A = R[pulse.a], B = R[pulse.b];
      const h1 = Math.min(1, pulse.p), h0 = Math.max(0, pulse.p - .4);
      if (h0 < 1) {
        const lerp = (k) => pr([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, A[2] + (B[2] - A[2]) * k]);
        const p0 = lerp(h0), p1 = lerp(h1);
        ctx.strokeStyle = `rgba(205,84,52,${G})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      }
    }

    if (RM) { draw(4000); return; }
    const loop = (ms) => { if (vis) draw(ms); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
})();
