/* M.ESNO — interactions du site */
{
const WA = '24162285784';

/* ---------- photos du portfolio ---------- */
// n : nom du fichier dans images/ (et images/t/ pour la miniature), c : univers, t : légende, w/h : taille réelle
const PHOTOS = [
  {n:'mariage-bouquet', c:'Mariage', t:'La mariée', w:1536, h:1024},
  {n:'mariage-couple', c:'Mariage', t:'Les mariés', w:1024, h:1536},
  {n:'portrait-miroir', c:'Portrait', t:'Reflet', w:1067, h:1600},
  {n:'mariage-eglise', c:'Mariage', t:'Recueillement', w:1024, h:1536},
  {n:'anniversaire-gateau', c:'Anniversaire', t:'La bougie', w:1067, h:1600},
  {n:'grossesse-fine-art', c:'Grossesse', t:'Fine art', w:1024, h:1536},
  {n:'mariage-danse', c:'Mariage', t:'La danse', w:1024, h:1536},
  {n:'famille-studio', c:'Famille', t:'En studio', w:1600, h:1067},
  {n:'mode-agbada', c:'Mode', t:'Agbada', w:1097, h:1536},
  {n:'enfant-sourire', c:'Enfants', t:'Éclat de joie', w:1067, h:1600},
  {n:'mariage-sourire', c:'Mariage', t:'Moment spontané', w:1024, h:1536},
  {n:'portrait-duo', c:'Portrait', t:'Duo', w:1536, h:1536},
  {n:'grossesse-famille', c:'Grossesse', t:'En famille', w:1024, h:1536},
  {n:'mariage-alliances', c:'Mariage', t:'Les alliances', w:1536, h:1024},
  {n:'portrait-femme', c:'Portrait', t:'Élégance', w:1024, h:1536},
  {n:'anniversaire-maman', c:'Anniversaire', t:'La fête', w:1229, h:1536},
  {n:'enfant-cadeaux', c:'Enfants', t:'Les cadeaux', w:1195, h:1600},
  {n:'mariage-gateau', c:'Mariage', t:'Le gâteau', w:1024, h:1536},
  {n:'famille-jumeaux', c:'Famille', t:'Ensemble', w:1024, h:1536},
  {n:'portrait-homme', c:'Portrait', t:'Regard', w:1024, h:1536},
  {n:'mariage-discours', c:'Mariage', t:'Le discours', w:1024, h:1536},
  {n:'anniversaire-enfant', c:'Anniversaire', t:'Petit roi', w:952, h:1430},
  {n:'mariage-portrait', c:'Mariage', t:'Portrait des mariés', w:1024, h:1536},
];
const FEATURED = ['mariage-couple','portrait-miroir','grossesse-famille','anniversaire-gateau','famille-studio','mode-agbada','enfant-sourire','mariage-danse','portrait-duo'];
const CATS = ['Tout','Mariage','Portrait','Grossesse','Anniversaire','Enfants','Famille','Mode'];

/* ---------- tarifs (FCFA) ---------- */
const TARIFS = [
  {id:'mariage', name:'Mariage', tag:'Le grand jour, du civil au coutumier.', plans:[
    ['Signature', 500000, ['Civil + coutumier','Jusqu’à 350 photos retouchées HD','Films des cérémonies','3 cadres : Monsieur • Madame • Couple','Album 100 images','Clé USB personnalisée','Priorité de traitement','Séance photo chic avant ou après l’événement']],
    ['Expérience', 750000, ['Civil + coutumier','Jusqu’à 450 photos retouchées HD','Films complets','Teaser cinématographique','3 cadres photos','Album 150 images','Clé USB personnalisée','Priorité de traitement','Séance couple avant ou après']],
    ['Prestige', 850000, ['Civil + coutumier','Jusqu’à 550 photos retouchées HD','Films complets (prises de vues drone)','Teaser cinématographique','5 cadres photos','Album 200 images','Clé USB personnalisée','Priorité de traitement','Séance couple avant ou après']],
  ]},
  {id:'anniversaire-femme', name:'Anniversaire femme', tag:'Célébrer qui vous êtes, en beauté.', note:'Accompagnant : + 5 000 FCFA par personne.', plans:[
    ['Essentiel', 25000, ['15 photos','7 photos retouchées']],
    ['Signature', 45000, ['15 photos','10 photos retouchées','2 tenues','Maquillage inclus','Décoration thématique','Backstage offert']],
    ['Expérience', 70000, ['25 photos','15 photos retouchées','3 tenues','Maquillage inclus','Décoration thématique personnalisée','Backstage offert']],
  ]},
  {id:'anniversaire-homme', name:'Anniversaire homme', tag:'Votre style, votre année.', note:'Accompagnant : + 5 000 FCFA par personne.', plans:[
    ['Essentiel', 20000, ['15 photos','4 photos retouchées','1 tenue']],
    ['Signature', 35000, ['20 photos','7 photos retouchées','2 tenues','Mise en scène / décoration thématique','Backstage offert']],
    ['Expérience', 55000, ['25 photos','10 photos retouchées','3 tenues','Décoration thématique personnalisée','Backstage offert']],
  ]},
  {id:'anniversaire-enfant', name:'Anniversaire enfant', tag:'Grandir, en images.', plans:[
    ['Essentiel', 20000, ['15 photos','4 photos retouchées','1 tenue']],
    ['Signature', 30000, ['20 photos','7 photos retouchées','2 tenues','Décoration thématique','Backstage offert']],
    ['Expérience', 45000, ['25 photos','10 photos retouchées','3 tenues','Décoration thématique personnalisée','Backstage offert']],
  ]},
  {id:'solo', name:'Solo', tag:'Vous, tout simplement.', plans:[
    ['Essentiel', 20000, ['20 photos','4 photos retouchées']],
    ['Signature', 30000, ['20 photos','8 photos retouchées','Backstage offert']],
    ['Premium', 40000, ['25 photos','12 photos retouchées','2 tenues','Décoration','Backstage offert']],
  ]},
  {id:'couple', name:'Couple', tag:'Deux regards, une histoire.', plans:[
    ['Essentiel', 25000, ['15 photos','5 photos retouchées']],
    ['Signature', 45000, ['20 photos','8 photos retouchées','2 tenues','Maquillage inclus','Backstage offert']],
    ['Premium', 60000, ['25 photos','12 photos retouchées','2 à 3 tenues','Maquillage inclus','Décoration','Backstage offert']],
  ]},
  {id:'grossesse', name:'Grossesse', tag:'L’attente, en douceur.', plans:[
    ['Essentiel', 25000, ['15 photos','5 photos retouchées']],
    ['Signature', 50000, ['20 photos','8 photos retouchées','2 tenues','Maquillage inclus','Backstage offert']],
    ['Premium', 65000, ['25 photos','12 photos retouchées','3 tenues','Maquillage inclus','Décoration','Backstage offert']],
  ]},
  {id:'famille', name:'Famille', tag:'Ceux qui comptent, réunis.', plans:[
    ['Essentiel', 25000, ['20 photos','5 photos retouchées']],
    ['Signature', 35000, ['25 photos','10 photos retouchées','Backstage offert']],
    ['Premium', 55000, ['30 photos','15 photos retouchées','2 tenues','Décoration','Backstage offert']],
  ]},
];

const $ = id => document.getElementById(id);
const fcfa = n => n.toLocaleString('fr-FR').replace(/[\s\u00a0\u202f]/g, '\u202f');
const thumbSize = p => p.w >= p.h ? [800, Math.round(800 * p.h / p.w)] : [Math.round(800 * p.w / p.h), 800];
const byName = Object.fromEntries(PHOTOS.map(p => [p.n, p]));

/* ---------- mosaïques ---------- */
const tile = (p, i) => {
  const [w, h] = thumbSize(p);
  return `<button class="tile settle" type="button" data-i="${i}" aria-label="Agrandir : ${p.c}, ${p.t}"><img src="images/t/${p.n}.jpg" alt="${p.c} — ${p.t}" width="${w}" height="${h}" loading="lazy" decoding="async"><span>${p.c} · ${p.t}</span></button>`;
};
let gridList = PHOTOS;
const previewList = PHOTOS.slice(0, 12);
$('preview').innerHTML = previewList.map(tile).join('');
const drawGrid = cat => {
  gridList = cat === 'Tout' ? PHOTOS : PHOTOS.filter(p => p.c === cat);
  $('grid').innerHTML = gridList.map(tile).join('');
  $('filters').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat));
};
$('filters').innerHTML = CATS.map(c => `<button class="chip" type="button" data-c="${c}" aria-pressed="false">${c}</button>`).join('');
$('filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) drawGrid(b.dataset.c); });
drawGrid('Tout');

/* ---------- carrousel ---------- */
const featured = FEATURED.map(n => byName[n]);
$('rail').innerHTML = featured.map((p, i) => `<figure class="slide"><button type="button" data-i="${i}" aria-label="Agrandir : ${p.c}, ${p.t}"><div class="ph settle"><img src="images/t/${p.n}.jpg" alt="${p.c} — ${p.t}" loading="lazy" decoding="async"></div></button><p>${p.c} · ${p.t}</p></figure>`).join('');
const step = dir => { const r = $('rail'); const s = r.querySelector('.slide'); r.scrollBy({left: dir * (s ? s.getBoundingClientRect().width + 20 : r.clientWidth * .8), behavior: 'smooth'}); };
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
$('rail').addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });

