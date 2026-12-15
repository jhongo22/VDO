// vdo-helpers.js — shared deterministic helpers for VDO HyperFrames scenes
(function (root) {
  'use strict';

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ]/g, '');
  }

  function wordTime(phrase, n) {
    var occ = n || 1;
    var tl = root.TIMELINE || { palabras: [] };
    var words = tl.palabras || [];
    var ks = String(phrase).split(/\s+/).map(norm).filter(Boolean);
    if (!ks.length) return null;
    var c = 0;
    for (var i = 0; i < words.length; i++) {
      var ok = true;
      for (var j = 0; j < ks.length; j++) {
        var w = words[i + j];
        if (!w) { ok = false; break; }
        var pk = norm(w.w);
        if (!(pk === ks[j] || (ks[j].length >= 4 && pk.indexOf(ks[j]) === 0))) {
          ok = false;
          break;
        }
      }
      if (ok && ++c === occ) return Number(words[i].s);
    }
    return null;
  }

  function at(sceneStart, phrase, fallbackLocal, n) {
    var t = wordTime(phrase, n || 1);
    if (t === null || !isFinite(t)) return fallbackLocal;
    return Math.max(0.02, +(t - sceneStart).toFixed(3));
  }

  function cursorMarkup(id, fill, stroke) {
    var f = fill || '#0F172A';
    var s = stroke || '#FFFFFF';
    return (
      '<svg id="' + id + '" width="64" height="64" viewBox="0 0 48 48" ' +
      'data-layout-ignore="true" style="position:absolute;left:0;top:0;z-index:38;pointer-events:none;transform-origin:8% 8%;filter:drop-shadow(0 8px 14px rgba(0,0,0,0.28))">' +
      '<path d="M6 4 L6 38 L15.5 29.5 L22.5 43 L28.5 40 L21.5 26.5 L35 26.5 Z" ' +
      'fill="' + f + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  root.VDO = {
    norm: norm,
    wordTime: wordTime,
    at: at,
    cursorMarkup: cursorMarkup
  };
})(typeof window !== 'undefined' ? window : globalThis);
