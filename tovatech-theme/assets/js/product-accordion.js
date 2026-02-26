/* Shared accordion behaviour for product pages */
(function(){
  function isTopLevelAccordionHeader(node) {
    if (!node || node.nodeType !== 1) return false;
    return node.tagName === 'H3' || node.classList.contains('accordion-header');
  }

  function scrollToAccordion(id, event) {
    if (event) event.preventDefault();
    if (!id) return;
    var element = document.getElementById(id);
    if (!element) return;
    var header = element;
    if (!isTopLevelAccordionHeader(header)) {
      header = element.querySelector('.accordion-header');
    }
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
    var allowMultiple = root.getAttribute('data-allow-multiple') === 'true';
    var isJqueryUiAccordion = root.classList.contains('ui-accordion');
    // Only direct children should act as accordion headers.
    // This prevents nested card titles (e.g., feature card <h3>) from becoming accordion toggles.
    var headers = Array.prototype.filter.call(root.children, function(child) {
      return isTopLevelAccordionHeader(child);
    });

    var hasExplicitOpen = headers.some(function(h) {
      return h.classList.contains('is-open') || h.getAttribute('aria-expanded') === 'true';
    });
    var hasExplicitAria = headers.some(function(h) {
      return h.getAttribute('aria-expanded') !== null;
    });

    function setHeaderState(header, panel, isOpen) {
      if (!header || !panel) return;
      header.classList.toggle('is-open', isOpen);
      header.classList.toggle('ui-accordion-header-active', isOpen);
      header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      panel.style.display = isOpen ? '' : 'none';
    }

    headers.forEach(function(h, index){
      h.classList.add('accordion-header');
      var panel = h.nextElementSibling;
      if (!panel) return;
      panel.classList.add('accordion-panel');
      // Keep legacy visual styling selectors working even without jQuery UI behavior.
      h.classList.add('ui-accordion-header');
      panel.classList.add('ui-accordion-content');
      var chevron = h.querySelector('svg') || null;
      if (chevron) chevron.classList.add('accordion-chevron');

      // If jQuery UI already owns this accordion, do not bind duplicate toggles
      // unless explicitly configured for multi-open behavior.
      if (!allowMultiple && isJqueryUiAccordion) {
        return;
      }

      // set initial aria
      // Default to first-open if nothing is explicitly marked.
      var isOpen;
      if (h.getAttribute('aria-expanded') === 'true') {
        isOpen = true;
      } else if (h.getAttribute('aria-expanded') === 'false') {
        isOpen = false;
      } else if (h.classList.contains('is-open')) {
        isOpen = true;
      } else if (!hasExplicitOpen && !hasExplicitAria) {
        isOpen = index === 0;
      } else {
        isOpen = false;
      }
      setHeaderState(h, panel, isOpen);

      h.addEventListener('click', function(e){
        e.preventDefault();
        var willOpen = h.getAttribute('aria-expanded') !== 'true';

        if (willOpen && !allowMultiple) {
          headers.forEach(function(otherHeader) {
            if (otherHeader === h) return;
            var otherPanel = otherHeader.nextElementSibling;
            if (!otherPanel) return;
            setHeaderState(otherHeader, otherPanel, false);
          });
        }

        setHeaderState(h, panel, willOpen);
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
