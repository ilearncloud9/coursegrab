// Builds the CourseGrab support email link in the browser, so the address never appears as plain
// text in the page source (most spam bots only read the source). Any element with
// data-contact gets a working "mailto:" link; data-contact="subject text" sets the subject.
(function () {
  var parts = ['coursegrab.help', 'gmail.com'];
  var address = parts.join('@');
  document.querySelectorAll('[data-contact]').forEach(function (el) {
    var a = document.createElement('a');
    var subject = el.getAttribute('data-contact');
    a.href = 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
    a.textContent = el.getAttribute('data-label') || address;
    if (el.className) a.className = el.className;
    if (el.getAttribute('style')) a.setAttribute('style', el.getAttribute('style'));
    el.replaceWith(a);
  });
})();
