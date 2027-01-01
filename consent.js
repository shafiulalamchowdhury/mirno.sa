/* ==========================================================================
   Mirno Venture Company — Cookie Consent & Analytics Gate (mirno.sa)
   Consent-first (GDPR / ePrivacy / Saudi PDPL / Google Consent Mode v2)
   Zero non-essential tracking executes before explicit user opt-in.
   ========================================================================== */

(() => {
  'use strict';

  const CONSENT_KEY = 'mirno-cookie-consent';
  const CONSENT_VERSION = '2027-01';
  // Replace with your live GA4 Measurement ID when deploying (e.g. 'G-XXXXXXXXXX').
  // Leaving it empty keeps Consent Mode wired without making external network requests.
  const GA_MEASUREMENT_ID = '';

  const copy = {
    en: {
      banner_aria: 'Cookie consent notice',
      banner_kicker: 'PRIVACY & COOKIES',
      banner_text: 'We use strictly necessary storage so this site works properly (such as saving your language choice). With your permission, we also use analytics cookies (e.g. Google Analytics) to understand aggregate site traffic. We never sell your data.',
      banner_link: 'Read Cookie Policy',
      btn_accept: 'Accept Analytics',
      btn_reject: 'Reject Non-Essential',
      btn_customize: 'Customize',
      modal_kicker: 'PREFERENCES',
      modal_title: 'Cookie Settings',
      modal_intro: 'Choose which categories of cookies and browser storage you allow on mirno.sa. You can change or withdraw your consent at any time.',
      cat_essential_title: 'Strictly Necessary Storage',
      cat_essential_badge: 'Always Active',
      cat_essential_desc: 'Required for core functionality such as language preference (EN/AR) and storing your cookie consent choice. Cannot be disabled.',
      cat_analytics_title: 'Analytics & Performance',
      cat_analytics_badge: 'Optional',
      cat_analytics_desc: 'Helps us measure aggregate traffic and page performance using privacy-configured analytics (such as Google Analytics). Disabled by default until you opt in.',
      btn_save: 'Save Preferences',
      btn_close_aria: 'Close cookie settings',
      status_unset: 'Not set yet (analytics blocked by default)',
      status_accepted: 'Analytics accepted',
      status_rejected: 'Non-essential cookies rejected (essential only)',
      saved_announcement: 'Cookie preferences saved.',
      updated_label: 'Last updated',
    },
    ar: {
      banner_aria: 'إشعار ملفات تعريف الارتباط',
      banner_kicker: 'الخصوصية وملفات تعريف الارتباط',
      banner_text: 'نستخدم تخزيناً ضرورياً فقط لضمان عمل الموقع بشكل صحيح (مثل حفظ اللغة المفضلة). وبموافقتك فقط نستخدم ملفات تعريف ارتباط تحليلية (مثل Google Analytics) لفهم الزيارات الإجمالية. لا نبيع بياناتك مطلقاً.',
      banner_link: 'اقرأ سياسة ملفات تعريف الارتباط',
      btn_accept: 'قبول التحليلات',
      btn_reject: 'رفض غير الضروري',
      btn_customize: 'تخصيص',
      modal_kicker: 'التفضيلات',
      modal_title: 'إعدادات ملفات تعريف الارتباط',
      modal_intro: 'اختر فئات ملفات تعريف الارتباط وتخزين المتصفح التي تسمح بها على موقع mirno.sa. يمكنك تغيير موافقتك أو سحبها في أي وقت.',
      cat_essential_title: 'التخزين الضروري للغاية',
      cat_essential_badge: 'مفعّل دائماً',
      cat_essential_desc: 'مطلوب للوظائف الأساسية مثل حفظ اللغة المختارة (EN/AR) وتخزين اختيارك بشأن ملفات تعريف الارتباط. لا يمكن تعطيله.',
      cat_analytics_title: 'التحليلات والأداء',
      cat_analytics_badge: 'اختياري',
      cat_analytics_desc: 'يساعدنا على قياس الزيارات الإجمالية وأداء الصفحات باستخدام أدوات تحليل مضبوطة للخصوصية (مثل Google Analytics). معطّل افتراضياً حتى توافق.',
      btn_save: 'حفظ التفضيلات',
      btn_close_aria: 'إغلاق إعدادات ملفات تعريف الارتباط',
      status_unset: 'لم يتم الاختيار بعد (التحليلات متوقفة افتراضياً)',
      status_accepted: 'تمت الموافقة على التحليلات',
      status_rejected: 'تم رفض غير الضروري (الأساسية فقط)',
      saved_announcement: 'تم حفظ تفضيلات ملفات تعريف الارتباط.',
      updated_label: 'آخر تحديث',
    },
  };

  let gaLoaded = false;

  function getLang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function ct(key) {
    const lang = getLang();
    return copy[lang]?.[key] ?? copy.en[key] ?? key;
  }

  function readConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === CONSENT_VERSION && typeof parsed.analytics === 'boolean') {
        return parsed;
      }
    } catch {
      // Ignore storage parsing errors
    }
    return null;
  }

  function writeConsent(analytics) {
    const record = {
      essential: true,
      analytics: Boolean(analytics),
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage access errors
    }
    applyConsentSignals(record);
    updateConsentStatusUI(record);
    return record;
  }

  /* Google Consent Mode v2 baseline (denied until explicit opt-in) */
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });

  function loadGoogleAnalyticsIfConfigured() {
    if (gaLoaded || !GA_MEASUREMENT_ID) return;
    gaLoaded = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  function applyConsentSignals(record) {
    const state = record?.analytics ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: state,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    if (record?.analytics) {
      loadGoogleAnalyticsIfConfigured();
    }
    window.dispatchEvent(new CustomEvent('mirno:consent-changed', { detail: record }));
  }

  /* Build accessible banner & modal once */
  const banner = document.createElement('aside');
  banner.id = 'cookie-banner';
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-label', ct('banner_aria'));
  banner.hidden = true;
  banner.innerHTML = `
    <div class="cookie-banner-inner">
      <div class="cookie-banner-copy">
        <p class="cookie-banner-kicker" data-consent-text="banner_kicker"></p>
        <p class="cookie-banner-text">
          <span data-consent-text="banner_text"></span>
          <a href="legal.html#cookies" class="cookie-policy-link" data-consent-text="banner_link"></a>
        </p>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="btn btn-primary cookie-btn" data-consent-action="accept" data-consent-text="btn_accept"></button>
        <button type="button" class="btn btn-outline-dark cookie-btn" data-consent-action="reject" data-consent-text="btn_reject"></button>
        <button type="button" class="btn cookie-btn-subtle" data-consent-action="customize" data-consent-text="btn_customize"></button>
      </div>
    </div>
  `;

  const modal = document.createElement('dialog');
  modal.id = 'cookie-modal';
  modal.className = 'modal-dialog modal-reader';
  modal.setAttribute('closedby', 'any');
  modal.setAttribute('aria-labelledby', 'cookie-modal-title');
  modal.innerHTML = `
    <div class="modal-shell">
      <div class="modal-header">
        <div>
          <p class="section-index">
            <span class="index-num tabular">MIRNO</span>
            <span class="index-slash" aria-hidden="true">/</span>
            <span data-consent-text="modal_kicker"></span>
          </p>
          <h2 class="modal-title" id="cookie-modal-title" data-consent-text="modal_title"></h2>
        </div>
        <button type="button" class="modal-close" data-cookie-close aria-label="">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" stroke-width="1.5" />
          </svg>
        </button>
      </div>

      <p class="cookie-modal-intro" data-consent-text="modal_intro"></p>

      <div class="cookie-categories">
        <div class="cookie-category">
          <div class="cookie-category-head">
            <div>
              <h3 class="cookie-category-title" data-consent-text="cat_essential_title"></h3>
              <span class="cookie-badge cookie-badge-required" data-consent-text="cat_essential_badge"></span>
            </div>
            <input type="checkbox" class="cookie-switch" checked disabled aria-label="Strictly Necessary Storage">
          </div>
          <p class="cookie-category-desc" data-consent-text="cat_essential_desc"></p>
        </div>

        <label class="cookie-category cookie-category-toggle" for="cookie-analytics-toggle">
          <div class="cookie-category-head">
            <div>
              <h3 class="cookie-category-title" data-consent-text="cat_analytics_title"></h3>
              <span class="cookie-badge" data-consent-text="cat_analytics_badge"></span>
            </div>
            <input type="checkbox" id="cookie-analytics-toggle" class="cookie-switch">
          </div>
          <p class="cookie-category-desc" data-consent-text="cat_analytics_desc"></p>
        </label>
      </div>

      <div class="cookie-modal-actions">
        <button type="button" class="btn btn-primary" data-consent-save data-consent-text="btn_save"></button>
        <button type="button" class="btn btn-outline-dark" data-consent-modal-reject data-consent-text="btn_reject"></button>
        <button type="button" class="btn btn-outline-dark" data-consent-modal-accept data-consent-text="btn_accept"></button>
      </div>
    </div>
  `;

  document.body.append(banner, modal);

  const analyticsCheckbox = modal.querySelector('#cookie-analytics-toggle');

  function syncBannerLanguage() {
    banner.setAttribute('aria-label', ct('banner_aria'));
    modal.querySelector('[data-cookie-close]')?.setAttribute('aria-label', ct('btn_close_aria'));

    document.querySelectorAll('[data-consent-text]').forEach((el) => {
      const key = el.dataset.consentText;
      el.textContent = ct(key);
    });

    updateConsentStatusUI(readConsent());
  }

  function updateConsentStatusUI(record) {
    document.querySelectorAll('[data-consent-status]').forEach((el) => {
      if (!record) {
        el.textContent = ct('status_unset');
      } else {
        const label = record.analytics ? ct('status_accepted') : ct('status_rejected');
        const dateStr = record.timestamp ? record.timestamp.slice(0, 10) : '';
        el.textContent = dateStr ? `${label} — ${ct('updated_label')}: ${dateStr}` : label;
      }
    });
  }

  function announce(msg) {
    const region = document.getElementById('live-announcer');
    if (!region) return;
    region.textContent = '';
    setTimeout(() => {
      region.textContent = msg;
    }, 50);
  }

  function openPreferences() {
    const current = readConsent();
    if (analyticsCheckbox) analyticsCheckbox.checked = Boolean(current?.analytics);
    modal.showModal();
  }

  /* Wire actions */
  banner.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-consent-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.consentAction;
    if (action === 'accept') {
      writeConsent(true);
      banner.hidden = true;
      announce(ct('saved_announcement'));
    } else if (action === 'reject') {
      writeConsent(false);
      banner.hidden = true;
      announce(ct('saved_announcement'));
    } else if (action === 'customize') {
      openPreferences();
    }
  });

  modal.querySelector('[data-cookie-close]')?.addEventListener('click', () => modal.close());

  modal.querySelector('[data-consent-save]')?.addEventListener('click', () => {
    writeConsent(Boolean(analyticsCheckbox?.checked));
    banner.hidden = true;
    modal.close();
    announce(ct('saved_announcement'));
  });

  modal.querySelector('[data-consent-modal-reject]')?.addEventListener('click', () => {
    writeConsent(false);
    banner.hidden = true;
    modal.close();
    announce(ct('saved_announcement'));
  });

  modal.querySelector('[data-consent-modal-accept]')?.addEventListener('click', () => {
    writeConsent(true);
    banner.hidden = true;
    modal.close();
    announce(ct('saved_announcement'));
  });

  // Light-dismiss fallback for browsers without closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const outside = (e) => {
      const r = modal.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    modal.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    modal.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) modal.close();
    });
  }

  // Any button/link with [data-open-cookie-settings] opens preferences
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-cookie-settings]');
    if (!trigger) return;
    e.preventDefault();
    openPreferences();
  });

  // Re-sync text when <html lang="..."> changes via the site's EN/AR toggle
  const langObserver = new MutationObserver(() => syncBannerLanguage());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // Expose minimal API for legal.html & debugging
  window.mirnoConsent = {
    get: readConsent,
    openPreferences,
    acceptAll: () => {
      writeConsent(true);
      banner.hidden = true;
    },
    rejectNonEssential: () => {
      writeConsent(false);
      banner.hidden = true;
    },
  };

  /* Initialize */
  syncBannerLanguage();
  const existing = readConsent();
  if (existing) {
    applyConsentSignals(existing);
  } else {
    banner.hidden = false;
  }
})();
