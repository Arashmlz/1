/*
 * TopPhoneDeals — homepage-extra.js
 * v13.0 · Keuzehulp + FAQ-accordeon
 *
 * WAAR HOORT DIT?
 *   WPCode → nieuwe JavaScript-snippet → Site Wide Footer.
 *   Dit is een AANVULLING op je bestaande homepage.js, geen vervanging.
 *   Beide mogen naast elkaar draaien; ze raken elkaars elementen niet.
 *
 * WAAROM EEN APART BESTAND EN GEEN <script> IN HET HTML-BLOK?
 *   Zelfde reden als in je v12.8-notitie: WordPress escapet & binnen
 *   een Custom HTML-blok, waardoor `a && b` verandert in
 *   `a &#038;&#038; b`. Binnen <script> worden entities niet gedecodeerd,
 *   dus dat levert direct een SyntaxError op en het hele blok valt stil.
 *
 * VEILIG SITEWIDE:
 *   Het script stopt onmiddellijk als #tpd-choose niet bestaat, dus op
 *   alle andere pagina's doet het niets.
 */
(function () {
  'use strict';

  /* ───────────────────────────────────────────────────────────────
     1 · MODELLEN
     tier = in welk budget dit toestel NIEUW valt:
       1 = onder $500   2 = $500-900   3 = $900-1300   4 = top-end
     Bij "used or refurbished is fine" gaat elk toestel één tier omlaag
     (minimaal 1) — dat is precies waarom tweedehands kopen zoveel meer
     telefoon voor hetzelfde geld oplevert.

     strengths = waar dit toestel echt in uitblinkt. Bewust beperkt tot
     twee of drie; als alles overal goed in is, zegt de score niets meer.

     size: compact | standard | large
     gen: 'current' = nieuwste generatie, 'previous' = vorige generaties
     ─────────────────────────────────────────────────────────────── */
  var IP = '/iphone-vs-samsung-galaxy-2026-full-comparison/iphone-17-vs-16-vs-15-full-series-comparison-2026/';
  var SG = '/iphone-vs-samsung-galaxy-2026-full-comparison/galaxy-s26-vs-s25-samsung-series-comparison-2026/';

  var MODELS = [
    /* ── Apple · iPhone 17 ── */
    { name: 'iPhone 17 Pro Max', brand: 'apple', tier: 4, size: 'large',    gen: 'current',  strengths: ['camera', 'power', 'battery'], url: IP + 'iphone-17-series/iphone-17-pro-max/', note: 'the most capable iPhone Apple currently sells' },
    { name: 'iPhone 17 Pro',     brand: 'apple', tier: 3, size: 'standard', gen: 'current',  strengths: ['camera', 'power'],            url: IP + 'iphone-17-series/iphone-17-pro/',     note: 'everything the Pro Max does, in a size you can actually hold' },
    { name: 'iPhone 17',         brand: 'apple', tier: 3, size: 'standard', gen: 'current',  strengths: ['simple', 'battery'],          url: IP + 'iphone-17-series/iphone-17/',         note: 'the one most people should buy and quietly never think about again' },
    { name: 'iPhone Air',        brand: 'apple', tier: 3, size: 'standard', gen: 'current',  strengths: ['simple'],                     url: IP + 'iphone-17-series/iphone-air/',        note: 'the thin one — a genuine pleasure to carry, with the trade-offs that implies' },
    { name: 'iPhone 17e',        brand: 'apple', tier: 2, size: 'compact',  gen: 'current',  strengths: ['simple'],                     url: IP + 'iphone-17-series/iphone-17e/',        note: 'the cheapest way into the current generation' },

    /* ── Apple · iPhone 16 ── */
    { name: 'iPhone 16 Pro Max', brand: 'apple', tier: 3, size: 'large',    gen: 'previous', strengths: ['camera', 'power', 'battery'], url: IP + 'iphone-16-series/iphone-16-pro-max/', note: 'last year’s best iPhone, now at a far more sensible price' },
    { name: 'iPhone 16 Pro',     brand: 'apple', tier: 3, size: 'standard', gen: 'previous', strengths: ['camera', 'power'],            url: IP + 'iphone-16-series/iphone-16-pro/',     note: 'a Pro camera system without the current-generation premium' },
    { name: 'iPhone 16 Plus',    brand: 'apple', tier: 2, size: 'large',    gen: 'previous', strengths: ['battery', 'simple'],          url: IP + 'iphone-16-series/iphone-16-plus/',    note: 'big screen, big battery, no Pro price tag' },
    { name: 'iPhone 16',         brand: 'apple', tier: 2, size: 'standard', gen: 'previous', strengths: ['simple'],                     url: IP + 'iphone-16-series/iphone-16/',         note: 'still fast, still supported for years, considerably cheaper' },
    { name: 'iPhone 16e',        brand: 'apple', tier: 2, size: 'compact',  gen: 'previous', strengths: ['simple'],                     url: IP + 'iphone-16-series/iphone-16e/',        note: 'a small, straightforward iPhone at the low end of the range' },

    /* ── Apple · iPhone 15 ── */
    { name: 'iPhone 15 Pro Max', brand: 'apple', tier: 3, size: 'large',    gen: 'previous', strengths: ['camera', 'battery'],          url: IP + 'iphone-15-series/iphone-15-pro-max/', note: 'two generations old and still better than most phones launching today' },
    { name: 'iPhone 15 Pro',     brand: 'apple', tier: 2, size: 'standard', gen: 'previous', strengths: ['camera', 'power'],            url: IP + 'iphone-15-series/iphone-15-pro/',     note: 'arguably the best value in the entire iPhone line-up right now' },
    { name: 'iPhone 15 Plus',    brand: 'apple', tier: 2, size: 'large',    gen: 'previous', strengths: ['battery'],                    url: IP + 'iphone-15-series/iphone-15-plus/',    note: 'the cheapest route to a large iPhone with real battery life' },
    { name: 'iPhone 15',         brand: 'apple', tier: 2, size: 'standard', gen: 'previous', strengths: ['simple'],                     url: IP + 'iphone-15-series/iphone-15/',         note: 'an easy, affordable entry point that still gets updates' },

    /* ── Samsung · Galaxy S26 ── */
    { name: 'Galaxy S26 Ultra',  brand: 'samsung', tier: 4, size: 'large',    gen: 'current',  strengths: ['camera', 'power', 'battery'], url: SG + 'samsung-galaxy-s26-series/galaxy-s26-ultra/', note: 'the most feature-dense phone on this page, S Pen included' },
    { name: 'Galaxy S26+',       brand: 'samsung', tier: 3, size: 'large',    gen: 'current',  strengths: ['battery', 'power'],           url: SG + 'samsung-galaxy-s26-series/galaxy-s26-plus/',  note: 'a big-screen flagship without paying the Ultra tax' },
    { name: 'Galaxy S26',        brand: 'samsung', tier: 3, size: 'compact',  gen: 'current',  strengths: ['power', 'simple'],            url: SG + 'samsung-galaxy-s26-series/galaxy-s26/',       note: 'one of the very few genuinely compact flagships left' },

    /* ── Samsung · Galaxy S25 ── */
    { name: 'Galaxy S25 Ultra',  brand: 'samsung', tier: 3, size: 'large',    gen: 'previous', strengths: ['camera', 'power', 'battery'], url: SG + 'samsung-galaxy-s25-series/galaxy-s25-ultra/', note: 'the value pick of this whole comparison if you buy it used' },
    { name: 'Galaxy S25+',       brand: 'samsung', tier: 2, size: 'large',    gen: 'previous', strengths: ['battery'],                    url: SG + 'samsung-galaxy-s25-series/galaxy-s25-plus/',  note: 'a large, fast-charging Android phone at a mid-range price' },
    { name: 'Galaxy S25',        brand: 'samsung', tier: 2, size: 'compact',  gen: 'previous', strengths: ['power', 'simple'],            url: SG + 'samsung-galaxy-s25-series/galaxy-s25/',       note: 'small, quick, and much cheaper than it was a year ago' },
    { name: 'Galaxy S25 FE',     brand: 'samsung', tier: 1, size: 'standard', gen: 'previous', strengths: ['battery', 'simple'],          url: SG + 'samsung-galaxy-s25-series/galaxy-s25-fe/',    note: 'the most phone you can get for the least money in this line-up' }
  ];

  /* Labels voor de samenvatting onder het resultaat */
  var LABELS = {
    budget:    { low: 'Under $500', mid: '$500 – $900', high: '$900 – $1,300', top: 'No budget cap' },
    eco:       { apple: 'Coming from iPhone', android: 'Coming from Android', open: 'Open to switching', first: 'First smartphone' },
    priority:  { camera: 'Camera first', battery: 'Battery first', power: 'Performance first', simple: 'Keep it simple' },
    size:      { compact: 'Compact', standard: 'Mid-size', large: 'Large screen', any: 'Any size' },
    condition: { 'new': 'New only', open: 'Open to used' }
  };

  /* Zinsdelen waarmee de motivatie wordt opgebouwd */
  var PHRASE = {
    priority: {
      camera:  'the camera matters most to you',
      battery: 'battery life is your priority',
      power:   'you want raw performance',
      simple:  'you want a phone that just works'
    },
    size: {
      compact:  'in something you can use one-handed',
      standard: 'at a normal size',
      large:    'on the biggest screen you can get',
      any:      ''
    },
    eco: {
      apple:   'you are already on iOS',
      android: 'you are already on Android',
      open:    'you are open to either platform',
      first:   'this is your first smartphone'
    }
  };

  var STEPS = ['budget', 'eco', 'priority', 'size', 'condition'];
  var BUDGET_RANK = { low: 1, mid: 2, high: 3, top: 4 };

  /* ───────────────────────────────────────────────────────────────
     2 · SCORING
     Bewust simpel en leesbaar gehouden: als je later een model
     toevoegt of een gewicht wilt bijstellen, moet je dat hier in
     één oogopslag kunnen doen.
     ─────────────────────────────────────────────────────────────── */
  function effectiveTier(model, condition) {
    if (condition === 'open') { return Math.max(1, model.tier - 1); }
    return model.tier;
  }

  function scoreModel(model, a) {
    var score = 0;
    var budget = BUDGET_RANK[a.budget] || 4;
    var tier = effectiveTier(model, a.condition);

    /* Buiten budget = van tafel. Zonder deze harde grens krijgt iemand
       met een klein budget alsnog een toptoestel aanbevolen, en dat is
       precies het soort advies waar niemand iets aan heeft. */
    if (tier > budget) { return -1; }

    /* Beloon het benutten van het budget: wie ruim zit, wil niet het
       goedkoopste toestel voorgeschoteld krijgen. */
    score += 6 - (budget - tier) * 2;

    /* Ecosysteem — veruit het zwaarste signaal. Iemand die van een
       iPhone komt en een Galaxy krijgt aanbevolen, klapt de pagina weg. */
    if (a.eco === 'apple')   { score += (model.brand === 'apple')   ?  9 : -14; }
    if (a.eco === 'android') { score += (model.brand === 'samsung') ?  9 : -14; }
    if (a.eco === 'first')   { score += (model.strengths.indexOf('simple') !== -1) ? 4 : 0; }

    /* Prioriteit */
    if (model.strengths.indexOf(a.priority) !== -1) {
      score += (model.strengths[0] === a.priority) ? 7 : 5;
    }

    /* Formaat */
    if (a.size !== 'any') { score += (model.size === a.size) ? 6 : -3; }

    /* Conditie: nieuw → nieuwste generatie; open voor tweedehands →
       een vorige generatie is dan juist de betere koop. */
    if (a.condition === 'new')  { score += (model.gen === 'current')  ? 4 : -2; }
    if (a.condition === 'open') { score += (model.gen === 'previous') ? 3 :  0; }

    return score;
  }

  function rank(answers) {
    var scored = [];
    for (var i = 0; i < MODELS.length; i++) {
      var s = scoreModel(MODELS[i], answers);
      if (s >= 0) { scored.push({ model: MODELS[i], score: s }); }
    }
    /* Niets binnen budget? Val terug op het goedkoopste dat past bij
       het merk, zodat er altijd een antwoord komt. */
    if (!scored.length) {
      var cheapest = MODELS.slice().sort(function (x, y) { return x.tier - y.tier; });
      return [{ model: cheapest[0], score: 0 }, { model: cheapest[1], score: 0 }];
    }
    scored.sort(function (x, y) { return y.score - x.score; });
    return scored;
  }

  /* De runner-up is pas interessant als hij écht anders is. Een
     ander merk of een ander formaat vertelt de bezoeker iets; het
     op één na hoogste scorende broertje vertelt niets. */
  function pickAlternative(scored) {
    var best = scored[0].model;
    for (var i = 1; i < scored.length; i++) {
      var m = scored[i].model;
      if (m.brand !== best.brand || m.size !== best.size) { return m; }
    }
    return scored.length > 1 ? scored[1].model : null;
  }

  function buildReason(model, a) {
    var bits = [];
    if (PHRASE.priority[a.priority]) { bits.push(PHRASE.priority[a.priority]); }
    if (PHRASE.size[a.size])         { bits.push(PHRASE.size[a.size]); }
    if (PHRASE.eco[a.eco])           { bits.push(PHRASE.eco[a.eco]); }

    var lead;
    if (bits.length > 1) {
      lead = 'You told us ' + bits.slice(0, -1).join(', ') + ' and ' + bits[bits.length - 1] + '.';
    } else if (bits.length === 1) {
      lead = 'You told us ' + bits[0] + '.';
    } else {
      lead = '';
    }

    var tail = ' On that basis we would start with the <strong>' + model.name + '</strong> — ' + model.note + '.';

    if (a.condition === 'open') {
      tail += ' Since you are open to a used or refurbished unit, this lands well inside your budget rather than at the very top of it.';
    }
    return lead + tail;
  }

  /* ───────────────────────────────────────────────────────────────
     3 · KEUZEHULP — flow
     ─────────────────────────────────────────────────────────────── */
  function initChooser() {
    var root = document.getElementById('tpd-choose');
    if (!root) { return; }

    var qs        = Array.prototype.slice.call(root.querySelectorAll('.tpd-q'));
    var resultBox = root.querySelector('[data-choose-result]');
    var stepEl    = root.querySelector('[data-choose-step]');
    var barEl     = root.querySelector('[data-choose-bar]');
    var backBtn   = root.querySelector('[data-choose-back]');
    var restartEl = root.querySelector('[data-choose-restart]');
    var qWrap     = root.querySelector('[data-choose-questions]');

    if (!qs.length || !resultBox) { return; }

    /* Pas hier zet JS de flow aan. Tot dit moment staat alles gewoon
       open en leesbaar, dus zonder JS blijft de sectie zinvol. */
    root.classList.add('tpd-js');

    var answers = {};
    var index = 0;

    function show(i) {
      index = i;
      for (var k = 0; k < qs.length; k++) {
        qs[k].classList.toggle('is-active', k === i);
      }
      if (stepEl) { stepEl.textContent = 'Question ' + (i + 1) + ' of ' + qs.length; }
      if (barEl)  { barEl.style.width = ((i) / qs.length * 100) + '%'; }
      if (backBtn) { backBtn.hidden = (i === 0); }
    }

    function finish() {
      var scored = rank(answers);
      var best = scored[0].model;
      var alt  = pickAlternative(scored);

      root.querySelector('[data-result-name]').textContent = best.name;
      root.querySelector('[data-result-why]').innerHTML = buildReason(best, answers);
      root.querySelector('[data-result-link]').setAttribute('href', best.url);

      var tagBox = root.querySelector('[data-result-tags]');
      tagBox.innerHTML = '';
      for (var s = 0; s < STEPS.length; s++) {
        var key = STEPS[s];
        var label = LABELS[key] && LABELS[key][answers[key]];
        if (!label) { continue; }
        var tag = document.createElement('span');
        tag.className = 'tpd-result-tag';
        tag.textContent = label;
        tagBox.appendChild(tag);
      }

      var altEl = root.querySelector('[data-result-alt]');
      if (alt) {
        altEl.innerHTML = 'Worth a look before you commit: the <a href="' + alt.url + '">' +
                          alt.name + '</a> — ' + alt.note + '.';
      } else {
        altEl.textContent = '';
      }

      if (qWrap) { qWrap.style.display = 'none'; }
      if (backBtn) { backBtn.hidden = true; }
      if (stepEl) { stepEl.textContent = 'Done'; }
      if (barEl)  { barEl.style.width = '100%'; }
      resultBox.classList.add('is-shown');
    }

    function reset() {
      answers = {};
      resultBox.classList.remove('is-shown');
      if (qWrap) { qWrap.style.display = ''; }
      var picked = root.querySelectorAll('.tpd-opt.is-picked');
      for (var p = 0; p < picked.length; p++) { picked[p].classList.remove('is-picked'); }
      show(0);
    }

    root.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.tpd-opt') : null;
      if (!btn || !root.contains(btn)) { return; }

      var q = btn.closest('.tpd-q');
      if (!q) { return; }

      var key = q.getAttribute('data-q');
      answers[key] = btn.getAttribute('data-val');

      var siblings = q.querySelectorAll('.tpd-opt');
      for (var i = 0; i < siblings.length; i++) { siblings[i].classList.remove('is-picked'); }
      btn.classList.add('is-picked');

      /* Korte pauze zodat de bezoeker zijn eigen keuze nog even ziet
         oplichten voordat de volgende vraag binnenschuift. */
      window.setTimeout(function () {
        if (index < qs.length - 1) { show(index + 1); }
        else { finish(); }
      }, 210);
    });

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        if (index > 0) { show(index - 1); }
      });
    }
    if (restartEl) {
      restartEl.addEventListener('click', reset);
    }

    show(0);
  }

  /* ───────────────────────────────────────────────────────────────
     4 · FAQ — één tegelijk open
     <details> werkt ook zonder dit; dit voorkomt alleen dat er zes
     tegelijk openstaan en de sectie meters lang wordt.
     ─────────────────────────────────────────────────────────────── */
  function initFaq() {
    var wrap = document.querySelector('[data-faq]');
    if (!wrap) { return; }
    var items = Array.prototype.slice.call(wrap.querySelectorAll('details'));
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) { return; }
        items.forEach(function (other) {
          if (other !== item) { other.open = false; }
        });
      });
    });
  }

  function boot() {
    initChooser();
    initFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
