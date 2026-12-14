/* drweli.com inner pages: the mobile menu. Everything else is plain HTML and CSS. */
(function () {
  var head = document.querySelector('.site-head');
  var burger = document.querySelector('.burger');
  if (!head || !burger) return;
  burger.addEventListener('click', function () {
    var open = head.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && head.classList.contains('is-open')) {
      head.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
})();
