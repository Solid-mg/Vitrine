{
  // ===== À REMPLIR DÈS QUE POSSIBLE =====
  // whatsapp : numéro international sans « + » ni espaces (ex. 261XXXXXXXXX). email : adresse professionnelle.
  const CONTACT = { whatsapp: '261325345072', email: 'solid.sass.mg@gmail.com', facebook: '100092325732305' }; // facebook : identifiant ou nom de la page (m.me/…)

  // ===== STATISTIQUES (Umami, sans cookie) =====
  // umami : identifiant du site (Umami > Settings > Websites > Website ID). Vide : aucun suivi.
  const STATS = { umami: 'fa9630e7-90f7-4908-a1f9-506452421e42', domaine: 'solid-mg.github.io' };

  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...enfants) => { const e = Object.assign(document.createElement(tag), props); e.append(...enfants); return e; };
  const ar = (n) => n.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' Ar';

  // ---------- Suivre une vente (même enchaînement que SOLID : vente, facture, livraison, règlement) ----------
  const etapes = () => [
    { t: tr('La vente est enregistrée'), d: tr('Le vendeur choisit le client et les articles.'), b: tr('Enregistrer la vente'), n: tr('La vente existe. Rien n’est encore sorti du dépôt, et la caisse n’a pas bougé.') },
    { t: tr('La facture est créée'), d: tr('Elle reprend la vente, sans nouvelle saisie.'), b: tr('Créer la facture'), n: tr('Le comptable voit aussitôt 820 000 Ar à encaisser.') },
    { t: tr('La livraison est clôturée'), d: tr('Le stock sort au moment où la marchandise part.'), b: tr('Clôturer la livraison'), n: tr('Le magasinier lit 35 bidons, sans refaire le compte.') },
    { t: tr('Le client règle'), d: tr('L’argent entre dans la caisse choisie.'), b: tr('Enregistrer le règlement'), n: tr('La facture est soldée et la caisse est à jour. Chaque service lit la même histoire.') },
  ];
  const lignes = (n) => [
    [tr('Vente'), n >= 1 ? tr('Enregistrée') : tr('Aucune')],
    [tr('Facture'), n >= 4 ? tr('Payée') : n >= 2 ? tr('Validée') : tr('Aucune')],
    [tr('Stock d’huile au dépôt'), (n >= 3 ? 35 : 40) + ' ' + tr('bidons')],
    [tr('Reste à encaisser'), ar(n === 2 || n === 3 ? 820000 : 0)],
    [tr('Caisse magasin'), ar(n >= 4 ? 2070000 : 1250000)],
    [tr('Recopies à la main'), '0'],
  ];
  let pas = 0, avant = lignes(0);
  const COCHE = '<svg viewBox="0 0 14 12" fill="none" stroke="#fff" stroke-width="2.6"><path d="M1 6l4 4 8-9"/></svg>';
  const dessiner = () => {
    const et = etapes();
    $('etapes').replaceChildren(...et.map((e, i) => {
      const rond = el('i'); rond.innerHTML = COCHE;
      return el('li', { className: i < pas ? 'fait' : '' }, rond, el('div', {}, el('b', { textContent: e.t }), el('span', { textContent: e.d })));
    }));
    const l = lignes(pas);
    $('etat').replaceChildren(...l.map(([k, v], i) => el('div', { className: pas && v !== avant[i][1] ? 'neuf' : '' }, el('dt', { textContent: k }), el('dd', { textContent: v }))));
    avant = l;
    $('suivant').textContent = pas < 4 ? et[pas].b : tr('Recommencer');
    $('note').textContent = pas ? et[pas - 1].n : tr('Au départ : 40 bidons en stock et 1 250 000 Ar en caisse.');
  };
  dessiner();

  // Lecture automatique tant que la section est à l'écran ; un clic du visiteur lui rend la main.
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lecture = !calme, visible = false, minuteur = 0;
  const avancer = () => { pas = (pas + 1) % 5; dessiner(); };
  const rythmer = () => {
    clearTimeout(minuteur);
    $('auto').hidden = calme;
    $('auto').textContent = lecture ? tr('Mettre en pause') : tr('Lecture automatique');
    $('etat').setAttribute('aria-live', lecture ? 'off' : 'polite');
    if (lecture && visible) minuteur = setTimeout(() => { avancer(); rythmer(); }, pas === 4 ? 4500 : pas === 0 ? 1500 : 2900);
  };
  $('suivant').addEventListener('click', () => { lecture = false; avancer(); rythmer(); });
  $('auto').addEventListener('click', () => { lecture = !lecture; rythmer(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; rythmer(); }, { threshold: 0.35 }).observe(document.querySelector('.sim'));

  // ---------- Blocs (même dessin que studio/src/solid/Site.tsx), posés un par un ----------
  const U = 150, COS = Math.cos(Math.PI / 6);
  const iso = (x, y, z) => [(x - y) * COS * U, ((x + y) / 2 - z) * U];
  const face = (f, o, ...p) => `<polygon fill="${f}" stroke="${o < 1 ? 'none' : f}" stroke-width="3" opacity="${o}" points="${p.map((q) => iso(...q).map((v) => v.toFixed(1)).join()).join(' ')}"/>`;
  const T = { b: ['#fff', '#dde8f0', '#bfd0de'], c: ['#5cc8ff', '#00a6ff', '#0077c2'], m: ['#1d4a82', '#0b2a52', '#04152e'], v: ['#a5e37c', '#2e9a3b', '#0a6e31'] };
  const bloc = ([x, y, z, c], i) => {
    const [haut, droite, gauche] = T[c]; let f = '';
    for (const k of [0.16, 0.58]) {
      const l = k + 0.26;
      f += face('#fff', 0.26, [x + k, y + 1, z + 0.72], [x + l, y + 1, z + 0.72], [x + l, y + 1, z + 0.34], [x + k, y + 1, z + 0.34]);
      f += face('#fff', 0.4, [x + 1, y + k, z + 0.72], [x + 1, y + l, z + 0.72], [x + 1, y + l, z + 0.34], [x + 1, y + k, z + 0.34]);
    }
    return `<g class="bloc" style="--b:${i}">${face(haut, 1, [x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1])}${face(gauche, 1, [x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x, y + 1, z])}${face(droite, 1, [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x + 1, y, z])}${f}</g>`;
  };
  const tour = [];
  [[4, 3, 2], [3, 3, 1], [2, 1, 1]].forEach((r, y) => r.forEach((n, x) => { for (let z = 0; z < n; z++) tour.push([x, y, z, 'mbcmbvc'[(x * 2 + y * 3 + z * 2) % 7]]); }));
  tour.sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[2] - b[2]);
  const groupes = { 1: [1, [[0, 0, 0, 'b']], 1], 2: [2, [[0, 0, 0, 'm'], [0, 0, 1, 'b'], [1, 0, 0, 'c'], [0, 1, 0, 'b'], [1, 1, 0, 'm']], 2], 3: [3, tour, 4] };
  for (const img of document.querySelectorAll('[data-blocs]')) {
    const [n, liste, h] = groupes[img.dataset.blocs], m = 0.4;
    const l = (n + 2 * m) * COS * U, y0 = -Math.max(h, m) * U - 4;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `${-l} ${y0} ${2 * l} ${(n + m) * U + 4 - y0}`); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = face('#0a8a3c', 0.42, [-m, -m, 0], [n + m, -m, 0], [n + m, n + m, 0], [-m, n + m, 0]) + liste.map(bloc).join('');
    img.replaceWith(svg);
  }

  // ---------- Entrée en scène au défilement ----------
  const entrees = document.querySelectorAll('.tete>*, .activites>article, .duo>div:last-child, .sim, .onglets, #panneau, .roles>div, .perimetre, .faq>*, .contact>*');
  for (const e of entrees) { e.classList.add('attend'); e.style.setProperty('--i', [...e.parentNode.children].indexOf(e) % 4); }
  const vigie = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting) { e.target.classList.add('vu'); vigie.unobserve(e.target); } }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  for (const e of [...entrees, ...document.querySelectorAll('.desordre, .tailles article, .etapes-projet')]) vigie.observe(e);

  // ---------- Écrans ----------
  const ecrans = [
    ['facturation', 'Facturation', 'Total facturé, encaissé, impayé et en retard. Le chiffre d’affaires est suivi mois par mois et client par client.'],
    ['vente', 'Vente directe', 'Toucher un article l’ajoute au panier. Paiement en espèces, Mobile Money ou carte, avec la monnaie à rendre.'],
    ['finance', 'Finance', 'Ce que les clients doivent et l’argent réellement disponible, sur le même écran.'],
    ['caisse', 'Trésorerie', 'Espèces, Mobile Money et banque : un solde par caisse, les entrées et les sorties du jour.'],
    ['livraisons', 'Livraisons', 'Chaque colis avec son destinataire, son lieu et le montant à encaisser à la remise.'],
    ['home', 'Résidence', 'Locataires, logements et badges. Les contrôleurs posés aux portes remontent chaque passage, autorisé ou refusé.'],
    ['cuisine', 'Cuisine', 'Un exemple d’adaptation à un métier : les commandes du restaurant passent de « à préparer » à « remise ».'],
    ['tel', 'Sur téléphone', 'La même vente directe, réorganisée pour un petit écran tactile.'],
  ];
  let courant = 0;
  const choisir = (i, focus) => {
    courant = i;
    const [f, t0, d0] = ecrans[i], t = tr(t0), d = tr(d0);
    [...$('onglets').children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; if (j === i && focus) b.focus(); });
    const img = $('capture');
    img.removeAttribute('width'); img.removeAttribute('height');
    img.src = `img/ecran-${f}.webp`; img.alt = `${tr('Écran SOLID :')} ${t}`;
    for (const e of [img, img.closest('figure').querySelector('figcaption')]) { e.classList.remove('change'); void e.offsetWidth; e.classList.add('change'); }
    $('cap-titre').textContent = t; $('cap-texte').textContent = d;
    $('panneau').setAttribute('aria-labelledby', 'o-' + f);
  };
  $('onglets').append(...ecrans.map(([f, t], i) => {
    const b = el('button', { id: 'o-' + f, type: 'button', textContent: tr(t), onclick: () => choisir(i) });
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'panneau');
    return b;
  }));
  $('onglets').addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault();
    const i = [...$('onglets').children].findIndex((b) => b.tabIndex === 0);
    choisir((i + d + ecrans.length) % ecrans.length, true);
  });
  choisir(0);

  // ---------- Contact : envoi direct par FormSubmit (gratuit, sans compte) vers CONTACT.email ----------
  // Le premier envoi depuis une nouvelle adresse de site demande un clic d'activation, reçu sur CONTACT.email.
  const form = $('formulaire'), bouton = form.querySelector('button'), retour = $('retour');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (bouton.disabled) return;
    const f = new FormData(form);
    const champs = { Nom: f.get('nom'), Entreprise: f.get('entreprise'), email: f.get('email'), Téléphone: f.get('tel') || 'non indiqué', 'Utilisateurs prévus': f.get('taille'), 'Opération à améliorer': f.get('besoin') };
    const sujet = `Demande de démo SOLID : ${champs.Entreprise}`; // lu par l’équipe : toujours en français
    const corps = Object.entries(champs).map(([c, v]) => `${c} : ${v}`).join('\n');

    bouton.disabled = true; bouton.textContent = tr('Envoi en cours…'); retour.textContent = '';
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ ...champs, _subject: sujet, _template: 'table', _captcha: 'false', _honey: f.get('_honey') }),
      });
      const { success } = await r.json();
      if (!r.ok || String(success) !== 'true') throw new Error('refus');
      retour.textContent = tr('Message envoyé, merci. Nous vous répondons par e-mail ou par téléphone.');
      form.reset(); form.dispatchEvent(new Event('envoye'));
    } catch {
      // La saisie reste dans le formulaire ; l'e-mail classique sert de secours.
      retour.replaceChildren(tr('L’envoi n’a pas abouti. Votre message est conservé : réessayez, ou') + ' ', el('a', { href: `mailto:${CONTACT.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`, textContent: tr('envoyez-le par e-mail') }), '.');
    }
    bouton.disabled = false; bouton.textContent = tr('Envoyer ma demande');
  });
  // Liens directs : WhatsApp, Messenger (page Facebook), e-mail
  const wa = CONTACT.whatsapp && { href: `https://wa.me/${CONTACT.whatsapp}`, textContent: 'WhatsApp ' + CONTACT.whatsapp.replace(/^261(\d{2})(\d{2})(\d{3})(\d{2})$/, '0$1 $2 $3 $4') };
  const fb = CONTACT.facebook && { href: `https://m.me/${CONTACT.facebook}`, textContent: 'Messenger', target: '_blank', rel: 'noopener' };
  const ml = CONTACT.email && { href: `mailto:${CONTACT.email}`, textContent: CONTACT.email };
  const liens = (cibles) => cibles.filter(Boolean).flatMap((o, i) => [i ? ' · ' : '', el('a', o.href.startsWith('https') ? { target: '_blank', rel: 'noopener', ...o } : o)]);
  $('coordonnees').append(...liens([wa, fb, ml]));
  const noteDirecte = el('p', { className: 'note' });
  const majContact = () => noteDirecte.replaceChildren(tr('Ou écrivez-nous directement :') + ' ', ...liens([wa && { ...wa, textContent: 'WhatsApp' }, fb]));
  majContact(); form.append(noteDirecte);

  // Bouton WhatsApp toujours visible, avec un premier message prêt
  const icone = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z"/></svg>';
  const waFlottant = wa && el('a', { id: 'wa-flottant', target: '_blank', rel: 'noopener' });
  const majFlottant = () => {
    if (!waFlottant) return;
    waFlottant.href = `${wa.href}?text=${encodeURIComponent(tr('Bonjour, je voudrais une démo de SOLID.'))}`;
    waFlottant.setAttribute('aria-label', tr('Écrire à SOLID sur WhatsApp'));
    waFlottant.innerHTML = icone + '<span>WhatsApp</span>';
  };
  if (waFlottant) { majFlottant(); document.body.append(waFlottant); }

  // ---------- Changement de langue : on redessine ce que le script a construit ----------
  document.addEventListener('langue', () => {
    avant = lignes(pas); dessiner(); rythmer();
    [...$('onglets').children].forEach((b, j) => { b.textContent = tr(ecrans[j][1]); });
    choisir(courant);
    majContact(); majFlottant(); retour.textContent = ''; if (!bouton.disabled) bouton.textContent = tr('Envoyer ma demande');
  });

  // ---------- Statistiques : actions seulement, jamais le contenu du formulaire ----------
  if (STATS.umami && location.hostname === STATS.domaine) {
    const attente = [];
    const suivre = (nom, infos) => (window.umami ? window.umami.track(nom, infos) : attente.push([nom, infos]));
    const script = el('script', { src: 'https://cloud.umami.is/script.js', defer: true });
    script.dataset.websiteId = STATS.umami;
    script.dataset.domains = STATS.domaine;
    script.onload = () => attente.splice(0).forEach((a) => suivre(...a));
    document.head.append(script);
    $('mesure').hidden = false;

    for (const a of document.querySelectorAll('a[href="#contact"]')) a.addEventListener('click', () => suivre('clic-demo', { endroit: a.closest('header') ? 'menu' : a.closest('.hero') ? 'accueil' : 'comptable' }));
    form.addEventListener('envoye', () => suivre('formulaire-envoye'));
    // Contacts directs (WhatsApp, Messenger, e-mail) : le canal et l'endroit, jamais le message
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"], a[href^="https://m.me/"], a[href^="mailto:"]');
      if (!a) return;
      const canal = a.href.startsWith('https://wa.me/') ? 'whatsapp' : a.href.startsWith('https://m.me/') ? 'messenger' : 'email';
      suivre('contact-direct', { canal, endroit: a.id === 'wa-flottant' ? 'bouton' : a.closest('footer') ? 'pied' : 'formulaire' });
    });
    $('suivant').addEventListener('click', () => suivre('vente-essayee'));
    [...$('onglets').children].forEach((b) => b.addEventListener('click', () => suivre('ecran-vu', { ecran: b.textContent })));
    for (const d of document.querySelectorAll('.faq summary')) d.addEventListener('click', () => { if (!d.parentNode.open) suivre('question-ouverte', { question: d.textContent }); });
    // Sections réellement atteintes : « directions » signale l'intérêt des grandes structures.
    const minuteries = new Map(); // comptée après 3 s à l'écran, pas au simple passage
    const lues = new IntersectionObserver((l) => { for (const { target: t, isIntersecting } of l) {
      clearTimeout(minuteries.get(t));
      if (isIntersecting) minuteries.set(t, setTimeout(() => { suivre('section-lue', { section: t.id }); lues.unobserve(t); }, 3000));
    } }, { rootMargin: '-50% 0px -50% 0px' });
    for (const id of ['erp', 'chaine', 'ecrans', 'activites', 'grandir', 'directions', 'demarrer', 'contact']) lues.observe($(id));
  }
}
