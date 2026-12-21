(function () {
'use strict';

var ICONS = {
  "cross": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 2.5h4v5h5v4h-5v10h-4v-10H5v-4h5z\"></path></svg>",
  "notes": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 18V5.5l11-2.2V16\"></path><path d=\"M9 9.5l11-2.2\"></path><circle cx=\"6.2\" cy=\"18\" r=\"2.8\"></circle><circle cx=\"17.2\" cy=\"16\" r=\"2.8\"></circle></svg>",
  "gift": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"8\" width=\"18\" height=\"4.5\" rx=\"1\"></rect><path d=\"M4.8 12.5V20a1 1 0 0 0 1 1h12.4a1 1 0 0 0 1-1v-7.5\"></path><path d=\"M12 8v13\"></path><path d=\"M12 8C10.6 5 7.2 3.6 6.6 5.4 6 7.2 9.4 8 12 8z\"></path><path d=\"M12 8c1.4-3 4.8-4.4 5.4-2.6.6 1.8-2.8 2.6-5.4 2.6z\"></path></svg>",
  "tv": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"7\" width=\"19\" height=\"13\" rx=\"2.2\"></rect><path d=\"M8 2.8l4 4.2 4-4.2\"></path><path d=\"M9 23h6\"></path></svg>",
  "person": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"4\"></circle><path d=\"M4 21c0-4.2 3.6-7.2 8-7.2s8 3 8 7.2\"></path></svg>",
  "gingerbread": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"5.3\" r=\"3\"></circle><path d=\"M9.7 8.3H5.6a1.9 1.9 0 0 0 0 3.8H9v2.4l-2.6 4.3a1.9 1.9 0 0 0 3.3 1.9L12 17.3l2.3 3.4a1.9 1.9 0 0 0 3.3-1.9L15 14.5v-2.4h3.4a1.9 1.9 0 0 0 0-3.8h-4.1\"></path><path d=\"M12 11.2v.01M12 14v.01\"></path></svg>",
  "tree": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2.5l4.6 6.2h-2.8l4 5.6h-2.9l3.6 5.2H5.5l3.6-5.2H6.2l4-5.6H7.4z\"></path><path d=\"M12 19.5V22\"></path></svg>"
};

var GAME = window.GAME;
var STORE_KEY = '20-questions-state-' + GAME.id;
var TILTS = ['-1.6deg', '1.2deg', '-0.6deg', '1.5deg', '-1.1deg', '0.8deg'];
var TAPE_TILTS = ['-4deg', '3deg', '-2deg', '5deg', '-3deg', '2deg'];

var BACK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18.5L8.5 12 15 5.5"></path></svg>';
var CROSS_MARK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4l14 13M16 3L4 17" stroke="#B8322A" stroke-width="3.2" stroke-linecap="round" fill="none"></path></svg>';
var EXPAND_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9V3.5H9M15 3.5h5.5V9M20.5 15v5.5H15M9 20.5H3.5V15"></path></svg>';
var COLLAPSE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3.5V9H3.5M20.5 9H15V3.5M15 20.5V15h5.5M3.5 15H9v5.5"></path></svg>';
var SQUIGGLE = '<svg class="squiggle" viewBox="0 0 320 22" aria-hidden="true"><path d="M6 14C40 6 70 17 104 11S170 6 206 12 272 16 314 8" fill="none" stroke="#FFF6E8" stroke-width="5" stroke-linecap="round"></path></svg>';

var NARRATOR = /[?&]fortaeller\b/.test(location.search);
var TV_WINDOW = '20-questions-tv-' + GAME.id;

var state = load();

function fresh() {
  return { view: 'board', cat: 0, round: 0, shown: 0, answer: false, played: {} };
}

function load() {
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && saved.played) return saved;
  } catch (e) { /* ignore */ }
  return fresh();
}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function set(patch) {
  for (var k in patch) state[k] = patch[k];
  save();
  render();
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function icon(kind) {
  var svg = ICONS[kind] || ICONS.cross;
  return svg.replace('<svg ', '<svg width="100%" height="100%" ');
}

function remaining(ci) {
  var out = [];
  for (var i = 0; i < GAME.kategorier[ci].runder.length; i++) {
    if (!state.played[ci + '-' + i]) out.push(i);
  }
  return out;
}

function totalRounds() {
  return GAME.kategorier.reduce(function (n, c) { return n + c.runder.length; }, 0);
}

function markPlayed() {
  var p = Object.assign({}, state.played);
  p[state.cat + '-' + state.round] = true;
  return p;
}

/* ---------- actions ---------- */

var actions = {
  pick: function (ci) {
    var left = remaining(ci);
    if (!left.length) return;
    var ri = left[Math.floor(Math.random() * left.length)];
    set({ view: 'round', cat: ci, round: ri, shown: 0, answer: false });
  },
  next: function () {
    if (state.view !== 'round' || state.answer) return;
    var max = GAME.kategorier[state.cat].runder[state.round].ledetraade.length;
    if (state.shown < max) set({ shown: state.shown + 1 });
  },
  undo: function () {
    if (state.view !== 'round' || state.answer || state.shown === 0) return;
    set({ shown: state.shown - 1 });
  },
  reveal: function () {
    if (state.view !== 'round' || state.answer) return;
    set({ answer: true, played: markPlayed() });
  },
  back: function () {
    if (state.view !== 'round') return;
    var p = (state.shown > 0 || state.answer) ? markPlayed() : state.played;
    set({ view: 'board', played: p, shown: 0, answer: false });
  },
  again: function () {
    if (state.view !== 'round' || !state.answer) return;
    actions.pick(state.cat);
  },
  fullscreen: function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(function () { /* ignore */ });
  },
  openTv: function () {
    window.open(location.pathname, TV_WINDOW, 'popup,width=1280,height=720');
  },
  reset: function () {
    if (window.confirm('Start forfra? Alle runder bliver tilgængelige igen.')) {
      state = fresh();
      save();
      render();
    }
  }
};

