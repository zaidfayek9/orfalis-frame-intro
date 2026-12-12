/* ------------------------------------------------------------------
   Page renderers for the inner pages. Components and layout stay in the
   HTML and CSS; every word, photo, price and link comes from content.js.
------------------------------------------------------------------- */
(function () {
  var C = window.CONTENT;
  if (!C) return;

  function all(sel, value) {
    if (value == null) return;
    [].slice.call(document.querySelectorAll(sel)).forEach(function (el) { el.textContent = value; });
  }

  var shop = C.shop;
  if (shop) {
    /* home: a sticky collection filter over one short row of pieces */
    var filterBar = document.querySelector('[data-filter-bar]');
    var homeRow = document.querySelector('[data-home-row]');
    var pieceTpl = document.getElementById('tpl-home-piece');
    if (filterBar && homeRow && pieceTpl && C.pieces) {
      var mark = filterBar.querySelector('[data-filter-mark]');
      var thread = filterBar.querySelector('[data-filter-thread]');
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var options = [{ slug: 'all', name: 'All' }].concat(
        (shop.collections || []).filter(function (c) { return !!c.href; })
          .map(function (c) { return { slug: c.slug, name: c.name }; })
      );
      var buttons = [];
      var current = 'all';

      var paint = function (slug) {
        homeRow.innerHTML = '';
        C.pieces.filter(function (p) { return slug === 'all' || p.collectionSlug === slug; })
          .forEach(function (p) {
            var li = pieceTpl.content.firstElementChild.cloneNode(true);
            var img = li.querySelector('img');
            img.src = p.image; img.alt = p.alt;
            li.querySelector('[data-piece-name]').textContent = p.name;
            var priceEl = li.querySelector('[data-piece-price]');
            if (priceEl) {
              var known = p.price && p.price !== 'Price on request';
              if (known) { priceEl.textContent = p.price; priceEl.hidden = false; }
              else { priceEl.hidden = true; }
            }
            li.querySelector('a').href = 'product.html?p=' + p.slug;
            homeRow.appendChild(li);
          });
      };

      /* the silk thread runs under every name; the mark is the part of it that slides */
      var textBox = function (btn) {
        var range = document.createRange();
        range.selectNodeContents(btn);
        var r = range.getBoundingClientRect();
        var bar = filterBar.getBoundingClientRect();
        return { left: r.left - bar.left + filterBar.scrollLeft, width: r.width };
      };
      var layThread = function () {
        if (!thread || !buttons.length) return;
        var first = textBox(buttons[0]), last = textBox(buttons[buttons.length - 1]);
        thread.style.left = first.left + 'px';
        thread.style.width = (last.left + last.width - first.left) + 'px';
      };
      var movePill = function (btn, animate) {
        if (!mark || !btn) return;
        var box = textBox(btn);
        if (!animate) mark.style.transition = 'none';
        mark.style.width = box.width + 'px';
        mark.style.transform = 'translateX(' + box.left + 'px)';
        if (!animate) { void mark.offsetWidth; mark.style.transition = ''; }
      };

      var select = function (slug, btn) {
        if (slug !== current) {
          current = slug;
          buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
          if (!reduceMotion) {
            homeRow.classList.add('is-swapping');
            window.setTimeout(function () {
              paint(slug);
              homeRow.classList.remove('is-swapping');
            }, 140);
          } else {
            paint(slug);
          }
        }
        /* the thread slides to the chosen name first; only then does the bar
           ease over just enough to reveal it, so the two motions never fight */
        movePill(btn, true);
        var pad = 12;
        var viewLeft = filterBar.scrollLeft;
        var viewRight = viewLeft + filterBar.clientWidth;
        var reveal = null;
        if (btn.offsetLeft < viewLeft + pad) reveal = btn.offsetLeft - pad;
        else if (btn.offsetLeft + btn.offsetWidth > viewRight - pad) {
          reveal = btn.offsetLeft + btn.offsetWidth - filterBar.clientWidth + pad;
        }
        if (reveal !== null) {
          reveal = Math.max(0, reveal);
          if (reduceMotion) filterBar.scrollLeft = reveal;
          else window.setTimeout(function () { filterBar.scrollTo({ left: reveal, behavior: 'smooth' }); }, 520);
        }
      };

      options.forEach(function (o) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'orf-filter__btn';
        btn.setAttribute('aria-pressed', o.slug === 'all' ? 'true' : 'false');
        btn.textContent = o.name;
        btn.addEventListener('click', function () { select(o.slug, btn); });
        filterBar.appendChild(btn);
        buttons.push(btn);
      });

      paint('all');
      layThread();
      movePill(buttons[0], false);
      var relayout = function () {
        layThread();
        var active = filterBar.querySelector('.orf-filter__btn[aria-pressed="true"]') || buttons[0];
        movePill(active, false);
      };
      window.addEventListener('resize', relayout);
      window.addEventListener('load', relayout);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

      /* a hairline under the bar once it is pinned, so it reads as a fixed control */
      /* the sideways filter shows an edge fade while there is more to scroll */
      var updateFades = function () {
        var max = filterBar.scrollWidth - filterBar.clientWidth;
        filterBar.classList.toggle('is-more-left', filterBar.scrollLeft > 4);
        filterBar.classList.toggle('is-more-right', max > 4 && filterBar.scrollLeft < max - 4);
      };
      filterBar.addEventListener('scroll', updateFades, { passive: true });
      window.addEventListener('resize', updateFades);
      updateFades();

      var wrap = document.querySelector('[data-home-filter]');
      var header = document.querySelector('.orf-header');
      if (wrap && header) {
        var ticking = false;
        var checkStuck = function () {
          ticking = false;
          var pinned = wrap.getBoundingClientRect().top <= header.getBoundingClientRect().height + 0.5;
          wrap.classList.toggle('is-stuck', pinned);
        };
        window.addEventListener('scroll', function () {
          if (!ticking) { ticking = true; window.requestAnimationFrame(checkStuck); }
        }, { passive: true });
        window.addEventListener('resize', checkStuck);
        checkStuck();
      }
    }
    all('[data-shop-eyebrow]', shop.eyebrow);
    all('[data-shop-title]', shop.title);
    all('[data-shop-intro]', shop.intro);
    var grid = document.querySelector('[data-coll-grid]');
    var tpl = document.getElementById('tpl-coll');
    if (grid && tpl) {
      shop.collections.forEach(function (c) {
        var node = tpl.content.firstElementChild.cloneNode(true);
        var img = node.querySelector('img');
        img.src = c.image;
        img.alt = c.alt;
        node.querySelector('[data-coll-name]').textContent = c.name;
        node.querySelector('[data-coll-line]').textContent = c.line;
        var cta = node.querySelector('[data-coll-cta]');
        if (c.href) {
          node.href = c.href;
          cta.textContent = shop.cardCta;
        } else {
          /* no page for this collection yet: a plain card, never a link that lands somewhere else */
          var card = document.createElement('div');
          card.className = node.className + ' orf-coll--soon';
          while (node.firstChild) card.appendChild(node.firstChild);
          var soonCta = card.querySelector('[data-coll-cta]');
          if (shop.cardCtaSoon) soonCta.textContent = shop.cardCtaSoon;
          else soonCta.hidden = true;
          node = card;
        }
        grid.appendChild(node);
      });
    }
    if (document.querySelector('[data-shop-title]')) document.title = shop.title + ' — Orfalis';
  }

  /* museum page: one chapter per exhibit */
  var exhibitList = document.querySelector('[data-exhibit-list]');
  var xtpl = document.getElementById('tpl-exhibit');
  if (exhibitList && xtpl && C.museum) {
    C.museum.exhibits.forEach(function (x) {
      var node = xtpl.content.firstElementChild.cloneNode(true);
      var im = node.querySelector('img');
      im.src = x.image; im.alt = x.alt;
      node.querySelector('[data-ex-name]').textContent = x.name;
      node.querySelector('[data-ex-line]').textContent = x.line;
      node.querySelector('[data-ex-meta]').textContent = x.meta;
      var exCta = node.querySelector('[data-ex-cta]');
      if (exCta && x.href) exCta.href = x.href;
      exhibitList.appendChild(node);
    });
  }

  /* ---------- collection page ---------- */
  var collHost = document.querySelector('[data-collection]');
  if (collHost && C.shop) {
    var wantColl = collHost.getAttribute('data-collection');
    var coll = (C.shop.collections || []).filter(function (c) { return c.slug === wantColl; })[0];
    if (coll) {
      all('[data-coll-eyebrow]', coll.eyebrow || 'Collection');
      all('[data-coll-title]', coll.name);
      all('[data-coll-lead]', coll.description || coll.line);
      var pieceGrid = document.querySelector('[data-piece-grid]');
      var ptpl = document.getElementById('tpl-piece');
      if (pieceGrid && ptpl) {
        var mine = (C.pieces || []).filter(function (pc) { return pc.collectionSlug === coll.slug; });
        mine.forEach(function (pc) {
          var node = ptpl.content.firstElementChild.cloneNode(true);
          node.href = 'product.html?p=' + pc.slug;
          var im = node.querySelector('img');
          im.src = pc.image;
          im.alt = pc.alt;
          node.querySelector('[data-piece-name]').textContent = pc.name;
          node.querySelector('[data-piece-price]').textContent = pc.price;
          pieceGrid.appendChild(node);
        });
        /* one piece: the card takes the whole width instead of one empty column */
        if (mine.length === 1) {
          pieceGrid.classList.add('is-single');
          var shopC = C.shop || {};
          var note = document.createElement('div');
          note.className = 'orf-piece-note';
          var line = document.createElement('p');
          line.className = 'orf-body';
          line.textContent = shopC.craftLine || '';
          var back = document.createElement('a');
          back.className = 'orf-textlink';
          back.href = 'shop.html';
          back.textContent = shopC.backToShop || 'Back to the Shop';
          note.appendChild(line);
          note.appendChild(back);
          pieceGrid.parentNode.appendChild(note);
        }
      }
      document.title = coll.name + ' — Orfalis';
    }
  }

  /* ---------- product page ---------- */
  var pdpHost = document.querySelector('[data-pdp-name]');
  if (!pdpHost || !C.pieces || !C.pieces.length) return;
  var asked = (location.search.match(/[?&]p=([^&]+)/) || [])[1];
  if (asked) {
    try { asked = decodeURIComponent(asked); }
    catch (e) { asked = ''; }   /* malformed %-escape: fall back to the first piece */
  }
  var p = null;
  for (var pi = 0; pi < C.pieces.length; pi++) {
    if (C.pieces[pi].slug === asked) p = C.pieces[pi];
  }
  var pdp = C.pdp || {};

  /* No slug, or a slug the studio has not published: say so and point to the
     Shop. Never fall back to another piece. */
  if (!p) {
    var empty = document.querySelector('[data-pdp-empty]');
    if (empty) {
      empty.hidden = false;
      var hide = function (sel) {
        var el = document.querySelector(sel);
        if (el) el.hidden = true;
      };
      hide('.orf-pdp');
      hide('.orf-related');
      hide('.orf-stickybar');
      all('[data-pdp-empty-title]', pdp.emptyTitle || 'This piece is not available.');
      all('[data-pdp-empty-body]', pdp.emptyBody || '');
      all('[data-pdp-empty-cta]', pdp.emptyCta || 'Go to the Shop');
      document.title = (pdp.emptyTitle || 'Piece not available') + ' — Orfalis';
    }
    return;
  }

  /* The gallery is one horizontal strip: the browser swipes it on a touch
     screen, a mouse drags it on a desktop, and the arrow keys step it.
     No dots: the photographs are the only marker. */
  var track = document.querySelector('[data-gallery-track]');
  if (track && p.gallery && p.gallery.length) {
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var count = p.gallery.length;

    track.textContent = '';
    p.gallery.forEach(function (g, i) {
      var img = document.createElement('img');
      img.className = 'orf-gallery__img';
      img.src = g.src;
      img.alt = g.alt;
      img.width = 900;
      img.height = 1125;
      if (i > 0) img.loading = 'lazy';
      track.appendChild(img);
    });
    track.setAttribute('aria-label', p.name + ' — ' + count + (count === 1 ? ' photograph' : ' photographs'));
    track.setAttribute('role', 'group');
    if (count > 1) {
      track.setAttribute('tabindex', '0');
      track.classList.add('is-swipeable');
    } else {
      track.removeAttribute('tabindex');
    }

    var slideWidth = function () { return track.clientWidth || 1; };
    var current = function () {
      return Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / slideWidth())));
    };
    var goTo = function (i, smooth) {
      i = Math.max(0, Math.min(count - 1, i));
      track.scrollTo({ left: i * slideWidth(), behavior: (smooth && !calm) ? 'smooth' : 'auto' });
    };

    /* keyboard: the strip is a tab stop, arrows step one photograph */
    track.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'Home' && k !== 'End') return;
      e.preventDefault();
      if (k === 'Home') goTo(0, true);
      else if (k === 'End') goTo(count - 1, true);
      else goTo(current() + (k === 'ArrowRight' ? 1 : -1), true);
    });

    /* mouse: press, drag, release. Snap is off while the pointer is down, so
       the strip follows the hand exactly, and back on at release so it lands
       on one photograph. Touch is left to the browser's own snap scrolling. */
    var dragging = false, moved = false, startX = 0, startLeft = 0, pointerId = null;

    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' || e.button !== 0 || count < 2) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      pointerId = e.pointerId;
      track.classList.add('is-dragging');
      if (track.setPointerCapture) {
        try { track.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });

    track.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 4) return;
      moved = true;
      e.preventDefault();
      track.scrollLeft = startLeft - dx;
    });

    var endDrag = function () {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('is-dragging');
      if (pointerId !== null && track.releasePointerCapture) {
        try { track.releasePointerCapture(pointerId); } catch (err) {}
      }
      pointerId = null;
      if (moved) goTo(current(), true);
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    /* a resize can leave a photograph half in view: re-align on the one it was on */
    var realign = function () { goTo(current(), false); };
    window.addEventListener('resize', realign);
    window.addEventListener('load', realign);
  }

  var collLink = document.querySelector('[data-pdp-collection]');
  if (collLink) {
    collLink.textContent = p.collection || '';
    if (p.collectionSlug) collLink.href = 'collection-' + p.collectionSlug + '.html';
    else collLink.removeAttribute('href');
  }
  all('[data-pdp-name]', p.name);
  all('[data-pdp-price]', p.price);
  all('[data-pdp-note]', p.priceNote);
  all('[data-pdp-avail]', p.availability);
  all('[data-pdp-quiet]', p.quietNote);
  all('[data-pdp-story]', p.story);
  all('[data-pdp-primary]', pdp.ctaPrimary);
  all('[data-pdp-secondary]', pdp.ctaSecondary);
  all('[data-pdp-ctanote]', pdp.ctaNote);
  all('[data-related-title]', pdp.relatedTitle);
  [].slice.call(document.querySelectorAll('[data-pdp-primary]')).forEach(function (a) {
    if (pdp.ctaPrimaryHref) { a.href = pdp.ctaPrimaryHref; a.setAttribute('rel', 'noopener'); }
  });

  var specs = document.querySelector('[data-pdp-specs]');
  if (specs && p.specs) {
    p.specs.forEach(function (sp) {
      var row = document.createElement('div');
      row.className = 'orf-spec__row';
      var dt = document.createElement('dt');
      dt.textContent = sp.label;
      var dd = document.createElement('dd');
      dd.textContent = sp.value;
      row.appendChild(dt);
      row.appendChild(dd);
      specs.appendChild(row);
    });
  }

  var notices = document.querySelector('[data-pdp-notices]');
  if (notices && p.notices) {
    p.notices.forEach(function (line) {
      var el = document.createElement('p');
      el.textContent = line;
      notices.appendChild(el);
    });
  }

  /* You May Also Like: every other piece that has its own page */
  var rel = document.querySelector('[data-related-grid]');
  var rtpl = document.getElementById('tpl-related');
  if (rel && rtpl) {
    C.pieces.filter(function (x) { return x.slug !== p.slug; }).slice(0, 3).forEach(function (r) {
      var node = rtpl.content.firstElementChild.cloneNode(true);
      node.href = 'product.html?p=' + r.slug;
      var img = node.querySelector('img');
      img.src = r.image;
      img.alt = r.alt;
      node.querySelector('[data-rel-name]').textContent = r.name;
      node.querySelector('[data-rel-price]').textContent = r.price;
      var soon = node.querySelector('[data-rel-soon]');
      if (soon) soon.hidden = true;
      rel.appendChild(node);
    });
  }

  /* the sticky order bar is a fixed overlay: give the page its exact height
     back as padding so nothing sits under it */
  var bar = document.querySelector('.orf-stickybar');
  if (bar) {
    var setBarHeight = function () {
      document.documentElement.style.setProperty('--stickybar-h', bar.offsetHeight + 'px');
    };
    setBarHeight();
    window.addEventListener('resize', setBarHeight);
    window.addEventListener('load', setBarHeight);
  }

  document.title = p.name + ' — Orfalis';
})();
