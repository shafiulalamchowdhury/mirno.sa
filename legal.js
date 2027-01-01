/* ==========================================================================
   Mirno Venture Company — Legal Page Bilingual Layer (legal.html)
   Pure Vanilla ES6 · Syncs language via shared localStorage ('mirno-lang')
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'mirno-lang';

  const i18n = {
    en: {
      page_title: 'Legal, Privacy & Cookie Policy | Mirno Venture Company',
      skip_to_content: 'Skip to main content',
      legal_nav_aria: 'Legal navigation',
      toc_aria: 'On this page',
      legal_links_aria: 'Legal links',
      back_home: 'Back to Home',
      cr_label: 'CR',
      footer_copyright: '© 2027 Mirno Venture Company. All rights reserved.',
      link_privacy: 'Privacy Policy',
      link_cookies: 'Cookie Policy',
      link_terms: 'Terms of Use',
      link_cookie_settings: 'Cookie Settings',

      legal_kicker: 'Transparency & Compliance',
      legal_title: 'Privacy, Cookies & Terms',
      legal_lead: 'Plain-language policies covering how Mirno Venture Company handles contact inquiries, optional analytics cookies, and website use under the Saudi Personal Data Protection Law (PDPL) and international privacy standards (GDPR / ePrivacy).',
      meta_effective_label: 'Effective Date:',
      meta_effective_date: '1 January 2027',
      meta_controller_label: 'Data Controller:',
      meta_controller_name: 'Mirno Venture Company',
      meta_contact_label: 'Privacy Contact:',

      toc_heading: 'On This Page',
      toc_privacy: 'Privacy Policy',
      toc_cookies: 'Cookie Policy',
      toc_terms: 'Terms of Use',
      toc_compliance: 'Accessibility & Notices',
      summary_title: 'Short Summary',
      summary_1: 'We only collect personal data if you email or contact us.',
      summary_2: 'We never sell data or send unsolicited marketing.',
      summary_3: 'Updates are sent only if you explicitly ask for them.',
      summary_4: 'Analytics cookies remain off unless you opt in.',

      privacy_kicker: 'Data Protection',
      privacy_title: 'Privacy Policy',
      priv_1_title: '1. Who We Are (Data Controller)',
      priv_1_body: 'This website (mirno.sa) is operated by Mirno Venture Company, headquartered in the Kingdom of Saudi Arabia (Commercial Registration National Number: 7051849649). For any privacy questions or data requests, contact us at hello@mirno.sa.',
      priv_2_title: '2. What Data We Collect',
      priv_2_intro: 'Mirno Venture Company follows strict data minimization. We do not require accounts, do not run user profiles, and do not collect personal information while you browse this site unless you voluntarily contact us or opt in to analytics:',
      priv_2_li1: 'Direct inquiries & email contact: your name, organization, email address, optional phone/WhatsApp number, sector of interest, and message contents when you reach out to us.',
      priv_2_li2: 'Optional analytics data (only with your consent): aggregated usage metrics such as pages visited, approximate region, device/browser type, and referral source via analytics tools such as Google Analytics.',
      priv_2_li3: 'Technical server logs: standard transient IP address and request logs maintained briefly by our hosting infrastructure solely for security and uptime protection.',
      priv_3_title: '3. How We Use Your Information',
      priv_3_li1: 'To read, evaluate, and respond directly to your business, partnership, vendor, or general inquiry.',
      priv_3_li2: 'To send company updates only if you explicitly requested them.',
      priv_3_li3: 'To understand aggregated site performance when you consent to analytics cookies.',
      priv_3_li4: 'To comply with applicable legal obligations and maintain site security.',
      priv_no_sale: 'No Sale & No Unsolicited Marketing: We do not sell, rent, or trade your email address or personal data to third parties, and we do not enroll contacts in unsolicited promotional newsletters.',
      priv_4_title: '4. Lawful Basis (Saudi PDPL & GDPR)',
      priv_4_li1: 'Consent: for optional analytics cookies and any updates you explicitly ask to receive.',
      priv_4_li2: 'Legitimate interest / pre-contractual communication: to respond to inquiries you initiate with us.',
      priv_4_li3: 'Legal obligation: where retention or disclosure is required by applicable Saudi law or competent authorities.',
      priv_5_title: '5. Sharing, Processors & International Transfers',
      priv_5_body: 'We share data only with trusted service providers strictly necessary to operate our email, hosting, or (when consented) analytics infrastructure—such as Google Analytics—under appropriate confidentiality and data protection safeguards. Where data is processed outside the Kingdom of Saudi Arabia or the EEA, transfers are governed by applicable PDPL safeguards, standard contractual clauses (SCCs), or equivalent legal mechanisms.',
      priv_6_title: '6. Retention & Security',
      priv_6_body: 'Contact emails and inquiry records are retained only for as long as needed to handle your request, maintain any active business relationship, or satisfy statutory record-keeping requirements. We apply reasonable technical and organizational controls (HTTPS encryption, access restrictions, and minimal retention) to safeguard your information.',
      priv_7_title: '7. Your Privacy Rights',
      priv_7_intro: 'Under the Saudi Personal Data Protection Law (PDPL), GDPR, and similar international frameworks, you have the right to:',
      priv_7_li1: 'Be informed about and access the personal data we hold about you.',
      priv_7_li2: 'Request correction or completion of inaccurate information.',
      priv_7_li3: 'Request deletion (erasure) of your data where it is no longer required.',
      priv_7_li4: 'Withdraw consent at any time (for example, revoking analytics cookies or stopping requested updates).',
      priv_7_li5: 'Lodge a complaint with the Saudi Data & AI Authority (SDAIA) or your local data protection supervisory authority.',
      priv_7_contact: 'To exercise any right, email hello@mirno.sa with the subject line "Privacy Request". We will respond within the timeframes required by applicable law.',
      priv_8_title: "8. Children's Privacy",
      priv_8_body: 'This corporate holding website is intended for a general business and adult audience and does not knowingly collect personal data from children under 16 years of age (or under the applicable age of consent in your jurisdiction).',

      cookies_kicker: 'Tracking & Storage',
      cookies_title: 'Cookie Policy',
      cookies_intro: 'Cookies and browser local storage are small text entries saved on your device. On mirno.sa, non-essential analytics cookies are blocked by default until you grant explicit permission through our cookie banner or preferences dialog.',
      status_box_label: 'Your Current Consent Status',
      manage_cookies_btn: 'Manage Cookie Settings',
      table_caption: 'Cookies and local storage used on mirno.sa',
      th_name: 'Name',
      th_category: 'Category',
      th_purpose: 'Purpose',
      th_duration: 'Duration',
      cat_essential: 'Strictly Necessary',
      cat_analytics: 'Analytics (Optional)',
      row_lang_purpose: 'Stores your selected display language (English or Arabic RTL).',
      row_consent_purpose: 'Records your cookie consent preference and timestamp so the banner does not reappear on every page.',
      row_ga_purpose: 'Set by Google Analytics only after you click Accept Analytics, to measure aggregated visits and site performance.',
      dur_persistent: 'Persistent (localStorage)',
      dur_ga: 'Up to 2 years (or until withdrawn)',
      cookies_browser_title: 'Managing Cookies in Your Browser',
      cookies_browser_body: 'In addition to our Cookie Settings button above, you can delete or block cookies and local storage at any time through your browser settings. Please note that disabling strictly necessary storage may reset your selected language preference on each visit.',

      terms_kicker: 'Website Terms',
      terms_title: 'Terms of Use',
      terms_1_title: '1. Informational Purpose',
      terms_1_body: 'Content on mirno.sa is provided for general corporate information about Mirno Venture Company and its operating businesses. Nothing on this site constitutes a binding offer, investment prospectus, or legal, financial, or engineering advice.',
      terms_2_title: '2. Intellectual Property',
      terms_2_body: 'All branding, wordmarks (including MIRNO.), copy, layout, and original visual assets on this site belong to Mirno Venture Company or are used with permission. Third-party partner marks (such as IELTS, British Council, HostZo, and Saad Properties) remain the property of their respective owners.',
      terms_3_title: '3. External Links',
      terms_3_body: 'This website links to subsidiary domains (such as venture.edu.sa and mirno.tech) and external websites. Each separate website operates under its own terms and privacy policy; please review them directly when visiting those sites.',
      terms_4_title: '4. Limitation of Liability',
      terms_4_body: 'While we aim to keep information accurate and up to date, this website is provided "as is" without warranties of any kind. To the extent permitted by law, Mirno Venture Company is not liable for indirect or consequential losses arising from use of this site.',
      terms_5_title: '5. Governing Law & Jurisdiction',
      terms_5_body: 'These Terms of Use and any dispute relating to mirno.sa are governed by the laws of the Kingdom of Saudi Arabia, subject to the jurisdiction of the competent Saudi courts.',

      comp_kicker: 'Standards & Contact',
      comp_title: 'Accessibility, Security & Updates',
      comp_1_title: 'Accessibility Commitment',
      comp_1_body: 'We strive to keep mirno.sa accessible and usable across desktop, mobile, keyboard, and screen reader environments in both English (LTR) and Arabic (RTL). If you encounter any accessibility barrier, please email hello@mirno.sa so we can address it promptly.',
      comp_2_title: 'Policy Updates',
      comp_2_body: 'We may update these policies if our analytics setup, legal obligations, or site features change. Material updates will be reflected by updating the Effective Date at the top of this page and, where required, requesting renewed cookie consent.',
    },

    ar: {
      page_title: 'الخصوصية وملفات تعريف الارتباط والشروط | شركة ميرنو فينتشر',
      skip_to_content: 'انتقل إلى المحتوى الرئيسي',
      legal_nav_aria: 'التنقل القانوني',
      toc_aria: 'محتويات هذه الصفحة',
      legal_links_aria: 'روابط قانونية',
      back_home: 'العودة للرئيسية',
      cr_label: 'س.ت',
      footer_copyright: '© ٢٠٢٧ شركة ميرنو فينتشر. جميع الحقوق محفوظة.',
      link_privacy: 'سياسة الخصوصية',
      link_cookies: 'ملفات تعريف الارتباط',
      link_terms: 'شروط الاستخدام',
      link_cookie_settings: 'إعدادات الارتباط',

      legal_kicker: 'الشفافية والامتثال',
      legal_title: 'الخصوصية، ملفات الارتباط والشروط',
      legal_lead: 'سياسات واضحة توضح كيفية تعامل شركة ميرنو فينتشر مع استفسارات التواصل، وملفات التحليلات الاختيارية، واستخدام الموقع وفق نظام حماية البيانات الشخصية السعودي (PDPL) والمعايير الدولية (GDPR / ePrivacy).',
      meta_effective_label: 'تاريخ السريان:',
      meta_effective_date: '١ يناير ٢٠٢٧',
      meta_controller_label: 'جهة التحكم بالبيانات:',
      meta_controller_name: 'شركة ميرنو فينتشر',
      meta_contact_label: 'بريد الخصوصية:',

      toc_heading: 'محتويات الصفحة',
      toc_privacy: 'سياسة الخصوصية',
      toc_cookies: 'سياسة ملفات الارتباط',
      toc_terms: 'شروط الاستخدام',
      toc_compliance: 'إمكانية الوصول والتحديثات',
      summary_title: 'ملخص سريع',
      summary_1: 'نجمع البيانات فقط إذا أرسلت لنا بريداً إلكترونياً أو تواصلاً.',
      summary_2: 'لا نبيع بياناتك ولا نرسل رسائل تسويقية غير مرغوبة.',
      summary_3: 'لا نرسل أي تحديثات إلا إذا طلبت ذلك صراحة.',
      summary_4: 'ملفات التحليلات معطّلة افتراضياً حتى توافق عليها.',

      privacy_kicker: 'حماية البيانات',
      privacy_title: 'سياسة الخصوصية',
      priv_1_title: '١. من نحن (جهة التحكم بالبيانات)',
      priv_1_body: 'تُشغّل شركة ميرنو فينتشر هذا الموقع (mirno.sa) ومقرها المملكة العربية السعودية (الرقم الوطني للسجل التجاري: 7051849649). لأي استفسارات تتعلق بالخصوصية أو طلبات البيانات، يرجى مراسلتنا عبر hello@mirno.sa.',
      priv_2_title: '٢. ما البيانات التي نجمعها',
      priv_2_intro: 'تلتزم شركة ميرنو فينتشر بمبدأ تقليل البيانات؛ فلا نوفر حسابات مستخدمين ولا ننشئ ملفات تعريف شخصية، ولا نجمع بيانات شخصية أثناء تصفحك إلا إذا بادرت بالتواصل معنا أو وافقت على التحليلات:',
      priv_2_li1: 'الاستفسارات المباشرة والتواصل عبر البريد: الاسم والجهة والبريد الإلكتروني ورقم الجوال/واتساب الاختياري والقطاع ونص الرسالة عند تواصلك معنا.',
      priv_2_li2: 'بيانات التحليلات الاختيارية (بموافقتك فقط): مؤشرات استخدام إجمالية مثل الصفحات التي تمت زيارتها والمنطقة التقريبية ونوع الجهاز والمتصفح ومصدر الزيارة عبر أدوات مثل Google Analytics.',
      priv_2_li3: 'سجلات الخادم التقنية: سجلات عنوان IP والطلبات المؤقتة التي تحتفظ بها بنية الاستضافة لفترة وجيزة لأغراض الأمان واستمرارية التشغيل فقط.',
      priv_3_title: '٣. كيف نستخدم معلوماتك',
      priv_3_li1: 'لمراجعة والرد المباشر على استفسارك التجاري أو طلب الشراكة أو التواصل العام.',
      priv_3_li2: 'لإرسال تحديثات الشركة فقط إذا طلبت ذلك صراحة.',
      priv_3_li3: 'لفهم أداء الموقع بشكل إجمالي عند موافقتك على ملفات تعريف الارتباط التحليلية.',
      priv_3_li4: 'للامتثال للمتطلبات النظامية وحماية أمن الموقع.',
      priv_no_sale: 'عدم البيع وعدم التسويق غير المطلوب: لا نبيع ولا نؤجر ولا نتداول بريدك الإلكتروني أو بياناتك الشخصية لأي طرف ثالث، ولا نضيف جهات الاتصال إلى قوائم تسويقية غير مطلوبة.',
      priv_4_title: '٤. الأساس النظامي (PDPL وGDPR)',
      priv_4_li1: 'الموافقة الصريحة: لملفات تعريف الارتباط التحليلية الاختيارية وأي تحديثات تطلب استلامها.',
      priv_4_li2: 'المصلحة المشروعة / التواصل قبل التعاقد: للرد على الاستفسارات التي تبادر بإرسالها.',
      priv_4_li3: 'الالتزام النظامي: عندما تتطلب الأنظمة السعودية أو الجهات المختصة الاحتفاظ ببيانات أو الإفصاح عنها.',
      priv_5_title: '٥. المشاركة والمعالجون والنقل الدولي',
      priv_5_body: 'لا نشارك البيانات إلا مع مزودي خدمات موثوقين وضروريين لتشغيل البريد والاستضافة أو التحليلات (عند موافقتك مثل Google Analytics) وفق التزامات سرية وحماية مناسبة. وعند معالجة البيانات خارج المملكة أو المنطقة الاقتصادية الأوروبية، تُطبق الضمانات النظامية المعتمدة في نظام PDPL أو البنود التعاقدية القياسية.',
      priv_6_title: '٦. الاحتفاظ بالبيانات والأمان',
      priv_6_body: 'نحتفظ برسائل التواصل وسجلات الاستفسارات للمدة اللازمة فقط لمعالجة طلبك أو استمرار العلاقة التجارية أو الوفاء بالمتطلبات النظامية. كما نطبق ضوابط تقنية وتنظيمية معقولة (تشفير HTTPS وتقييد الوصول وتقليل مدة الحفظ) لحماية معلوماتك.',
      priv_7_title: '٧. حقوقك المتعلقة بالخصوصية',
      priv_7_intro: 'بموجب نظام حماية البيانات الشخصية السعودي (PDPL) واللائحة الأوروبية (GDPR) والأطر الدولية المماثلة، يحق لك:',
      priv_7_li1: 'العلم بكيفية معالجة بياناتك الشخصية والاطلاع عليها.',
      priv_7_li2: 'طلب تصحيح أو استكمال أي بيانات غير دقيقة.',
      priv_7_li3: 'طلب حذف بياناتك عند انتفاء الحاجة إليها.',
      priv_7_li4: 'سحب موافقتك في أي وقت (مثل إيقاف ملفات التحليلات أو التحديثات المطلوبة).',
      priv_7_li5: 'تقديم شكوى لدى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) أو جهة الرقابة المختصة في بلدك.',
      priv_7_contact: 'لممارسة أي من هذه الحقوق، راسلنا عبر hello@mirno.sa مع كتابة عبارة "طلب خصوصية" في عنوان الرسالة، وسنرد ضمن المدد النظامية المقررة.',
      priv_8_title: '٨. خصوصية الأطفال',
      priv_8_body: 'هذا الموقع مخصص للأعمال والجمهور البالغ، ولا يجمع عن قصد أي بيانات شخصية ممن هم دون سن 16 عاماً (أو السن النظامية المعتمدة في بلدك).',

      cookies_kicker: 'التتبع والتخزين',
      cookies_title: 'سياسة ملفات تعريف الارتباط',
      cookies_intro: 'ملفات تعريف الارتباط والتخزين المحلي هي بيانات نصية صغيرة تُحفظ على جهازك. على موقع mirno.sa، تبقى ملفات التحليلات غير الضرورية معطّلة افتراضياً حتى تمنح موافقة صريحة عبر إشعار ملفات الارتباط أو نافذة التفضيلات.',
      status_box_label: 'حالة موافقتك الحالية',
      manage_cookies_btn: 'إدارة إعدادات الارتباط',
      table_caption: 'ملفات تعريف الارتباط والتخزين المحلي المستخدمة على mirno.sa',
      th_name: 'الاسم',
      th_category: 'الفئة',
      th_purpose: 'الغرض',
      th_duration: 'المدة',
      cat_essential: 'ضروري للغاية',
      cat_analytics: 'تحليلات (اختياري)',
      row_lang_purpose: 'يحفظ لغة العرض المختارة (الإنجليزية أو العربية RTL).',
      row_consent_purpose: 'يسجل تفضيلات موافقتك على ملفات الارتباط وتاريخها حتى لا يظهر الشريط في كل زيارة.',
      row_ga_purpose: 'يُفعّل عبر Google Analytics فقط بعد الضغط على قبول التحليلات لقياس الزيارات الإجمالية وأداء الموقع.',
      dur_persistent: 'دائم (localStorage)',
      dur_ga: 'حتى سنتين (أو حتى سحب الموافقة)',
      cookies_browser_title: 'إدارة ملفات الارتباط من المتصفح',
      cookies_browser_body: 'إضافة إلى زر إدارة إعدادات الارتباط أعلاه، يمكنك حذف أو حظر ملفات تعريف الارتباط والتخزين المحلي في أي وقت عبر إعدادات متصفحك. قد يؤدي تعطيل التخزين الضروري إلى إعادة ضبط اللغة المختارة عند كل زيارة.',

      terms_kicker: 'شروط الموقع',
      terms_title: 'شروط الاستخدام',
      terms_1_title: '١. الغرض التعريفي',
      terms_1_body: 'المحتوى المنشور على mirno.sa مقدم لأغراض التعريف العام بشركة ميرنو فينتشر وأعمالها التشغيلية، ولا يُعد عرضاً ملزماً أو نشرة استثمارية أو استشارة قانونية أو مالية أو هندسية.',
      terms_2_title: '٢. الملكية الفكرية',
      terms_2_body: 'جميع العلامات والشعارات النصية (بما في ذلك MIRNO.) والنصوص والتصاميم والأصول البصرية مملوكة لشركة ميرنو فينتشر أو تُستخدم بإذن. وتبقى علامات الشركاء (مثل IELTS وBritish Council وHostZo وسعد العقارية) ملكاً لأصحابها.',
      terms_3_title: '٣. الروابط الخارجية',
      terms_3_body: 'يرتبط هذا الموقع بنطاقات تابعة (مثل venture.edu.sa وmirno.tech) ومواقع خارجية، ويعمل كل موقع وفق شروط الاستخدام وسياسة الخصوصية الخاصة به.',
      terms_4_title: '٤. حدود المسؤولية',
      terms_4_body: 'رغم حرصنا على دقة وتحديث المعلومات، يُقدم الموقع "كما هو" دون أي ضمانات. وإلى الحد الذي يسمح به النظام، لا تتحمل شركة ميرنو فينتشر مسؤولية أي أضرار غير مباشرة ناتجة عن استخدام الموقع.',
      terms_5_title: '٥. النظام الواجب التطبيق والاختصاص',
      terms_5_body: 'تخضع شروط الاستخدام وأي نزاع يتعلق بموقع mirno.sa لأنظمة المملكة العربية السعودية، ويكون الاختصاص للمحاكم السعودية المختصة.',

      comp_kicker: 'المعايير والتواصل',
      comp_title: 'إمكانية الوصول والأمان والتحديثات',
      comp_1_title: 'الالتزام بإمكانية الوصول',
      comp_1_body: 'نسعى لجعل موقع mirno.sa سهل الاستخدام على أجهزة سطح المكتب والجوال وعبر لوحة المفاتيح وقارئات الشاشة باللغتين الإنجليزية والعربية (RTL). إذا واجهت أي عائق، يرجى مراسلتنا عبر hello@mirno.sa.',
      comp_2_title: 'تحديثات السياسات',
      comp_2_body: 'قد نحدّث هذه السياسات إذا تغيرت أدوات التحليل أو المتطلبات النظامية أو مزايا الموقع. وتنعكس التحديثات الجوهرية بتعديل تاريخ السريان أعلى هذه الصفحة وطلب تجديد الموافقة عند اللزوم.',
    },
  };

  let currentLang = 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') currentLang = saved;
  } catch {
    // Ignore storage errors
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = i18n[currentLang].page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = i18n[currentLang][el.dataset.i18n];
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const val = i18n[currentLang][el.dataset.i18nAriaLabel];
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', isAr ? 'Switch language to English' : 'Switch language to Arabic');
      btn.querySelectorAll('[data-lang-label]').forEach((span) => {
        span.classList.toggle('is-active', span.dataset.langLabel === currentLang);
      });
    });

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage errors
    }
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  applyLanguage(currentLang);
})();