/* ---------- views ---------- */

function boardView() {
  var played = Object.keys(state.played).length;
  var cards = GAME.kategorier.map(function (cat, ci) {
    var left = remaining(ci).length;
    var total = cat.runder.length;
    var style = 'style="--tilt:' + TILTS[ci % TILTS.length] + ';--tape-tilt:' + TAPE_TILTS[ci % TAPE_TILTS.length] + '"';
    if (left === 0) {
      return '<div class="card done" ' + style + '>' +
        '<div class="card-name">' + esc(cat.navn) + '</div>' +
        '<div class="done-label">Færdig!</div></div>';
    }
    var marks = '';
    for (var i = 0; i < total; i++) {
      marks += i < left ? '<span class="mark left"></span>' : '<span class="mark used">' + CROSS_MARK + '</span>';
    }
    return '<button type="button" class="card" ' + style + ' data-action="pick" data-cat="' + ci + '" aria-label="' + esc(cat.navn) + ', ' + left + ' af ' + total + ' tilbage">' +
      '<span class="tape' + (ci % 2 ? ' green' : '') + '" aria-hidden="true"></span>' +
      '<span class="card-icon">' + icon(cat.icon) + '</span>' +
      '<span class="card-name">' + esc(cat.navn) + '</span>' +
      '<span class="marks" aria-hidden="true">' + marks + '</span>' +
      '</button>';
  }).join('');


  return document.getElementById('garland').innerHTML +
    '<div class="board-corner">' + fullscreenButton() + '</div>' +
    '<section class="board">' +
      '<div class="title-block">' +
        '<h1 class="title">' + (NARRATOR ? 'Fortæller' : '20 Questions') + '</h1>' + SQUIGGLE +
        '<div class="left-total">' + (totalRounds() - played) + ' af ' + totalRounds() + ' tilbage</div>' +
        (NARRATOR ? '<p class="narrator-hint">Kun til dig. Vælg kategorien her, så følger tv-vinduet med.</p>' +
          '<button type="button" class="btn primary" data-action="openTv">Åbn tv-vinduet</button>' : '') +
      '</div>' +
      '<div class="categories">' + cards + '</div>' +
      '<div class="board-footer"><button type="button" class="link-button" data-action="reset">Nulstil spil</button></div>' +
    '</section>';
}

function fullscreenButton() {
  if (!document.fullscreenEnabled) return '';
  var on = Boolean(document.fullscreenElement);
  var label = on ? 'Afslut fuld skærm' : 'Fuld skærm';
  return '<button type="button" class="fs-toggle" data-action="fullscreen" aria-label="' + label + '" title="' + label + ' (F)">' +
    (on ? COLLAPSE_ICON : EXPAND_ICON) + '</button>';
}

