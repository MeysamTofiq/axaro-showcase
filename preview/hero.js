(function () {
  'use strict';
  function start() {
    document.querySelectorAll('[data-home-hero] [data-orbit-scene]').forEach(function (scene) {
      if (scene.dataset.orbitReady) return;
      scene.dataset.orbitReady = 'true';
      var products = Array.from(scene.querySelectorAll('[data-orbit-product]'));
      var slots=products.slice(0,5), cursor=5, elapsed=0;
      products.slice(5).forEach(function(item){item.hidden=true;});
      function advance(){
        if(products.length<=5 || scene.contains(document.activeElement)) return;
        var index=(cursor-5)%5;
        slots[index].hidden=true;
        slots[index]=products[cursor++ % products.length];
        slots[index].hidden=false;
      }
      var toggle = scene.querySelector('[data-orbit-toggle]');
      if (!toggle) return;
      var preference = window.matchMedia('(prefers-reduced-motion: reduce)');
      var paused = preference.matches, hovering = false, visible = true, phase = 0, last = 0, frame = null;
      function render() {
        var w = scene.clientWidth, h = scene.clientHeight;
        slots.forEach(function (product, index) {
          var angle = phase + index * Math.PI * 2 / Math.max(1, slots.length);
          var depth = (Math.sin(angle) + 1) / 2;
          var x = Math.cos(angle) * Math.max(20, w * 0.36 - product.offsetWidth * 0.13);
          var y = Math.sin(angle) * h * 0.19 - h * 0.04;
          product.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (0.68 + depth * 0.3).toFixed(3) + ')';
          product.style.zIndex = String(Math.round(depth * 10) + 1);
          product.style.opacity = String(0.64 + depth * 0.36);
        });
      }
      function run(time) {
        frame = null;
        if (!paused && !hovering && visible && !document.hidden) {
          if (last) {
            var delta=Math.min(time-last,80);
            phase+=delta*Math.PI*2/42000;
            elapsed+=delta;
            if(elapsed>=4500){advance();elapsed=0;}
          }
          last = time; render(); frame = requestAnimationFrame(run);
        } else last = 0;
      }
      function resume() { if (frame === null && !paused && !hovering && visible && !document.hidden) frame = requestAnimationFrame(run); }
      function label() {
        toggle.setAttribute('aria-pressed', String(paused));
        if (document.documentElement.lang === 'en') {
          toggle.setAttribute('aria-label', paused ? 'Resume product rotation' : 'Pause product rotation');
          toggle.textContent = paused ? '▷ Resume' : 'Ⅱ Pause';
          return;
        }
        toggle.setAttribute('aria-label', paused ? 'شروع چرخش کالاها' : 'توقف چرخش کالاها');
        toggle.textContent = paused ? '▷ شروع حرکت' : 'Ⅱ توقف حرکت';
      }
      toggle.addEventListener('click', function () { paused = !paused; label(); resume(); });
      document.addEventListener('languagechange', label);
      products.forEach(function (product) {
        product.addEventListener('mouseenter', function () { hovering = true; });
        product.addEventListener('mouseleave', function () { hovering = false; resume(); });
        product.addEventListener('focus', function () { hovering = true; });
        product.addEventListener('blur', function () { hovering = false; resume(); });
      });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; resume(); }).observe(scene);
      if ('ResizeObserver' in window) new ResizeObserver(render).observe(scene);
      document.addEventListener('visibilitychange', resume);
      window.addEventListener('resize', render);
      function changeMotion() { paused = preference.matches; label(); resume(); }
      if (preference.addEventListener) preference.addEventListener('change', changeMotion); else preference.addListener(changeMotion);
      render(); label(); resume();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
}());
