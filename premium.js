/* ============================================================
   premium.js
   الباقة الكاملة: حالة الشراء + قفل المستويات + شاشة الشراء
   مشترك بين كل صفحات التطبيق (global زي progress.js)

   كودولار -> الصفحة (عن طريق GoToUrl بـ javascript:...):
     activatePremium()          بعد ما الشراء يتأكد (أو عند فتح التطبيق لو المستخدم مشتري)
     deactivatePremium()        لو الشراء اتلغى أو اتسترد
     setPremiumPrice('99 ج.م')  السعر زي ما جوجل بلاي بيرجعه
     setPurchase('TOKEN','PRODUCT_ID')  إثبات الشراء (Purchase Token) عشان الـWorker يسلّم البيانات

   الصفحة -> كودولار (عن طريق WebViewString):
     'BUY_PREMIUM'              المستخدم دوس "افتح الباقة"
     'RESTORE_PREMIUM'          المستخدم دوس "استرجاع مشترياتي"
   ============================================================ */
(function () {
  /* مفتاح التشغيل الرئيسي: false = الباقة مقفولة ومخفية وكل حاجة شغالة زي ما هي.
     غيّره لـ true بس لما المستويات الجديدة تكون جاهزة والشراء متجرّب على جوجل بلاي. */
  var ENABLED = false;

  /* عنوان الـWorker اللي بيسلّم بيانات المستويات المدفوعة (بدون / في الآخر).
     فاضي = البيانات بتتحمّل مباشرة من نفس الموقع (GitHub) — للتجربة قبل تجهيز الـWorker. */
  var GATE_URL = 'https://taallim-gate.gsayed95.workers.dev';
  /* نفس قيمة APP_KEY اللي حاطّها كـSecret في الـWorker (فاضي = مش بيتبعت) */
  var APP_KEY = '';

  var KEY = 'taallim_premium_v1';
  var PRICE_KEY = 'taallim_premium_price';

  /* المستويات اللي جوه الباقة. HSK30_1 مجاني فمش هنا. */
  function isPremiumLevel(label) {
    if (label === 'HSK5') return true;
    return /^HSK30_[2-5]$/.test(label);   /* المستويات 2 إلى 5 فقط. المستويات 6-9 لاحقًا بحزمة منفصلة */
  }

  /* معاينة المطوّر: لو مفتاح التجربة محفوظ على الجهاز، الباقة بتظهر كأنها مفعّلة (للشاشة بس).
     البيانات لسه بيرفضها الـWorker لو المفتاح غلط، فمفيش حماية بتتأثر. */
  function devPreview() {
    try { return !!localStorage.getItem('taallim_dev_key'); } catch (e) { return false; }
  }

  /* وضع تجربة الباقة على جهازك أنتِ بس: بيشغّل الباقة (شاشة الشراء والأقفال) من غير ما ENABLED يتغيّر للناس.
     بيتفعّل/يتقفل بـ7 ضغطات سريعة على الركن العلوي الأيسر من الشاشة (مربع 80×80). المستخدم العادي مش هيحس بحاجة. */
  var PREVIEW_KEY = 'taallim_preview';
  function previewOn() {
    try { return localStorage.getItem(PREVIEW_KEY) === '1'; } catch (e) { return false; }
  }
  function enabledNow() { return ENABLED || previewOn(); }

  (function previewGesture() {
    var taps = 0, timer = null;
    document.addEventListener('click', function (e) {
      if (e.clientX > 80 || e.clientY > 80) { taps = 0; return; }
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 5000);
      if (taps >= 7) {
        taps = 0;
        var on = !previewOn();
        try { if (on) localStorage.setItem(PREVIEW_KEY, '1'); else localStorage.removeItem(PREVIEW_KEY); } catch (x) {}
        var d = document.createElement('div');
        d.textContent = on ? 'وضع تجربة الباقة: شغّال' : 'وضع تجربة الباقة: مقفول';
        d.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#222;color:#fff;padding:10px 16px;border-radius:8px;z-index:99999;font:14px Tahoma,Arial,sans-serif';
        document.body.appendChild(d);
        setTimeout(function () { location.reload(); }, 1200);
      }
    }, true);
  })();

  function isPremium() {
    try { return devPreview() || localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }

  function setPremium(on) {
    try {
      if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY);
    } catch (e) {}
    window.dispatchEvent(new Event('premiumchange'));
    if (on) closePaywall();
  }

  function isLevelLocked(label) {
    return enabledNow() && isPremiumLevel(label) && !isPremium();
  }

  function getPrice() {
    try { return localStorage.getItem(PRICE_KEY) || ''; } catch (e) { return ''; }
  }

  function sendToApp(msg) {
    if (window.AppInventor && typeof window.AppInventor.setWebViewString === 'function') {
      window.AppInventor.setWebViewString(msg);
      return true;
    }
    return false;
  }

  /* ---------------- شاشة الشراء ---------------- */
  var STYLE_ID = 'tp-style';
  var MODAL_ID = 'tp-modal';
  var currentBack = null;

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent =
      '#tp-modal{position:fixed;inset:0;z-index:2000;background:rgba(36,31,22,.55);display:flex;align-items:flex-end;justify-content:center;font-family:"Tajawal",sans-serif;direction:rtl}' +
      '#tp-modal .tp-sheet{background:#FFFFFF;color:#241F16;width:100%;max-width:480px;border-radius:24px 24px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(0,0,0,.25)}' +
      '#tp-modal h2{font-family:"Amiri",serif;font-size:1.35rem;margin-bottom:6px}' +
      '#tp-modal .tp-sub{font-size:.85rem;color:#5C5240;line-height:1.7;margin-bottom:14px}' +
      '#tp-modal ul{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:10px}' +
      '#tp-modal li{display:flex;gap:10px;align-items:flex-start;font-size:.9rem;line-height:1.6;font-weight:700}' +
      '#tp-modal li small{display:block;font-weight:400;color:#7A7260;font-size:.78rem}' +
      '#tp-modal .tp-ic{font-size:1.2rem;line-height:1.4}' +
      '#tp-modal .tp-price{text-align:center;font-size:1.1rem;font-weight:900;color:#8C2C22;margin:4px 0 12px}' +
      '#tp-modal button{width:100%;border:none;border-radius:14px;padding:13px;font-family:"Tajawal",sans-serif;font-size:.95rem;font-weight:800;cursor:pointer}' +
      '#tp-modal .tp-buy{background:#B23A2E;color:#FBF6EA}' +
      '#tp-modal .tp-buy:active{background:#8C2C22}' +
      '#tp-modal .tp-link{background:transparent;color:#5C5240;font-weight:700;font-size:.82rem;padding:10px}' +
      '#tp-modal .tp-msg{display:none;text-align:center;font-size:.8rem;color:#8C2C22;margin-bottom:8px;line-height:1.6}';
    document.head.appendChild(st);
  }

  function showPaywall(opts) {
    opts = opts || {};
    currentBack = opts.backHref || null;
    injectStyle();
    closeModalOnly();

    var price = getPrice();
    var wrap = document.createElement('div');
    wrap.id = MODAL_ID;
    wrap.innerHTML =
      '<div class="tp-sheet" role="dialog" aria-modal="true" aria-labelledby="tp-title">' +
        '<h2 id="tp-title">الباقة الكاملة</h2>' +
        '<p class="tp-sub">شراء لمرة واحدة يفتح لك كل ما يلي:</p>' +
        '<ul>' +
          '<li><span class="tp-ic">📘</span><span>مستوى HSK5 (المنهج القديم)<small>125 درسًا و1255 كلمة</small></span></li>' +
          '<li><span class="tp-ic">🆕</span><span>مستويات HSK 3.0 من 2 إلى 5<small>دروس المستوى 5 تُضاف تباعًا حتى تكتمل</small></span></li>' +
          '<li><span class="tp-ic">✅</span><span>ما هو مجاني الآن يبقى مجانيًا<small>HSK1 إلى HSK4 (المنهج القديم) والمستوى الأول من HSK 3.0</small></span></li>' +
        '</ul>' +
        (price ? '<div class="tp-price" id="tp-price">' + price + '</div>' : '<div class="tp-price" id="tp-price" style="display:none"></div>') +
        '<div class="tp-msg" id="tp-msg"></div>' +
        '<button class="tp-buy" id="tp-buy" type="button">افتح الباقة</button>' +
        '<button class="tp-link" id="tp-restore" type="button">استعادة مشترياتي</button>' +
        '<button class="tp-link" id="tp-close" type="button">ليس الآن</button>' +
      '</div>';
    document.body.appendChild(wrap);

    document.getElementById('tp-buy').addEventListener('click', function () {
      if (!sendToApp('BUY_PREMIUM')) showMsg('الشراء متاح داخل التطبيق فقط.');
    });
    document.getElementById('tp-restore').addEventListener('click', function () {
      if (!sendToApp('RESTORE_PREMIUM')) showMsg('الاستعادة متاحة داخل التطبيق فقط.');
    });
    document.getElementById('tp-close').addEventListener('click', function () {
      closeModalOnly();
      if (currentBack) window.location.href = currentBack;
    });
  }

  function showMsg(t) {
    var m = document.getElementById('tp-msg');
    if (m) { m.textContent = t; m.style.display = 'block'; }
  }

  function closeModalOnly() {
    var old = document.getElementById(MODAL_ID);
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  function closePaywall() {
    closeModalOnly();
  }

  /* أي لينك عليه data-premium-level="HSK5" يتقفل لو مش مشترك */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-premium-level]') : null;
    if (!a) return;
    if (isLevelLocked(a.getAttribute('data-premium-level'))) {
      e.preventDefault();
      showPaywall();
    }
  }, true);

  /* ---------------- بيانات المستويات المدفوعة عن طريق الـWorker ---------------- */
  var PURCHASE_KEY = 'taallim_purchase_v1';
  var DEVKEY_KEY = 'taallim_dev_key';
  function setPurchase(token, productId){
    try { localStorage.setItem(PURCHASE_KEY, JSON.stringify({ t:String(token), p:String(productId || '') })); } catch (e) {}
  }
  function getPurchase(){
    try { return JSON.parse(localStorage.getItem(PURCHASE_KEY) || 'null'); } catch (e) { return null; }
  }
  /* تحميل متزامن: الصفحات القديمة بتكمل زي ما هي. بترجّع true لو اتحمّلت البيانات. */
  function requirePaid(file){
    var url = GATE_URL ? GATE_URL.replace(/\/$/, '') + '/data/' + file : file;
    try {
      var x = new XMLHttpRequest();
      x.open('GET', url, false);
      if (GATE_URL){
        var pu = getPurchase(), dk = null;
        try { dk = localStorage.getItem(DEVKEY_KEY); } catch (e) {}
        if (pu){ x.setRequestHeader('X-Purchase-Token', pu.t); x.setRequestHeader('X-Product-Id', pu.p); }
        if (dk) x.setRequestHeader('X-Dev-Key', dk);
        if (APP_KEY) x.setRequestHeader('X-App-Key', APP_KEY);
      }
      x.send(null);
      if (x.status >= 200 && x.status < 300 && x.responseText){
        var s = document.createElement('script');
        s.text = x.responseText;
        document.head.appendChild(s);
        return true;
      }
    } catch (e) {}
    return false;
  }

  /* ---------------- واجهة عامة + نداءات كودولار ---------------- */
  window.TaallimPremium = {
    get enabled() { return enabledNow() || devPreview(); },
    isPremium: isPremium,
    isLevelLocked: isLevelLocked,
    showPaywall: showPaywall,
    setPremium: setPremium,
    requirePaid: requirePaid,
    setPurchase: setPurchase
  };
  window.setPurchase = setPurchase;   /* كودولار: javascript:setPurchase('TOKEN','PRODUCT_ID') بعد الشراء */
  window.activatePremium = function () { setPremium(true); };
  window.deactivatePremium = function () { setPremium(false); };
  window.setPremiumPrice = function (text) {
    try { localStorage.setItem(PRICE_KEY, String(text)); } catch (e) {}
    var el = document.getElementById('tp-price');
    if (el) { el.textContent = text; el.style.display = 'block'; }
  };
})();
