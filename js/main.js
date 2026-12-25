// NeighbourGood website, v2.0.0
// Theme switch, phone menu, "What do you have at home?", message texts,
// Blue Sky / Red Sky switch, copy buttons. The page reads fine without it.

(function () {
  'use strict';

  var root = document.documentElement;

  function all(selector, parent) {
    return Array.prototype.slice.call((parent || document).querySelectorAll(selector));
  }

  function press(buttons, active) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === active)); });
  }

  // --- Theme: follows the system until the visitor chooses ---
  var themeButton = document.querySelector('.theme-toggle');

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeButton) themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function storedTheme() {
    try { return localStorage.getItem('ng-theme'); } catch (e) { return null; }
  }

  setTheme(root.getAttribute('data-theme'));

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('ng-theme', next); } catch (e) { /* private mode: lasts for this page */ }
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!storedTheme()) setTheme(e.matches ? 'dark' : 'light');
  });

  // --- Phone menu: closes after a choice, on Escape and on a tap outside ---
  var menu = document.querySelector('.nav-menu');
  if (menu) {
    document.addEventListener('click', function (e) {
      if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }

  // --- What do you have at home? ---
  var chips = all('.chip');
  var sum = document.querySelector('.chips-sum');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      var have = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; });
      if (!have.length) {
        sum.textContent = 'Nothing yet? You can still join and borrow.';
      } else if (have.length === 1) {
        var thing = have[0].textContent.toLowerCase();
        sum.textContent = 'Your ' + thing + ' could save a neighbour a trip to the shop.';
      } else {
        sum.textContent = have.length + ' things your neighbours might not need to buy.';
      }
    });
  });

  // --- Ready-made messages ---
  var tabs = all('[data-message]');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      press(tabs, tab);
      all('.message').forEach(function (m) {
        var open = m.id === tab.getAttribute('data-message');
        m.classList.toggle('is-open', open);
        m.classList.toggle('is-closed', !open);
      });
    });
  });

  // --- Blue Sky / Red Sky ---
  var crisis = document.querySelector('.crisis');
  var skies = all('.sky-switch button');
  var street = crisis && crisis.querySelector('.street');
  var streetLabels = street && {
    red: street.getAttribute('aria-label'),
    blue: document.querySelector('.hero-top .street').getAttribute('aria-label')
  };
  skies.forEach(function (button) {
    button.addEventListener('click', function () {
      var sky = button.getAttribute('data-sky');
      press(skies, button);
      crisis.setAttribute('data-sky', sky);
      street.setAttribute('aria-label', streetLabels[sky]);
    });
  });

  // --- Copy buttons ---
  function copyText(source) {
    var parts = all('p', source);
    if (!parts.length) return source.textContent.trim();
    return parts.map(function (p) { return p.textContent.trim(); }).join('\n\n');
  }

  all('[data-copy]').forEach(function (button) {
    var note = button.parentNode.querySelector('[role="status"]');
    var timer;

    function say(text) {
      note.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(function () { note.textContent = ''; }, 4000);
    }

    button.addEventListener('click', function () {
      var box = button.closest('.message, .command');
      var text = copyText(box.querySelector(button.getAttribute('data-copy')));
      if (!navigator.clipboard) {
        say('Your browser blocks copying. Select the text instead.');
        return;
      }
      navigator.clipboard.writeText(text).then(
        function () { say('Copied'); },
        function () { say('Your browser blocks copying. Select the text instead.'); }
      );
    });
  });
})();
