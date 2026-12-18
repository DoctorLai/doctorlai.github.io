// Google Analytics for doctorlai.github.io. Other sites can load the same Google tag with
//   <script async src="https://doctorlai.github.io/ga.js"></script>
window.dataLayer = window.dataLayer || [];
window.gtag = function () {
  // Push `arguments` itself: the Google tag does not read arrays as gtag commands.
  window.dataLayer.push(arguments);
};
window.gtag('js', new Date());

// Local copies, e.g. http://localhost, are not counted.
if (location.protocol === 'https:') {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NXB4B4HT';
  document.head.appendChild(script);
}
