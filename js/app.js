/* Swatch — palette generator demo logic. Author: Eng Saber. */
(function () {
  "use strict";
  var NAMES = ["primary", "secondary", "accent", "surface", "ink"];
  var state = { colors: [], locked: [false, false, false, false, false] };
  var paletteEl = document.getElementById("palette");
  var cssOut = document.getElementById("css-out");
  var hint = document.getElementById("hint");
  var year = document.querySelector(".site-footer");
  if (year) year.innerHTML = "© " + new Date().getFullYear() + " Swatch — a self-built demo by Eng Saber.";

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs((h / 60) % 2 - 1));
    var m = l - c / 2;
    var rgb = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return "#" + rgb.map(function (v) {
      var n = Math.round((v + m) * 255).toString(16);
      return n.length === 1 ? "0" + n : n;
    }).join("");
  }

  function contrast(hex) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    var lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? "#101a00" : "#ffffff";
  }

  function generate() {
    var base = Math.floor(Math.random() * 360);
    var harmony = document.getElementById("harmony").checked;
    var steps = harmony
      ? [[0, 78, 52], [18, 62, 38], [180, 70, 46], [42, 40, 92], [210, 30, 16]]
      : null;
    state.colors = state.colors.length === 5 && state.locked.some(Boolean)
      ? state.colors.map(function (c, i) { return state.locked[i] ? c : hslToHex(base + (steps ? steps[i][0] : i * 57), 40 + Math.random() * 45, 30 + Math.random() * 50); })
      : (steps || [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]]).map(function (s, i) {
          if (steps) return hslToHex(base + s[0], s[1], s[2]);
          return hslToHex(base + i * 57, 40 + Math.random() * 45, 30 + Math.random() * 50);
        });
    render();
  }

  function render() {
    paletteEl.innerHTML = "";
    state.colors.forEach(function (hex, i) {
      var el = document.createElement("div");
      el.className = "swatch";
      el.style.background = hex;
      el.style.color = contrast(hex);
      el.innerHTML =
        '<button class="lock' + (state.locked[i] ? " on" : "") + '" type="button" data-lock="' + i + '" aria-label="Lock colour ' + (i + 1) + '" aria-pressed="' + state.locked[i] + '">' + (state.locked[i] ? "🔒" : "🔓") + "</button>" +
        '<button class="hex" type="button" data-copy="' + hex + '">' + hex.toUpperCase() + "</button>" +
        '<span class="name">--' + NAMES[i] + "</span>";
      paletteEl.appendChild(el);
    });
    cssOut.textContent = ":root {\n" + state.colors.map(function (hex, i) {
      return "  --" + NAMES[i] + ": " + hex.toUpperCase() + ";";
    }).join("\n") + "\n}";
  }

  function toast(text) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 1400);
  }

  function copy(text, label) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { toast(label + " copied"); }, function () { toast("Copy failed — select it manually"); });
    } else {
      toast("Copy not available here");
    }
  }

  paletteEl.addEventListener("click", function (event) {
    var lock = event.target.closest("[data-lock]");
    if (lock) {
      var i = Number(lock.dataset.lock);
      state.locked[i] = !state.locked[i];
      render();
      return;
    }
    var hex = event.target.closest("[data-copy]");
    if (hex) copy(hex.dataset.copy.toUpperCase(), hex.dataset.copy.toUpperCase());
  });

  document.getElementById("generate").addEventListener("click", generate);
  document.getElementById("copy-css").addEventListener("click", function () { copy(cssOut.textContent, "CSS variables"); });
  document.getElementById("copy-css2").addEventListener("click", function () { copy(cssOut.textContent, "CSS variables"); });
  document.getElementById("harmony").addEventListener("change", generate);
  document.getElementById("dark").addEventListener("change", function (event) {
    document.body.classList.toggle("dark", event.target.checked);
  });
  document.addEventListener("keydown", function (event) {
    if (event.code === "Space" && event.target === document.body) { event.preventDefault(); generate(); }
  });

  generate();
})();