function roundView() {
  var cat = GAME.kategorier[state.cat];
  var rnd = cat.runder[state.round];
  var count = rnd.ledetraade.length;
  var shown = state.answer ? count : state.shown;
  var leftAfter = remaining(state.cat).filter(function (i) { return i !== state.round; }).length;
  var number = cat.runder.length - leftAfter;

  var clues = '';
  for (var i = 0; i < (NARRATOR ? count : shown); i++) {
    var cls = 'clue';
    if (NARRATOR) {
      if (!state.answer && i === state.shown) cls += ' next';
      else if (i >= shown) cls += ' hidden';
    } else if (!state.answer && i === state.shown - 1) {
      cls += ' current';
    }
    clues += '<li class="' + cls + '">' +
      '<span class="num-col"><span class="num">' + (i + 1) + '</span></span>' +
      '<span class="text">' + esc(rnd.ledetraade[i]) + '</span></li>';
  }

  var controls;
  if (!state.answer) {
    controls = '<div class="controls-left">' +
      (state.shown > 0 ? '<button type="button" class="btn" data-action="undo">Fortryd</button>' : '') +
      '<button type="button" class="btn" data-action="reveal">Vis svaret</button></div>' +
      (state.shown < count ? '<button type="button" class="btn primary" data-action="next">' + (state.shown === 0 ? 'Første ledetråd' : 'Næste ledetråd') + '</button>' : '');
  } else {
    controls = '<div class="answer-note"><span class="label">Svaret er:</span><span class="answer">' + esc(rnd.svar) + '</span></div>' +
      (leftAfter > 0 ? '<button type="button" class="btn" data-action="again">Ny fra samme kategori</button>' : '');
  }

  return '<section class="round">' +
    '<div class="round-header">' +
      '<div class="round-title">' +
        '<button type="button" class="back" data-action="back" aria-label="Tilbage">' + BACK_ICON + '</button>' +
        '<span class="round-icon">' + icon(cat.icon) + '</span>' +
        '<h1 class="round-name">' + esc(cat.navn) + '</h1>' +
      '</div>' +
      '<div class="round-meta">' +
        '<div class="round-label">Spørgsmål ' + number + ' af ' + cat.runder.length + '</div>' + fullscreenButton() +
      '</div>' +
    '</div>' +
    (NARRATOR && !state.answer ? '<div class="answer-note narrator-answer"><span class="label">Svaret er:</span><span class="answer">' + esc(rnd.svar) + '</span></div>' : '') +
    '<div class="sheet">' +
      '<span class="tape left" aria-hidden="true"></span><span class="tape green right" aria-hidden="true"></span>' +
      '<ol class="clues" aria-live="polite">' + clues + '</ol>' +
    '</div>' +
    '<div class="controls">' + controls + '</div>' +
  '</section>';
}

function render() {
  document.getElementById('app').innerHTML = state.view === 'round' ? roundView() : boardView();
}

/* ---------- events ---------- */

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-action]');
  if (!el) return;
  var name = el.getAttribute('data-action');
  if (name === 'pick') actions.pick(Number(el.getAttribute('data-cat')));
  else if (actions[name]) actions[name]();
});

document.addEventListener('fullscreenchange', render);

window.addEventListener('storage', function (e) {
  if (e.key !== STORE_KEY) return;
  state = load();
  render();
});

document.addEventListener('keydown', function (e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if ((e.key === 'f' || e.key === 'F') && document.fullscreenEnabled) { e.preventDefault(); actions.fullscreen(); }
});

document.addEventListener('keydown', function (e) {
  if (state.view !== 'round' || e.altKey || e.ctrlKey || e.metaKey) return;
  var key = e.key;
  if (key === ' ' || key === 'ArrowRight' || key === 'PageDown') { e.preventDefault(); actions.next(); }
  else if (key === 'ArrowLeft' || key === 'Backspace' || key === 'PageUp') { e.preventDefault(); actions.undo(); }
  else if (key === 's' || key === 'S') { e.preventDefault(); state.answer ? actions.again() : actions.reveal(); }
  else if (key === 'Escape') { e.preventDefault(); actions.back(); }
});

if (NARRATOR) document.title = 'Fortæller · 20 Questions';
render();
})();
