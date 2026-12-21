(function () {
'use strict';

var ICONS = {
 "cross": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M19.3 4.3L28.7 4.3M27.8 3.8L28.2 15.7M27.2 15.2L39.3 15.2M38.2 13.8L38.8 23.8M39.8 22.7L26.8 23.3M27.8 22.2L28.2 44.8M29.3 43.3L18.7 43.3M19.8 44.8L20.2 21.7M21.2 23.2L8.3 23.2M9.2 23.8L9.8 13.8M8.8 14.7L20.8 15.3M19.8 16.2L20.2 3.8\"></path></svg>",
 "notes": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18.4 35.2C18 39 10 40.6 9.4 37 8.8 33.6 15.6 31.4 18.2 34.6M36.4 31.2C36 35 28 36.6 27.4 33 26.8 29.6 33.6 27.4 36.2 30.6M18.4 36L18.6 11.4M36.4 32L36.6 7.4M17.6 12.2L37.4 7.6M17.8 17.4L37.2 12.8\"></path></svg>",
 "gift": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 16.2L43 15.8M42.4 15L42.6 24.6M43.2 24.2L5.2 24.4M5.8 25.2L5.6 15.4M9.2 24.6L8.8 42.4M8 42L40 42.3M39.4 43L39.2 24.4M24 15.5L24.2 43M24 16C20.5 9.5 13.5 6.5 12.2 10.4 11 14.2 17.5 16.4 24.6 15.8M24 16C27.6 9.4 34.4 6.6 35.8 10.4 37 14 30.5 16.2 23.4 15.9\"></path></svg>",
 "tv": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.2 14.3L43.8 14.3M42.8 13.7L43.2 40.8M44.3 40.2L3.7 40.2M4.7 40.9L5.3 13.2\"></path><path d=\"M9.5 19.3L32.5 19.3M31.8 19L32.2 35.5M33 35.2L9 35.2M9.7 35.6L10.3 18.5\"></path><path d=\"M15.6 4.8L24.4 13.6M32.4 4.6L23.8 13.8M17.4 45.6L30.8 45.2\"></path><circle cx=\"37.6\" cy=\"23\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"37.6\" cy=\"30.5\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle></svg>",
 "person": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M30.6 12.4C31.6 18.4 27.4 22.2 22.8 21.8 18 21.4 15.8 16.8 17.2 12.4 18.6 8 23.6 6.8 27.4 8.6 29.8 9.8 30.8 11.4 31.2 13.6M8.4 43.2C8.6 33 15.6 27.2 24 27 32.6 27.2 39.4 33 39.6 43.4M7.4 42.8L40.6 43.1\"></path></svg>",
 "gingerbread": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g transform=\"translate(-3.4 -2.6) scale(1.14)\"><path d=\"M27.6 10.6C27.8 14.6 24.6 16.8 22 16.4 19.2 16 17.6 13.2 18.2 10.4 18.8 7.4 21.8 5.6 24.6 6.2 26.8 6.8 28 8.4 28 10.8\"></path><path d=\"M19.6 17H11.4C8.8 17 8.8 24.4 11.4 24.2H18V29L12.8 37.6C11.2 40.8 15.4 43.6 17.4 41L24 34.8 30.6 41C32.6 43.6 36.8 40.8 35.2 37.6L30 29V24.2H36.6C39.2 24.4 39.2 17 36.6 17H28.2M27.4 16.6L28.6 17.4\"></path><path d=\"M11.6 20.6l1.2-1.2 1.2 1.2 1.2-1.2M32.8 20.6l1.2-1.2 1.2 1.2 1.2-1.2M21.6 13.2C22.6 14.2 24.4 14.2 25.4 13.2\" stroke-width=\"1.6\"></path><circle cx=\"24\" cy=\"22.4\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"24\" cy=\"28\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"21.4\" cy=\"10.2\" r=\"1\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"25.6\" cy=\"10.2\" r=\"1\" fill=\"currentColor\" stroke=\"none\"></circle></g></svg>",
 "tree": "<svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M24 3.5L33.5 16.2M33.8 15.6L27.8 16M28 15.6L37.6 28.4M38 28L31 28.2M30.6 27.6L41.4 40.4M42 40L6 40.2M6.6 40.6L17.2 27.8M17.8 28.2L10.6 28M10.2 28.4L20.4 15.8M20.8 16.2L14.4 16M14 16.4L24.4 3.2M21.6 40.4L21.4 45.2 26.8 45 26.6 40.4\"></path><circle cx=\"25\" cy=\"20\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"20.5\" cy=\"31\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"30\" cy=\"35\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle></svg>"
};

var GAME = window.GAME;
var STORE_KEY = '20-questions-state-' + GAME.id;
var TILTS = ['-1.6deg', '1.2deg', '-0.6deg', '1.5deg', '-1.1deg', '0.8deg'];
var TAPE_TILTS = ['-4deg', '3deg', '-2deg', '5deg', '-3deg', '2deg'];

var BACK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.4 4.8L8.2 12.4M8.6 11.4L15.8 19.2"></path></svg>';
var LEFT_MARK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10.4 2.6C15 2.4 17.9 5.6 17.7 10.2 17.5 14.8 14.3 17.9 9.7 17.7 5.2 17.5 2.2 14.4 2.4 9.9 2.6 5.6 5.3 2.7 9.2 2.4" fill="none" stroke="#2B1D12" stroke-width="2.4" stroke-linecap="round"></path></svg>';
var USED_MARK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.2 8.2L9.6 3.4 3.6 12.4 14.2 3.8 4.4 15.4 16.8 6.2 7.2 17.2 17.6 10.4 11.2 17.6 16.4 14" fill="none" stroke="#4A4540" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10.4 2.6C15 2.4 17.9 5.6 17.7 10.2 17.5 14.8 14.3 17.9 9.7 17.7 5.2 17.5 2.2 14.4 2.4 9.9 2.6 5.6 5.3 2.7 9.2 2.4" fill="none" stroke="#2B1D12" stroke-width="2.4" stroke-linecap="round"></path></svg>';
var EXPAND_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 9.6L3.6 3.2M2.8 3.6L9.4 3.4M14.6 3.6L21.2 3.4M20.6 2.8L20.8 9.4M20.6 14.6L20.8 21.2M21.2 20.6L14.6 20.8M9.4 20.6L2.8 20.8M3.4 21.2L3.2 14.6"></path></svg>';
var COLLAPSE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.2 3L9 9.4M9.6 9L3.2 9.2M14.8 3.2L15 9.4M14.4 9.2L20.8 9M20.8 15L14.4 14.8M15 14.4L14.8 20.8M9.2 20.8L9 14.6M9.6 15L3.2 14.8"></path></svg>';
var BOW = '<svg class="bow" viewBox="0 0 260 140" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="#B8322A" stroke-width="7"><path d="M130 64C104 22 44 4 30 36 18 66 76 82 130 64Z"></path><path d="M130 64C156 22 216 4 230 36 242 66 184 82 130 64Z"></path><path d="M126 70C114 92 102 112 92 132"></path><path d="M134 70C146 92 158 112 170 130"></path></g><g stroke="#FFF7EC" stroke-width="7" stroke-dasharray="4 7"><path d="M130 64C104 22 44 4 30 36 18 66 76 82 130 64Z"></path><path d="M130 64C156 22 216 4 230 36 242 66 184 82 130 64Z"></path><path d="M126 70C114 92 102 112 92 132"></path><path d="M134 70C146 92 158 112 170 130"></path></g></g><g stroke="#2F5D3A" stroke-width="3" stroke-linecap="round"><path d="M130 60L96 36M112 48L104 38M112 48L100 52M104 42L98 32M104 42L92 44"></path><path d="M130 60L170 40M150 50L158 40M150 50L162 54M160 45L166 34M160 45L172 48"></path></g><circle cx="122" cy="62" r="7" fill="#B8322A"></circle><circle cx="136" cy="60" r="7" fill="#C9473C"></circle><circle cx="129" cy="72" r="7" fill="#9E2A22"></circle><circle cx="120" cy="60" r="2" fill="#FFFFFF" opacity="0.6"></circle><circle cx="134" cy="58" r="2" fill="#FFFFFF" opacity="0.6"></circle></svg>';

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
  return (svg.replace('<svg ', '<svg width="100%" height="100%" '));
}

function remaining(ci) {
  var out = [];
  for (var i = 0; i < GAME.kategorier[ci].runder.length; i++) {
    if (!state.played[ci + '-' + i]) out.push(i);
  }
  return out;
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
  var cards = GAME.kategorier.map(function (cat, ci) {
    var left = remaining(ci).length;
    var total = cat.runder.length;
    var style = 'style="--tilt:' + TILTS[ci % TILTS.length] + ';--tape-tilt:' + TAPE_TILTS[ci % TAPE_TILTS.length] + '"';
    if (left === 0) {
      return '<div class="card done" ' + style + '>' +
        '<div class="card-name">' + esc(cat.navn) + '</div>' + '</div>';
    }
    var marks = '';
    for (var i = 0; i < total; i++) {
      marks += i < left ? '<span class="mark left">' + LEFT_MARK + '</span>' : '<span class="mark used">' + USED_MARK + '</span>';
    }
    return '<button type="button" class="card" ' + style + ' data-action="pick" data-cat="' + ci + '" aria-label="' + esc(cat.navn) + ', ' + left + ' af ' + total + ' tilbage">' +
      '<span class="tape' + (ci % 2 ? ' green' : '') + '" aria-hidden="true"></span>' +
      '<span class="card-icon">' + icon(cat.icon) + '</span>' +
      '<span class="card-name">' + esc(cat.navn) + '</span>' +
      '<span class="marks" aria-hidden="true">' + marks + '</span>' +
      '</button>';
  }).join('');


  return '<span class="twine-v" aria-hidden="true"></span><span class="twine-h" aria-hidden="true"></span>' + BOW +
    '<div class="board-corner">' + fullscreenButton() + '</div>' +
    '<section class="board">' +
      '<div class="title-block">' +
        '<div class="tag"><div class="tag-paper">' +
          '<h1 class="title">' + (NARRATOR ? 'Fortæller' : '20 Questions') + '</h1>' +
        '</div><span class="tag-hole" aria-hidden="true"></span></div>' +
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