/* ---------- visionneuse ---------- */
let lbList = [], lbI = 0, lbFrom = null;
const lbShow = () => {
  const p = lbList[lbI];
  const img = $('lbImg');
  img.src = `images/${p.n}.jpg`; img.alt = `${p.c} — ${p.t}`;
  img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  $('lbCap').textContent = `${p.c} · ${p.t} — ${lbI + 1} / ${lbList.length}`;
};
const lbOpen = (list, i) => { lbList = list; lbI = i; lbFrom = document.activeElement; $('lb').hidden = false; document.body.style.overflow = 'hidden'; lbShow(); $('lbX').focus(); };
const lbClose = () => { $('lb').hidden = true; document.body.style.overflow = ''; lbFrom?.focus?.(); };
const lbMove = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); };
$('lbX').addEventListener('click', lbClose);
$('lbP').addEventListener('click', () => lbMove(-1));
$('lbN').addEventListener('click', () => lbMove(1));
$('lb').addEventListener('click', e => { if (e.target === $('lb') || e.target.tagName === 'FIGURE') lbClose(); });
let x0 = null;
$('lb').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
$('lb').addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbMove(dx < 0 ? 1 : -1); x0 = null; });
const opener = (box, list) => box.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) lbOpen(list(), +b.dataset.i); });
opener($('preview'), () => previewList);
opener($('grid'), () => gridList);
opener($('rail'), () => featured);

