// Google Analytics (gtag.js)
// The config is queued immediately and the library is fetched after the page
// has finished loading so analytics never competes with first paint.
window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-TN48FPSQFP');

(function loadGtag() {
  var start = function () {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-TN48FPSQFP';
    document.head.appendChild(script);
  };

  if (document.readyState === 'complete') {
    start();
  } else {
    window.addEventListener('load', start, { once: true });
  }
})();
