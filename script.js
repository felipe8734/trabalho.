/* ---------- Faixa de destaques ---------- */
// Duplica os itens para a rolagem infinita ficar sem emenda
var faixa = document.getElementById('chipTrack');
if (faixa) faixa.innerHTML += faixa.innerHTML;

/* ---------- Menu ---------- */
(function () {
  // Destaca no menu a seção que está na tela
  var links = document.querySelectorAll('.nav-links a');
  var porId = {};
  links.forEach(function (l) { porId[l.getAttribute('href').slice(1)] = l; });
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (l) { l.removeAttribute('aria-current'); });
      porId[e.target.id].setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  Object.keys(porId).forEach(function (id) {
    var alvo = document.getElementById(id);
    if (alvo) obs.observe(alvo);
  });
})();
