/* Shared accordion behaviour for product pages */
(function(){
  function scrollToAccordion(id, event) {
    if (event) event.preventDefault();
    if (!id) return;
    var element = document.getElementById(id);
    if (!element) return;
    var header = element.querySelector('.accordion-header');
    if (header) {
      header.focus();
      var top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  // UltrasonicAccordion: lightweight, accessible accordion
  function UltrasonicAccordion(containerId) {
    var root = document.getElementById(containerId);
    if (!root) return;
    var headers = root.querySelectorAll('h3, .accordion-header');

    headers.forEach(function(h){
      h.classList.add('accordion-header');
      var panel = h.nextElementSibling;
      if (!panel) return;
      panel.classList.add('accordion-panel');
      var chevron = h.querySelector('svg') || null;
      if (chevron) chevron.classList.add('accordion-chevron');

      // set initial aria
      // Default to open unless explicitly collapsed
      var isOpen = h.classList.contains('is-open') || h.getAttribute('aria-expanded') === 'true';
      if (h.getAttribute('aria-expanded') === null && !h.classList.contains('is-open')) {
        isOpen = true;
      }
      h.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      h.addEventListener('click', function(e){
        var open = h.classList.toggle('is-open');
        h.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) panel.style.display = '';
        else panel.style.display = 'none';
      });
    });
  }

  // Auto init on DOM ready for any #accordion containers
  document.addEventListener('DOMContentLoaded', function(){
    // Initialize generic accordion on common container ids
    var possibleIds = document.querySelectorAll('[id^="accordion"], [data-chem-line], [data-elmasolvex-line], [data-pline], [data-xtra-line]');
    if (possibleIds.length) {
      // if an element with id 'accordion' exists, use it
      var el = document.getElementById('accordion') || possibleIds[0];
      if (el && el.id) new UltrasonicAccordion(el.id);
    }

    // Expose scroll helper to global for any inline links
    window.scrollToAccordion = scrollToAccordion;
  });
})();
