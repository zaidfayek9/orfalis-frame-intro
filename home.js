/* ------------------------------------------------------------------
   Home renderer. The markup is the component; every word, photo, price
   and link comes from content.js.
------------------------------------------------------------------- */
(function () {
  var C = window.CONTENT;
  if (!C) return;

  function one(sel, value) {
    if (value == null) return;
    var el = document.querySelector(sel);
    if (el) el.textContent = value;
  }
  function img(sel, src, alt) {
    var el = document.querySelector(sel);
    if (!el) return;
    if (src) el.src = src;
    if (alt) el.alt = alt;
  }

  /* nav + mobile menu */
  if (C.nav) {
    var nav = document.querySelectorAll('.orf-nav a');
    var menu = document.querySelectorAll('.orf-menu > a');
    C.nav.forEach(function (item, i) {
      [nav[i], menu[i]].forEach(function (a) {
        if (!a) return;
        a.textContent = item.label;
        if (item.href) a.href = item.href;
        if (item.current) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    });
  }
  if (C.social && C.social.instagram) {
    [].slice.call(document.querySelectorAll('.orf-nav-ext, .orf-menu__ext')).forEach(function (a) {
      a.textContent = C.social.instagram.label;
      if (C.social.instagram.href) a.href = C.social.instagram.href;
    });
  }

  /* featured slider */
  if (C.featured) {
    one('#featured-title', C.featured.title);
    one('.orf-featured .orf-eyebrow', C.featured.eyebrow);
    var slides = document.querySelectorAll('.orf-slide');
    (C.featured.pieces || []).forEach(function (p, i) {
      var s = slides[i];
      if (!s) return;
      var im = s.querySelector('img');
      if (im) { if (p.image) im.src = p.image; if (p.alt) im.alt = p.alt; }
      var label = s.querySelector('.orf-label');
      if (label) label.textContent = p.label || '';
      var name = s.querySelector('.orf-h3');
      if (name) name.textContent = p.name || '';
      var line = s.querySelector('.orf-slide__line');
      if (line) line.textContent = p.line || '';
      var priceRow = s.querySelector('.orf-price-row');
      if (priceRow) {
        if (p.price) {
          priceRow.querySelector('.orf-price').textContent = p.price;
          priceRow.hidden = false;
        } else {
          priceRow.hidden = true;
        }
      }
      var cta = s.querySelector('.orf-btn--slide');
      if (cta) {
        /* a piece with no page gets a label, not a link: anchors need an href
           to be reachable by keyboard, so swap the element itself */
        var el;
        if (p.href) {
          el = document.createElement('a');
          el.href = p.href;
        } else {
          el = document.createElement('span');
          el.setAttribute('aria-disabled', 'true');
        }
        el.className = 'orf-btn orf-btn--secondary orf-btn--slide' + (p.href ? '' : ' orf-btn--soon');
        el.textContent = p.cta || '';
        cta.parentNode.replaceChild(el, cta);
      }
    });
  }

  /* museum scenes */
  if (C.museum) {
    one('#museum-title', C.museum.title);
    one('.orf-museum__intro .orf-eyebrow', C.museum.eyebrow);
    one('.orf-museum__intro .orf-lead', C.museum.lead);
    var scenes = document.querySelectorAll('[data-scene]');
    (C.museum.exhibits || []).forEach(function (x, i) {
      var s = scenes[i];
      if (!s) return;
      var im = s.querySelector('.orf-scene__img');
      if (im) { if (x.image) im.src = x.image; if (x.alt) im.alt = x.alt; }
      if (x.tone) s.setAttribute('data-tone', x.tone);
      var eb = s.querySelector('.orf-eyebrow');
      if (eb) eb.textContent = x.name || '';
      var h3 = s.querySelector('.orf-h2');
      if (h3) h3.textContent = x.line || '';
      var meta = s.querySelector('.orf-scene__meta');
      if (meta) meta.textContent = x.meta || '';
      var link = s.querySelector('.orf-textlink--light');
      if (link && C.museum.cta) link.textContent = C.museum.cta;
    });
  }

  /* instagram */
  if (C.instagram) {
    one('#ig-title', C.instagram.title);
    one('.orf-ig .orf-eyebrow', C.instagram.eyebrow);
    one('.orf-ig .orf-body', C.instagram.body);
    var cells = document.querySelectorAll('.orf-ig__grid img');
    (C.instagram.items || []).forEach(function (it, i) {
      if (!cells[i]) return;
      if (it.src) cells[i].src = it.src;
      if (it.alt) cells[i].alt = it.alt;
    });
    if (C.instagram.cta) {
      var igLink = document.querySelector('.orf-ig__cta a');
      if (igLink) {
        igLink.textContent = C.instagram.cta.label;
        if (C.instagram.cta.href) igLink.href = C.instagram.cta.href;
      }
    }
  }

  /* gifting */
  if (C.gifting) {
    one('#gift-title', C.gifting.title);
    one('.orf-gift__text .orf-eyebrow', C.gifting.eyebrow);
    one('.orf-gift__text .orf-body', C.gifting.body);
    img('.orf-gift__media img', C.gifting.image, C.gifting.alt);
    if (C.gifting.cta) {
      var giftLink = document.querySelector('.orf-gift__cta a');
      if (giftLink) {
        giftLink.textContent = C.gifting.cta.label;
        if (C.gifting.cta.href) giftLink.href = C.gifting.cta.href;
      }
    }
  }

  /* reviews */
  if (C.reviews) {
    one('#reviews-title', C.reviews.title);
    one('.orf-reviews .orf-eyebrow', C.reviews.eyebrow);
    one('.orf-empty p', C.reviews.empty);
  }

  /* footer */
  if (C.footer) {
    one('.orf-footer__brand', C.footer.brand);
    var cols = document.querySelectorAll('.orf-footer__cols .orf-acc');
    (C.footer.columns || []).forEach(function (col, i) {
      var box = cols[i];
      if (!box) return;
      var sum = box.querySelector('.orf-acc__sum');
      if (sum) sum.textContent = col.title;
      var links = box.querySelectorAll('.orf-acc__list a');
      (col.links || []).forEach(function (l, k) {
        if (!links[k]) return;
        links[k].textContent = l.label;
        if (l.href) links[k].href = l.href;
      });
    });
    var legal = document.querySelectorAll('.orf-footer__legal a');
    (C.footer.legal || []).forEach(function (l, i) {
      if (!legal[i]) return;
      legal[i].textContent = l.label;
      if (l.href) legal[i].href = l.href;
    });
    one('.orf-footer__copy', C.footer.copyright);
  }
})();
