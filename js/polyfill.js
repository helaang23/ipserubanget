/* Polyfill kecil untuk WebView/peramban Android lama (Android 5–8). */
(function () {
  if (!Object.entries) Object.entries = function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); };
  if (!Object.values) Object.values = function (o) { return Object.keys(o).map(function (k) { return o[k]; }); };
  if (!Object.fromEntries) Object.fromEntries = function (it) { var o = {}; Array.from(it).forEach(function (e) { o[e[0]] = e[1]; }); return o; };
  if (!Array.prototype.flat) Object.defineProperty(Array.prototype, "flat", { configurable: true, writable: true, value: function (d) { d = d === undefined ? 1 : d; return this.reduce(function (a, x) { return a.concat(Array.isArray(x) && d > 0 ? x.flat(d - 1) : [x]); }, []); } });
  if (!Array.prototype.flatMap) Object.defineProperty(Array.prototype, "flatMap", { configurable: true, writable: true, value: function (f, t) { return this.map(f, t).flat(1); } });
  if (!Array.prototype.includes) Object.defineProperty(Array.prototype, "includes", { configurable: true, writable: true, value: function (v) { return this.indexOf(v) > -1 || (v !== v && this.some(function (x) { return x !== x; })); } });
  if (!String.prototype.includes) String.prototype.includes = function (s, i) { return this.indexOf(s, i) > -1; };
  if (!String.prototype.padStart) String.prototype.padStart = function (n, f) { var s = String(this); f = f === undefined ? " " : String(f); while (s.length < n) s = f + s; return s.slice(s.length - Math.max(n, String(this).length)); };
  if (!String.prototype.padEnd) String.prototype.padEnd = function (n, f) { var s = String(this); f = f === undefined ? " " : String(f); while (s.length < n) s += f; return s.slice(0, Math.max(n, String(this).length)); };
  var EP = window.Element && Element.prototype;
  if (EP && !EP.matches) EP.matches = EP.webkitMatchesSelector || EP.msMatchesSelector;
  if (EP && !EP.closest) EP.closest = function (s) { var el = this; while (el && el.nodeType === 1) { if (el.matches(s)) return el; el = el.parentElement; } return null; };
  [window.Element, window.CharacterData, window.DocumentType].forEach(function (C) { if (C && !C.prototype.remove) C.prototype.remove = function () { if (this.parentNode) this.parentNode.removeChild(this); }; });
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;
})();