/* ---------- tarifs ---------- */
const plan = ([name, price, items], i) => `<div class="plan${i === 1 ? ' mid' : ''}"><h4>${name}</h4><p class="price">${fcfa(price)}<small>FCFA</small></p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
$('offers').innerHTML = TARIFS.map(o => `<article class="offer" id="t-${o.id}"><header><h3>${o.name}</h3><p>${o.tag}</p></header><div class="plans">${o.plans.map(plan).join('')}</div>${o.note ? `<p class="note">${o.note}</p>` : ''}</article>`).join('');
$('jump').innerHTML = TARIFS.map(o => `<button class="chip" type="button" data-t="${o.id}">${o.name}</button>`).join('');
const goOffer = id => requestAnimationFrame(() => $('t-' + id)?.scrollIntoView({behavior: 'smooth'}));
$('jump').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) goOffer(b.dataset.t); });
$('univ').innerHTML = TARIFS.map(o => `<a href="#tarifs" data-t="${o.id}"><b>${o.name}</b><span>À partir de ${fcfa(o.plans[0][1])} FCFA</span><em aria-hidden="true">→</em></a>`).join('');
let pendingOffer = null;
$('univ').addEventListener('click', e => { const a = e.target.closest('[data-t]'); if (a) { pendingOffer = a.dataset.t; } });

/* ---------- formulaire → WhatsApp ---------- */
$('seance').innerHTML = '<option value="">Choisir…</option>' + TARIFS.map(o => `<option>${o.name}</option>`).join('') + '<option>Autre (mode, lookbook…)</option>';
const frDate = s => { const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; };
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData($('form')));
  const ok = d.prenom.trim() && d.nom.trim() && d.tel.trim() && d.seance;
  $('err').hidden = !!ok;
  if (!ok) return;
  const lines = [
    'Bonjour M.ESNO, je souhaite réserver une séance.',
    `Nom : ${d.prenom.trim()} ${d.nom.trim()}`,
    `Téléphone : ${d.tel.trim()}`,
    d.email.trim() && `Email : ${d.email.trim()}`,
    `Séance : ${d.seance}`,
    d.date && `Date souhaitée : ${frDate(d.date)}`,
    d.lieu.trim() && `Lieu : ${d.lieu.trim()}`,
    d.message.trim() && `Message : ${d.message.trim()}`,
  ].filter(Boolean).join('\n');
  $('recap').textContent = lines;
  $('wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(lines)}`;
  $('sent').hidden = false;
  $('sent').scrollIntoView({behavior: 'smooth', block: 'nearest'});
});
$('wa').addEventListener('click', () => setTimeout(() => { $('form').reset(); $('sent').hidden = true; }, 400));

