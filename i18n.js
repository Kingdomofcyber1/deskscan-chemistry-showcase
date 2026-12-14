/* DeskScan shared i18n/accessibility enhancements — Ali Zahran, beginner & AI-assisted.
   Enhances every page that loads it: skip link, aria-pressed on toggles,
   placeholder/title translation, dynamic-result re-translation on language
   switch, cross-site footer links, and visible focus. No tracking, no data. */
(function () {
  var TITLES = {
    en: document.title,
    ar: document.title.replace('DeskScan Chemistry', 'DeskScan للكيمياء')
      .replace('General Physics Tools', 'أدوات الفيزياء العامة')
      .replace('Programming Study Hub', 'مركز مذاكرة البرمجة')
      .replace('Kings Shop', 'متجر الملوك')
  };
  var PLACEHOLDERS = [
    ['Oxygen, Fe, 26, حديد', 'Oxygen, Fe, 26, حديد'],
    ['Ca(OH)2', 'Ca(OH)2'],
    ['CH4 + O2 -> CO2 + H2O', 'CH4 + O2 -> CO2 + H2O']
  ];
  function lang() { return document.documentElement.lang === 'ar' ? 'ar' : 'en'; }
  function apply() {
    var l = lang();
    document.title = TITLES[l] || TITLES.en;
    var lb = document.getElementById('langBtn');
    if (lb) {
      lb.setAttribute('aria-pressed', l === 'ar' ? 'true' : 'false');
      lb.setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    }
    var tb = document.getElementById('themeBtn');
    if (tb) {
      tb.setAttribute('aria-pressed', document.body.classList.contains('dark') ? 'true' : 'false');
      tb.setAttribute('aria-label', l === 'ar' ? 'تبديل الوضع الليلي' : 'Toggle dark mode');
    }
    document.querySelectorAll('input[placeholder]').forEach(function (inp) {
      inp.setAttribute('dir', 'ltr');
    });
    document.querySelectorAll('.result.show, .opt, .flash').forEach(function (el) {
      el.setAttribute('aria-live', 'polite');
    });
  }
  function rerunVisibleResults() {
    /* Re-click calculator buttons whose result is visible so dynamic
       text is regenerated in the new language. */
    var map = {
      molarResult: 'molarBtn', balResult: 'balBtn', dilResult: 'dilBtn',
      moleResult: 'moleBtn', lrResult: 'lrBtn', phCalcResult: 'phCalcBtn',
      solResult: 'solBtn', rateResult: 'rateBtn', firstResult: 'firstBtn',
      arrResult: 'arrBtn', cellResult: 'cellBtn', nernstResult: 'nernstBtn',
      farResult: 'farBtn', beerResult: 'beerBtn', stereoResult: 'stereoBtn',
      dResult: 'dBtn', hamResult: 'hamBtn', microResult: 'microBtn',
      mmResult: 'mmBtn', catResult: 'catBtn', nanoResult: 'nanoBtn',
      cemResult: 'cemBtn', densResult: 'densBtn', coulResult: 'coulBtn',
      fieldResult: 'fieldBtn', capResult: 'capBtn', ohmResult: 'ohmBtn',
      magResult: 'magBtn', binResult: 'binBtn', loopResult: 'loopBtn'
    };
    Object.keys(map).forEach(function (rid) {
      var r = document.getElementById(rid);
      var b = document.getElementById(map[rid]);
      if (r && b && r.classList.contains('show')) b.click();
    });
    if (typeof updatePH === 'function') { try { updatePH(); } catch (e) {} }
  }
  function init() {
    var style = document.createElement('style');
    style.textContent = ':focus-visible{outline:3px solid #f9a825;outline-offset:2px}' +
      '.skip-link{position:absolute;inset-inline-start:12px;top:-60px;background:#0d47a1;color:#fff;' +
      'padding:10px 16px;border-radius:0 0 10px 10px;z-index:99;text-decoration:none;font-weight:700}' +
      '.skip-link:focus{top:0}' +
      '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}';
    document.head.appendChild(style);
    var main = document.querySelector('main');
    if (main && !document.querySelector('.skip-link')) {
      if (!main.id) main.id = 'main';
      var skip = document.createElement('a');
      skip.className = 'skip-link';
      skip.href = '#' + main.id;
      skip.textContent = lang() === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content';
      document.body.insertBefore(skip, document.body.firstChild);
    }
    var footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.cross-links')) {
      var p = document.createElement('p');
      p.className = 'cross-links';
      p.innerHTML = '<a href="https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/">🧪 DeskScan</a> · ' +
        '<a href="https://kingdomofcyber1.github.io/General-Physics-/">⚛️ Physics</a> · ' +
        '<a href="https://kingdomofcyber1.github.io/programming/">💻 Programming</a> · ' +
        '<a href="https://kingdomofcyber1.github.io/Kings-shop/">👑 Kings Shop</a> · ' +
        '<a href="https://github.com/Kingdomofcyber1">GitHub</a> · ' + '<a href="https://www.linkedin.com/in/ali-ahmed-zahran/">LinkedIn</a>';
      footer.appendChild(p);
    }
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () {
      setTimeout(function () { apply(); rerunVisibleResults(); }, 0);
    });
    var tb = document.getElementById('themeBtn');
    if (tb) tb.addEventListener('click', function () { setTimeout(apply, 0); });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Gas page dynamic results + gas cross-link */
(function(){function wire(){var lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',function(){setTimeout(function(){[['gasResult','gasBtn'],['combResult','combBtn'],['gibResult','gibBtn'],['qResult','qBtn']].forEach(function(p){var r=document.getElementById(p[0]),b=document.getElementById(p[1]);if(r&&b&&r.classList.contains('show'))b.click()})},0)});var f=document.querySelector('footer .cross-links');if(f&&!f.querySelector('a[href$="gas.html"]')){f.insertAdjacentHTML('beforeend',' · <a href="https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/gas.html">🌡️ Gas Laws</a>')}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire()})();

/* Translate remaining plain labels (symbols/units stay) */
(function(){var MAP=[['Order m','الرتبة m'],['Order n','الرتبة n'],['same units as k','نفس وحدات k'],['Current I','التيار I'],['Time t','الوقت t'],['Molar mass M','الكتلة المولية M'],['electrons','إلكترونات'],['cathode','المهبط'],['anode','المصعد'],['Decimal number','عدد عشري'],['Loop limit n','حد الحلقة n'],['Charge q','الشحنة q'],['Distance r','المسافة r'],['Capacitance C','السعة C'],['Voltage V','الجهد V'],['Resistance R','المقاومة R'],['Magnetic field B','المجال المغناطيسي B'],['Velocity v','السرعة v'],['Mass m','الكتلة m'],['Dark Mode','الوضع الليلي'],['Physics','الفيزياء'],['Programming','البرمجة']];function run(){if(document.documentElement.lang!=='ar')return;document.querySelectorAll('label,button,a,option').forEach(function(el){if(el.hasAttribute('data-en'))return;MAP.forEach(function(p){if(el.textContent.indexOf(p[0])>-1)el.textContent=el.textContent.split(p[0]).join(p[1])})})}function wire(){run();var lb=document.getElementById('langBtn');if(lb)lb.addEventListener('click',function(){setTimeout(run,50)})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire()})();