/* ---------- menu ---------- */
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  $('burger').setAttribute('aria-expanded', open);
  $('burger').setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
};
$('burger').addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

/* ---------- navigation entre les vues (#accueil, #philosophie, #portfolio, #tarifs) ---------- */
const VIEWS = ['accueil', 'philosophie', 'portfolio', 'tarifs'];
let current = null;
const show = v => {
  if (v === current) return;
  current = v;
  document.querySelectorAll('.view').forEach(el => { el.hidden = el.dataset.view !== v; });
  document.querySelectorAll('.menu a, footer nav a').forEach(a => { if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = v === 'accueil' ? 'M.ESNO Photographie' : `${v[0].toUpperCase() + v.slice(1)} — M.ESNO Photographie`;
};
const route = () => {
  const h = location.hash.slice(1);
  if (h === 'contact') { if (!current) show('accueil'); requestAnimationFrame(() => $('contact').scrollIntoView({behavior: 'smooth'})); return; }
  show(VIEWS.includes(h) ? h : 'accueil');
  if (pendingOffer && current === 'tarifs') { goOffer(pendingOffer); pendingOffer = null; }
  else { const r = document.documentElement; r.style.scrollBehavior = 'auto'; scrollTo(0, 0); r.style.scrollBehavior = ''; }
};
// les liens « Contact / Réserver » descendent vers le formulaire sans changer de page
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-contact]');
  if (!a) return;
  e.preventDefault(); setMenu(false);
  if (!current) show('accueil');
  $('contact').scrollIntoView({behavior: 'smooth'});
  setTimeout(() => $('prenom').focus({preventScroll: true}), 700);
});
addEventListener('hashchange', route);
route();

/* ---------- divers ---------- */
const head = $('top');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 8), {passive: true});
addEventListener('keydown', e => {
  if (!$('lb').hidden) { if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight') lbMove(1); if (e.key === 'ArrowLeft') lbMove(-1); return; }
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
});
// export Markdown (aperçu Claude) : la liste complète des formules
addEventListener('claude:export', e => e.detail?.setRows?.('#offers', TARIFS.flatMap(o => o.plans.map(([f, p, it]) => ({Univers: o.name, Formule: f, Prix: fcfa(p) + ' FCFA', Contenu: it.join(' ; ')})))));
}
