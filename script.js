/* ==========================================================================
   Mirno Venture Company — Bilingual & Interactive Layer (mirno.sa)
   Pure Vanilla ES6 · No Frameworks · No Build Step
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'mirno-lang';

  /* ------------------------------------------------------------------------
     Complete Bilingual Dictionary (English / Arabic)
     ------------------------------------------------------------------------ */
  const i18n = {
    en: {
      page_title: 'Mirno Venture Company | Building Essential Ventures Across Saudi Arabia',
      page_description: 'Mirno Venture Company (mirno.sa) is a Saudi multi-sector holding company operating across educational services, IT solutions, restaurants & coffee shops, and infrastructure development.',
      skip_to_content: 'Skip to main content',
      nav_aria_label: 'Primary',
      mobile_nav_aria: 'Mobile navigation',
      nav_ventures: 'Ventures',
      nav_about: 'About',
      nav_updates: 'Updates',
      nav_partner: 'Partner',
      nav_contact: 'Contact',
      menu_label: 'Menu',
      menu_open_aria: 'Open navigation menu',
      menu_close_aria: 'Close navigation menu',
      cr_label: 'CR',

      /* Hero */
      hero_eyebrow: 'ALIGNED WITH SAUDI VISION 2030',
      hero_headline_before: 'Building Essential',
      hero_headline_mark: 'Ventures',
      hero_headline_after: 'Across Saudi Arabia.',
      hero_subheadline: 'A multi-sector holding company operating across educational services, IT solutions, restaurants & coffee shops, and infrastructure development.',
      hero_cta_primary: 'Explore Our Ventures',
      hero_cta_secondary: 'Partner With Us',
      city_riyadh: 'Riyadh',
      city_abha: 'Abha',
      city_khamis: 'Khamis Mushait',
      scroll_down: 'SCROLL DOWN',
      scroll_down_aria: 'Scroll down to About section',

      /* About & Metrics */
      about_kicker: 'The Holding',
      about_aside: "Disciplined operators building durable institutions in the Kingdom's essential service sectors.",
      about_headline: 'We build businesses that work.',
      about_p1: 'From accredited education and official testing to hospitality, technology, and infrastructure, Mirno Venture Company turns everyday demand across Saudi Arabia into durable, well-run companies.',
      about_p2: 'Rooted in the Kingdom, we pair independent venture leadership with unified group standards—choosing steady fundamentals over fleeting hype.',
      metrics_aria: 'Operating metrics',
      metric_sectors_label: 'Active Sectors',
      metric_sectors_sub: 'Core economic verticals',
      metric_cities_label: 'Cities Operated',
      metric_cities_sub: 'Riyadh · Abha · Khamis Mushait',
      metric_ventures_label: 'Core Businesses',
      metric_ventures_sub: 'Operating companies & divisions',

      /* Ventures */
      ventures_kicker: 'Portfolio',
      ventures_title: 'Flagship Ventures',
      ventures_lead: "Four core operating businesses built for Saudi Arabia's institutional and consumer markets.",
      view_venture: 'View Venture',

      v1_sector: 'Educational Services',
      v1_name: 'EduVenture',
      v1_desc: 'TVTC-licensed higher training institute and official examination center delivering IELTS, Aptis, and professional testing in Saudi Arabia.',

      v2_sector: 'IT Solutions',
      v2_name: 'Mirno Tech',
      v2_desc: 'Managed digital infrastructure, custom software engineering, cloud operations, and business automation platforms.',

      v3_sector: 'Restaurants & Coffee Shops',
      v3_name: 'Venture Food',
      v3_desc: 'Quick-service dining, specialty coffee shops, and modern beverage concepts built for operational efficiency across the Kingdom.',

      v4_sector: 'Construction, Engineering & Facilities',
      v4_name: 'Infrastructure Development',
      v4_desc: 'Construction & engineering, maintenance, plumbing, demolition, cleaning, HVAC systems, elevator works, and aluminum & glass works.',

      /* Updates */
      updates_kicker: 'Newsroom',
      updates_title: 'Updates & Milestones',
      updates_lead: 'Dispatches, accreditations, and operational progress across our group companies.',
      read_more: 'Read More',
      close_article: 'Close',

      u1_date: '12 Dec 2026',
      u1_tag: 'Education',
      u1_title: 'EduVenture expands official computer-delivered testing capacity in the Southern Region',
      u1_excerpt: 'Additional accredited seating and proctored workstations launched to support rising IELTS, Aptis, and professional certification demand.',

      u2_date: '28 Oct 2026',
      u2_tag: 'IT Solutions',
      u2_title: 'Mirno Tech rolls out upgraded cloud solutions and enterprise digital platforms',
      u2_excerpt: 'Partnering with HostZo infrastructure, mirno.tech delivers reliable managed hosting, custom web systems, and operational software across Saudi Arabia.',

      u3_date: '14 Sep 2026',
      u3_tag: 'Infrastructure',
      u3_title: 'Mirno Venture expands engineering, HVAC, elevator, and facade works division',
      u3_excerpt: 'Integrated construction, maintenance, plumbing, demolition, cleaning, and aluminum & glass services supporting commercial developments alongside Saad Properties.',

      /* Partners Marquee */
      partners_title: 'Our Partners',
      partners_sub: 'Trusted assessment, technology, and real estate partners across our operating ecosystem.',
      marquee_pause: 'Pause',
      marquee_play: 'Play',

      /* Footer */
      footer_kicker: 'Inquiries & Mandates',
      footer_cta_title: 'Partner with a disciplined operator in Saudi Arabia.',
      footer_cta_button: 'Initiate Inquiry',
      footer_hq_title: 'Presence',
      footer_company_full: 'Mirno Venture Company',
      footer_cities_line1: 'Riyadh · Abha · Khamis Mushait',
      footer_cities_line2: 'Kingdom of Saudi Arabia',
      footer_sectors_title: 'Sectors',
      footer_direct_title: 'Direct Channels',
      footer_whatsapp: 'WhatsApp Business',
      footer_language_title: 'Language & Legal',
      footer_pdpl: 'Saudi PDPL Privacy Notice',
      footer_copyright: '© 2027 Mirno Venture Company. All rights reserved.',
      legal_links_aria: 'Legal links',
      link_privacy: 'Privacy Policy',
      link_cookies: 'Cookie Policy',
      link_terms: 'Terms of Use',
      link_cookie_settings: 'Cookie Settings',

      /* Modals & Form */
      modal_kicker: 'Partnership Desk',
      modal_title: 'Partner With Us',
      modal_close_aria: 'Close modal',
      form_name_label: 'Full Name',
      form_org_label: 'Organization / Company',
      form_email_label: 'Work Email',
      form_email_hint: 'Format: name@company.sa',
      form_phone_label: 'Phone / WhatsApp',
      form_sector_label: 'Sector of Interest',
      sector_placeholder: 'Select a sector',
      sector_education: 'Educational Services (EduVenture)',
      sector_it: 'IT Solutions (Mirno Tech)',
      sector_food: 'Restaurants & Coffee Shops (Venture Food)',
      sector_infrastructure: 'Infrastructure Development & Contracting',
      sector_jv: 'Joint Ventures & General Inquiries',
      form_message_label: 'Brief Summary',
      form_pdpl_note: 'Submitted details are handled solely to respond to your inquiry in accordance with the Saudi Personal Data Protection Law (PDPL).',
      form_submit: 'Submit Inquiry',
      form_cancel: 'Cancel',

      err_name: 'Please enter your full name.',
      err_email: 'Enter a valid email address in the format name@company.sa.',
      err_sector: 'Please choose the sector most relevant to your inquiry.',
      err_message: 'Please share a brief overview (at least 12 characters).',

      confirm_title: 'Inquiry Received',
      confirm_body: 'Thank you for reaching out to Mirno Venture Company. Our partnerships team will review your message and respond promptly.',
      confirm_ref_label: 'Reference',
      confirm_done: 'Return to Site',

      vm_label_focus: 'Core Focus',
      vm_label_footprint: 'Presence',
      vm_cta_inquire: 'Inquire About This Venture',

      /* PDPL */
      pdpl_kicker: 'Legal & Compliance',
      pdpl_title: 'Saudi PDPL Privacy Notice',
      pdpl_p1: 'Mirno Venture Company respects your privacy and handles personal data in accordance with the Personal Data Protection Law (PDPL) of the Kingdom of Saudi Arabia.',
      pdpl_p2: 'Information submitted through our partnership inquiry form (such as name, organization, email, phone number, and message) is collected strictly for evaluating business, institutional, and vendor inquiries. We do not sell personal data or share it with unaffiliated third parties except as required by applicable Saudi law.',
      pdpl_p3: 'To request access, correction, or deletion of your submitted contact information, email hello@mirno.sa referencing your inquiry date or reference code.',

      lang_switched_msg: 'Language switched to English.',
      toggle_to_ar_aria: 'Switch language to Arabic',
      toggle_to_en_aria: 'التبديل إلى اللغة الإنجليزية',
    },

    ar: {
      page_title: 'شركة ميرنو فينتشر | بناء مشاريع جوهرية في المملكة العربية السعودية',
      page_description: 'شركة ميرنو فينتشر (mirno.sa) شركة قابضة متعددة القطاعات تعمل في الخدمات التعليمية والحلول التقنية والمطاعم والمقاهي وتطوير البنية التحتية.',
      skip_to_content: 'انتقل إلى المحتوى الرئيسي',
      nav_aria_label: 'التنقل الرئيسي',
      mobile_nav_aria: 'قائمة الجوال',
      nav_ventures: 'المشاريع',
      nav_about: 'عن الشركة',
      nav_updates: 'الأخبار',
      nav_partner: 'الشراكات',
      nav_contact: 'تواصل معنا',
      menu_label: 'القائمة',
      menu_open_aria: 'فتح قائمة التنقل',
      menu_close_aria: 'إغلاق قائمة التنقل',
      cr_label: 'س.ت',

      /* Hero */
      hero_eyebrow: 'متوافقون مع رؤية السعودية ٢٠٣٠',
      hero_headline_before: 'نبني',
      hero_headline_mark: 'مشاريع',
      hero_headline_after: 'جوهرية في المملكة العربية السعودية.',
      hero_subheadline: 'شركة قابضة متعددة القطاعات تعمل في الخدمات التعليمية، والحلول التقنية، والمطاعم والمقاهي، وتطوير البنية التحتية.',
      hero_cta_primary: 'استكشف مشاريعنا',
      hero_cta_secondary: 'كن شريكاً لنا',
      city_riyadh: 'الرياض',
      city_abha: 'أبها',
      city_khamis: 'خميس مشيط',
      scroll_down: 'مرر للأسفل',
      scroll_down_aria: 'الانتقال إلى قسم عن الشركة',

      /* About & Metrics */
      about_kicker: 'الشركة القابضة',
      about_aside: 'مشغّلون منضبطون نبني مؤسسات مستدامة في القطاعات الخدمية الحيوية بالمملكة.',
      about_headline: 'نبني أعمالاً تنجح وتستدام.',
      about_p1: 'من التعليم المعتمد والاختبارات الرسمية إلى الضيافة والتقنية والبنية التحتية، تحوّل شركة ميرنو فينتشر الاحتياجات اليومية في المملكة العربية السعودية إلى شركات راسخة وجيدة الإدارة.',
      about_p2: 'انطلاقاً من جذورنا في المملكة، نجمع بين قيادة مستقلة لكل مشروع ومعايير موحدة للمجموعة—لنختار الأسس الثابتة بدلاً من الضجيج العابر.',
      metrics_aria: 'المؤشرات التشغيلية',
      metric_sectors_label: 'القطاعات النشطة',
      metric_sectors_sub: 'قطاعات اقتصادية رئيسية',
      metric_cities_label: 'المدن التشغيلية',
      metric_cities_sub: 'الرياض · أبها · خميس مشيط',
      metric_ventures_label: 'الأعمال الرئيسية',
      metric_ventures_sub: 'شركات وقطاعات عاملة',

      /* Ventures */
      ventures_kicker: 'المحفظة',
      ventures_title: 'المشاريع الرئيسية',
      ventures_lead: 'أربعة أعمال تشغيلية رئيسية مصممة لخدمة الأسواق المؤسسية والاستهلاكية في المملكة.',
      view_venture: 'عرض المشروع',

      v1_sector: 'الخدمات التعليمية',
      v1_name: 'إيديو فينتشر',
      v1_desc: 'معهد تدريب عالٍ مرخص من المؤسسة العامة للتدريب التقني والمهني ومركز اختبارات رسمي لتقديم آيلتس وأبتيس والاختبارات المهنية في المملكة.',

      v2_sector: 'الحلول التقنية',
      v2_name: 'ميرنو تك',
      v2_desc: 'بنية رقمية مُدارة وهندسة برمجيات مخصصة وحلول سحابية ومنصات أتمتة أعمال متكاملة.',

      v3_sector: 'المطاعم والمقاهي',
      v3_name: 'فينتشر فود',
      v3_desc: 'مفاهيم مطاعم الخدمة السريعة والمقاهي المختصة والمشروبات العصرية المصممة لكفاءة التشغيل في المملكة.',

      v4_sector: 'الإنشاءات والهندسة والمرافق',
      v4_name: 'تطوير البنية التحتية',
      v4_desc: 'الإنشاءات والهندسة والصيانة والسباكة والهدم والنظافة وأنظمة التكييف HVAC وأعمال المصاعد والألمنيوم والزجاج.',

      /* Updates */
      updates_kicker: 'المركز الإعلامي',
      updates_title: 'الأخبار والمحطات',
      updates_lead: 'أحدث المستجدات والاعتمادات والتقدم التشغيلي عبر شركات المجموعة.',
      read_more: 'اقرأ المزيد',
      close_article: 'إغلاق',

      u1_date: '١٢ ديسمبر ٢٠٢٦',
      u1_tag: 'التعليم',
      u1_title: 'إيديو فينتشر توسع الطاقة الاستيعابية للاختبارات الرسمية المحوسبة في المنطقة الجنوبية',
      u1_excerpt: 'إضافة مقاعد معتمدة ومحطات اختبار مراقبة لتلبية الطلب المتزايد على اختبارات آيلتس وأبتيس والشهادات المهنية.',

      u2_date: '٢٨ أكتوبر ٢٠٢٦',
      u2_tag: 'الحلول التقنية',
      u2_title: 'ميرنو تك تطلق حلولاً سحابية مطورة ومنصات رقمية للمؤسسات',
      u2_excerpt: 'بالشراكة مع بنية HostZo التحتية، تقدم mirno.tech استضافة مُدارة وأنظمة ويب مخصصة وبرمجيات تشغيلية في المملكة.',

      u3_date: '١٤ سبتمبر ٢٠٢٦',
      u3_tag: 'البنية التحتية',
      u3_title: 'ميرنو فينتشر توسّع قطاع الهندسة والتكييف والمصاعد والواجهات الزجاجية',
      u3_excerpt: 'خدمات متكاملة تشمل الإنشاءات والصيانة والسباكة والهدم والنظافة وأعمال الألمنيوم والزجاج لدعم المشاريع التجارية مع سعد العقارية.',

      /* Partners Marquee */
      partners_title: 'شركاؤنا',
      partners_sub: 'شركاء موثوقون في مجالات الاختبارات والتقنية والتطوير العقاري ضمن منظومتنا التشغيلية.',
      marquee_pause: 'إيقاف',
      marquee_play: 'تشغيل',

      /* Footer */
      footer_kicker: 'الاستفسارات والشراكات',
      footer_cta_title: 'تشارك مع مشغّل منضبط في المملكة العربية السعودية.',
      footer_cta_button: 'ابدأ التواصل',
      footer_hq_title: 'الحضور والمقر',
      footer_company_full: 'شركة ميرنو فينتشر',
      footer_cities_line1: 'الرياض · أبها · خميس مشيط',
      footer_cities_line2: 'المملكة العربية السعودية',
      footer_sectors_title: 'القطاعات',
      footer_direct_title: 'قنوات التواصل المباشر',
      footer_whatsapp: 'واتساب للأعمال',
      footer_language_title: 'اللغة والجانب النظامي',
      footer_pdpl: 'إشعار خصوصية البيانات (PDPL)',
      footer_copyright: '© ٢٠٢٧ شركة ميرنو فينتشر. جميع الحقوق محفوظة.',
      legal_links_aria: 'روابط قانونية',
      link_privacy: 'سياسة الخصوصية',
      link_cookies: 'ملفات تعريف الارتباط',
      link_terms: 'شروط الاستخدام',
      link_cookie_settings: 'إعدادات الارتباط',

      /* Modals & Form */
      modal_kicker: 'مكتب الشراكات',
      modal_title: 'كن شريكاً لنا',
      modal_close_aria: 'إغلاق النافذة',
      form_name_label: 'الاسم الكامل',
      form_org_label: 'الجهة / الشركة',
      form_email_label: 'البريد الإلكتروني للعمل',
      form_email_hint: 'الصيغة: name@company.sa',
      form_phone_label: 'الجوال / واتساب',
      form_sector_label: 'القطاع المطلوب',
      sector_placeholder: 'اختر القطاع',
      sector_education: 'الخدمات التعليمية (إيديو فينتشر)',
      sector_it: 'الحلول التقنية (ميرنو تك)',
      sector_food: 'المطاعم والمقاهي (فينتشر فود)',
      sector_infrastructure: 'تطوير البنية التحتية والمقاولات',
      sector_jv: 'الشراكات المشتركة والاستفسارات العامة',
      form_message_label: 'نبذة عن الطلب',
      form_pdpl_note: 'تُعالج البيانات المرسلة لغرض الرد على استفساركم فقط وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية (PDPL).',
      form_submit: 'إرسال الطلب',
      form_cancel: 'إلغاء',

      err_name: 'يرجى إدخال الاسم الكامل.',
      err_email: 'أدخل بريداً إلكترونياً صحيحاً بالصيغة name@company.sa.',
      err_sector: 'يرجى اختيار القطاع الأنسب لاستفسارك.',
      err_message: 'يرجى كتابة نبذة مختصرة لا تقل عن ١٢ حرفاً.',

      confirm_title: 'تم استلام طلبك بنجاح',
      confirm_body: 'شكراً لتواصلك مع شركة ميرنو فينتشر. سيقوم فريق الشراكات بمراجعة رسالتك والرد عليك في أقرب وقت.',
      confirm_ref_label: 'الرقم المرجعي',
      confirm_done: 'العودة إلى الموقع',

      vm_label_focus: 'مجال التركيز',
      vm_label_footprint: 'النطاق الجغرافي',
      vm_cta_inquire: 'استفسر عن هذا المشروع',

      /* PDPL */
      pdpl_kicker: 'الخصوصية والامتثال',
      pdpl_title: 'إشعار خصوصية البيانات الشخصية (PDPL)',
      pdpl_p1: 'تلتزم شركة ميرنو فينتشر بحماية خصوصيتك ومعالجة البيانات الشخصية وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
      pdpl_p2: 'تُجمع المعلومات المرسلة عبر نموذج الشراكات (مثل الاسم والجهة والبريد الإلكتروني ورقم الجوال والرسالة) حصرياً لدراسة الاستفسارات التجارية والمؤسسية، ولا نقوم ببيع البيانات أو مشاركتها مع أطراف غير مرتبطة إلا وفق ما تقتضيه الأنظمة السعودية المعمول بها.',
      pdpl_p3: 'لطلب الاطلاع على بيانات التواصل المرسلة أو تعديلها أو حذفها، يرجى مراسلتنا عبر hello@mirno.sa مع الإشارة إلى تاريخ الطلب أو الرقم المرجعي.',

      lang_switched_msg: 'تم تحويل اللغة إلى العربية.',
      toggle_to_ar_aria: 'التبديل إلى اللغة العربية',
      toggle_to_en_aria: 'Switch language to English',
    },
  };

  /* ------------------------------------------------------------------------
     Detailed Data: Ventures & Updates (Bilingual)
     ------------------------------------------------------------------------ */
  const venturesData = {
    education: {
      index: '01',
      sectorValue: 'education',
      image: 'assets/venture-education.jpg',
      externalUrl: 'https://venture.edu.sa',
      externalLabel: 'venture.edu.sa',
      en: {
        sector: 'Educational Services',
        name: 'EduVenture',
        overview: 'EduVenture operates as a TVTC-licensed higher training institute and accredited official examination center serving candidates, universities, and corporate partners across Saudi Arabia.',
        focus: 'Accredited training & high-stakes international testing',
        footprint: 'Abha · Khamis Mushait · National candidate reach',
        highlights: [
          'Official computer-delivered and paper-based IELTS examination venue',
          'Accredited Aptis English proficiency testing in partnership with British Council',
          'Professional certification proctoring built to international security standards',
          'Structured English and career-readiness training programs licensed by TVTC',
        ],
      },
      ar: {
        sector: 'الخدمات التعليمية',
        name: 'إيديو فينتشر',
        overview: 'تعمل إيديو فينتشر كمعهد تدريب عالٍ مرخص من المؤسسة العامة للتدريب التقني والمهني ومركز اختبارات رسمي معتمد يخدم المتقدمين والجامعات والجهات المؤسسية في المملكة.',
        focus: 'التدريب المعتمد والاختبارات الدولية عالية الموثوقية',
        footprint: 'أبها · خميس مشيط · خدمة المتقدمين على مستوى المملكة',
        highlights: [
          'مركز رسمي معتمد لاختبارات IELTS المحوسبة والورقية',
          'تنفيذ اختبارات Aptis المعتمدة لتقييم كفاءة اللغة الإنجليزية بالشراكة مع المجلس الثقافي البريطاني',
          'مراقبة وتنفيذ الاختبارات المهنية وفق أعلى معايير الأمن والجودة الدولية',
          'برامج تدريب لغوي وتأهيل مهني مرخصة من المؤسسة العامة للتدريب التقني والمهني',
        ],
      },
    },
    tech: {
      index: '02',
      sectorValue: 'it',
      image: 'assets/venture-tech.jpg',
      externalUrl: 'https://mirno.tech',
      externalLabel: 'mirno.tech',
      en: {
        sector: 'IT Solutions',
        name: 'Mirno Tech',
        overview: 'Mirno Tech delivers resilient IT solutions, custom software engineering, and managed cloud operations — backed by HostZo infrastructure to keep businesses fast, secure, and scalable.',
        focus: 'Web & software engineering, cloud ops & IT management',
        footprint: 'Saudi Arabia & global edge delivery',
        highlights: [
          'Custom web applications, enterprise portals, and digital product engineering',
          'Managed cloud hosting and infrastructure operations in partnership with HostZo',
          'Business process automation, system integration, and technical consulting',
          'Security-first architecture, automated backups, and ongoing SLA support',
        ],
      },
      ar: {
        sector: 'الحلول التقنية',
        name: 'ميرنو تك',
        overview: 'تقدم ميرنو تك حلول تقنية معلومات موثوقة وهندسة برمجيات مخصصة وعمليات سحابية مُدارة، مدعومة ببنية HostZo التحتية لتمكين الشركات من النمو بأمان وسرعة.',
        focus: 'هندسة البرمجيات والحلول السحابية وإدارة تقنية المعلومات',
        footprint: 'المملكة العربية السعودية وتوزيع عالمي للخدمة',
        highlights: [
          'تطوير تطبيقات الويب المخصصة وبوابات المؤسسات والمنتجات الرقمية',
          'استضافة سحابية مُدارة وتشغيل بنية تحتية بالشراكة مع HostZo',
          'أتمتة العمليات التجارية وتكامل الأنظمة والاستشارات التقنية',
          'تصميم أمني متكامل ونسخ احتياطي آلي ودعم فني مستمر',
        ],
      },
    },
    food: {
      index: '03',
      sectorValue: 'food',
      image: 'assets/venture-food.jpg',
      externalUrl: '',
      externalLabel: '',
      en: {
        sector: 'Restaurants & Coffee Shops',
        name: 'Venture Food',
        overview: 'Venture Food develops and operates modern restaurants and specialty coffee shops engineered for consistent quality, fast throughput, and scalable branch economics across Saudi Arabia.',
        focus: 'Restaurants, specialty coffee shops & beverage concepts',
        footprint: 'Abha · Asir Region · Expanding Kingdom-wide',
        highlights: [
          'Quick-service dining concepts built for peak-hour reliability and consistency',
          'Specialty coffee bars, pour-over craft, and modern Saudi beverage experiences',
          'Centralized supplier sourcing and strict food-safety compliance',
          'Unit-level reporting designed for repeatable multi-branch expansion',
        ],
      },
      ar: {
        sector: 'المطاعم والمقاهي',
        name: 'فينتشر فود',
        overview: 'تطور فينتشر فود وتشغّل مطاعم عصرية ومقاهي مختصة مصممة لجودة ثابتة وسرعة خدمة واقتصاديات فروع قابلة للتوسع في مختلف مناطق المملكة.',
        focus: 'المطاعم والمقاهي المختصة ومفاهيم المشروبات',
        footprint: 'أبها · منطقة عسير · خطط توسع على مستوى المملكة',
        highlights: [
          'مفاهيم مطاعم خدمة سريعة مصممة للموثوقية والثبات خلال أوقات الذروة',
          'بارات قهوة مختصة وتقطير يدوي وتجارب مشروبات سعودية عصرية',
          'سلاسل توريد مركزية والتزام صارم بمعايير سلامة الغذاء',
          'تقارير أداء على مستوى كل فرع لدعم التوسع المستدام',
        ],
      },
    },
    infrastructure: {
      index: '04',
      sectorValue: 'infrastructure',
      image: 'assets/venture-infrastructure.jpg',
      externalUrl: '',
      externalLabel: '',
      en: {
        sector: 'Construction, Engineering & Facilities',
        name: 'Infrastructure Development',
        overview: 'Our Infrastructure Development division delivers end-to-end civil contracting, building systems engineering, and lifecycle facility maintenance for commercial and residential properties across Saudi Arabia.',
        focus: 'Full-scope construction, MEP, facades & facility works',
        footprint: 'Riyadh · Abha · Khamis Mushait',
        highlights: [
          'Construction & Engineering — structural works, fit-outs, and project delivery',
          'Maintenance & Plumbing — preventive upkeep, repairs, and water networks',
          'HVAC Systems — design, installation, balancing, and ongoing servicing',
          'Elevator Works — supply, installation, modernization, and safety maintenance',
          'Aluminum & Glass Works — curtain walls, facades, partitions, and glazing',
          'Demolition & Cleaning — safe site clearing and commercial deep cleaning',
        ],
      },
      ar: {
        sector: 'الإنشاءات والهندسة والمرافق',
        name: 'تطوير البنية التحتية',
        overview: 'يقدم قطاع تطوير البنية التحتية خدمات مقاولات وهندسة متكاملة وأنظمة مباني وصيانة شاملة للمرافق التجارية والسكنية في مختلف مناطق المملكة العربية السعودية.',
        focus: 'الإنشاءات الشاملة والأنظمة الكهروميكانيكية والواجهات والصيانة',
        footprint: 'الرياض · أبها · خميس مشيط',
        highlights: [
          'الإنشاءات والهندسة — الأعمال الإنشائية والتشطيبات وتسليم المشاريع',
          'الصيانة والسباكة — الصيانة الوقائية والإصلاحات وشبكات المياه',
          'أنظمة التكييف HVAC — التصميم والتركيب والموازنة والصيانة الدورية',
          'أعمال المصاعد — التوريد والتركيب والتحديث وصيانة السلامة',
          'أعمال الألمنيوم والزجاج — الواجهات الزجاجية والقواطع والأنظمة المعمارية',
          'الهدم والنظافة — الإزالة الآمنة للمواقع وخدمات النظافة التجارية الشاملة',
        ],
      },
    },
  };

  const updatesData = {
    u1: {
      en: {
        tag: 'Education',
        date: '12 Dec 2026',
        title: 'EduVenture expands official computer-delivered testing capacity in the Southern Region',
        paragraphs: [
          'EduVenture (venture.edu.sa), the educational services arm of Mirno Venture Company, has commissioned expanded computer-delivered testing capacity designed to meet rising demand for IELTS, Aptis, and professional certification exams across the Asir region.',
          'The upgraded facility features acoustically insulated rooms, redundant power and connectivity links, and dedicated invigilation stations calibrated to international exam-delivery protocols in alignment with IELTS and British Council standards.',
          'By increasing weekly session availability, EduVenture shortens wait times for university applicants, scholarship candidates, and corporate training cohorts while upholding TVTC institutional standards.',
        ],
      },
      ar: {
        tag: 'التعليم',
        date: '١٢ ديسمبر ٢٠٢٦',
        title: 'إيديو فينتشر توسع الطاقة الاستيعابية للاختبارات الرسمية المحوسبة في المنطقة الجنوبية',
        paragraphs: [
          'أطلقت شركة إيديو فينتشر (venture.edu.sa)، ذراع الخدمات التعليمية في شركة ميرنو فينتشر، توسعة جديدة لطاقتها الاستيعابية في الاختبارات المحوسبة لتلبية الطلب المتزايد على اختبارات آيلتس وأبتيس والشهادات المهنية في منطقة عسير.',
          'تتضمن المرافق المطورة قاعات معزولة صوتياً وأنظمة طاقة واتصال احتياطية ومحطات مراقبة مجهزة وفق معايير تقديم الاختبارات الدولية المعتمدة لدى IELTS والمجلس الثقافي البريطاني.',
          'وتسهم زيادة الجلسات الأسبوعية في تقليص فترات الانتظار لمتقدمي الجامعات والابتعاث وبرامج التدريب المؤسسي مع الالتزام التام بمعايير المؤسسة العامة للتدريب التقني والمهني.',
        ],
      },
    },
    u2: {
      en: {
        tag: 'IT Solutions',
        date: '28 Oct 2026',
        title: 'Mirno Tech rolls out upgraded cloud solutions and enterprise digital platforms',
        paragraphs: [
          'Mirno Tech (mirno.tech), the IT solutions division of Mirno Venture Company, has expanded its managed technology offering in collaboration with hosting partner HostZo — focusing on uptime resilience, streamlined deployment, and low-latency performance.',
          'The division delivers custom web engineering, internal business portals, and workflow automation for growing commercial teams across Saudi Arabia.',
          'Through one accountable technical team, clients benefit from unified hosting, security hardening, and continuous product support.',
        ],
      },
      ar: {
        tag: 'الحلول التقنية',
        date: '٢٨ أكتوبر ٢٠٢٦',
        title: 'ميرنو تك تطلق حلولاً سحابية مطورة ومنصات رقمية للمؤسسات',
        paragraphs: [
          'وسّع قطاع الحلول التقنية ميرنو تك (mirno.tech) خدماته المُدارة بالتعاون مع شريك الاستضافة HostZo، مع التركيز على استمرارية التشغيل وسلاسة النشر والأداء السريع.',
          'يقدم الفريق تطوير أنظمة ويب مخصصة وبوابات أعمال داخلية وأتمتة لسير العمل للفرق والشركات النامية في المملكة العربية السعودية.',
          'ومن خلال فريق تقني واحد متكامل، يحصل العملاء على استضافة موحدة وتحصين أمني ودعم مستمر للأنظمة.',
        ],
      },
    },
    u3: {
      en: {
        tag: 'Infrastructure',
        date: '14 Sep 2026',
        title: 'Mirno Venture expands engineering, HVAC, elevator, and facade works division',
        paragraphs: [
          'To serve growing commercial and real estate demand, Mirno Venture Company has expanded its Infrastructure Development division to unify construction & engineering, maintenance, plumbing, demolition, cleaning, HVAC systems, elevator works, and aluminum & glass works under one delivery framework.',
          'Working alongside real estate partners including Saad Properties, the division delivers single-point accountability from site preparation and structural execution through facade glazing and long-term facility upkeep.',
          'The expansion strengthens Mirno Venture’s footprint across Riyadh, Abha, and Khamis Mushait with disciplined safety, scheduling, and engineering standards.',
        ],
      },
      ar: {
        tag: 'البنية التحتية',
        date: '١٤ سبتمبر ٢٠٢٦',
        title: 'ميرنو فينتشر توسّع قطاع الهندسة والتكييف والمصاعد والواجهات الزجاجية',
        paragraphs: [
          'لتلبية الطلب المتنامي في القطاعات التجارية والعقارية، وسّعت شركة ميرنو فينتشر قطاع تطوير البنية التحتية لجمع خدمات الإنشاءات والهندسة والصيانة والسباكة والهدم والنظافة وأنظمة التكييف HVAC وأعمال المصاعد والألمنيوم والزجاج تحت إطار تنفيذ موحد.',
          'وبالتعاون مع شركاء التطوير العقاري وفي مقدمتهم سعد العقارية، يقدم القطاع جهة تنفيذية مسؤولة من مرحلة تجهيز الموقع والأعمال الإنشائية حتى الواجهات الزجاجية والصيانة طويلة الأمد.',
          'ويعزز هذا التوسع حضور ميرنو فينتشر في الرياض وأبها وخميس مشيط وفق معايير دقيقة للسلامة والجدولة والجودة الهندسية.',
        ],
      },
    },
  };

  /* ------------------------------------------------------------------------
     State & Helpers
     ------------------------------------------------------------------------ */
  let currentLang = getInitialLanguage();
  const announcer = document.getElementById('live-announcer');
  let announceTimer;

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {
      // Ignore storage access errors in restricted modes
    }
    return 'en';
  }

  function announce(message) {
    if (!announcer) return;
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = message;
    }, 60);
  }

  function t(key) {
    return i18n[currentLang]?.[key] ?? i18n.en[key] ?? '';
  }

  /* ------------------------------------------------------------------------
     Language Switching (EN <-> AR RTL)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, { announceChange = false } = {}) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = currentLang === 'ar';

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = t('page_title');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('page_description'));

    // Translate plain text nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const value = t(key);
      if (value) el.textContent = value;
    });

    // Translate aria-label attributes
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.dataset.i18nAriaLabel;
      const value = t(key);
      if (value) el.setAttribute('aria-label', value);
    });

    // Update all language toggle active indicators & aria-label
    document.querySelectorAll('.lang-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', isAr ? t('toggle_to_en_aria') : t('toggle_to_ar_aria'));
      btn.querySelectorAll('[data-lang-label]').forEach((span) => {
        span.classList.toggle('is-active', span.dataset.langLabel === currentLang);
      });
    });

    // Update marquee control button label based on paused state
    updateMarqueeButtonLabel();

    // Persist preference
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage access errors
    }

    if (announceChange) {
      announce(t('lang_switched_msg'));
    }
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en', { announceChange: true });
  }

  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
  document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
    btn.addEventListener('click', toggleLanguage);
  });

  /* ------------------------------------------------------------------------
     Fixed Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Light-Dismiss Fallback for <dialog closedby="any">
     (Handles browsers without native closedby support cleanly)
     ------------------------------------------------------------------------ */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        if (dialog.id === 'mobile-drawer') {
          const panel = dialog.querySelector('.drawer-panel');
          pressedOutside = panel ? !panel.contains(e.target) : false;
        } else {
          pressedOutside = isOutside(e, dialog);
        }
      });
      dialog.addEventListener('pointerup', (e) => {
        if (dialog.id === 'mobile-drawer') {
          const panel = dialog.querySelector('.drawer-panel');
          if (pressedOutside && panel && !panel.contains(e.target)) dialog.close();
        } else if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  } else {
    // Even with native closedby="any", full-viewport drawer needs panel click check
    const mobileDrawerEl = document.getElementById('mobile-drawer');
    if (mobileDrawerEl) {
      mobileDrawerEl.addEventListener('click', (e) => {
        const panel = mobileDrawerEl.querySelector('.drawer-panel');
        if (panel && !panel.contains(e.target)) mobileDrawerEl.close();
      });
    }
  }

  // Shared [data-close-modal] handler
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dialog = btn.closest('dialog');
      if (dialog?.open) dialog.close();
    });
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobile-drawer');
  const menuOpenBtn = document.getElementById('menu-open');
  const menuCloseBtn = document.getElementById('menu-close');

  if (mobileDrawer && menuOpenBtn) {
    menuOpenBtn.addEventListener('click', () => {
      mobileDrawer.showModal();
      menuOpenBtn.setAttribute('aria-expanded', 'true');
    });

    menuCloseBtn?.addEventListener('click', () => {
      mobileDrawer.close();
    });

    mobileDrawer.addEventListener('close', () => {
      menuOpenBtn.setAttribute('aria-expanded', 'false');
    });

    mobileDrawer.querySelectorAll('a, [data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => {
        if (mobileDrawer.open) mobileDrawer.close();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Marquee Pause / Play Control (WCAG 2.2.2)
     ------------------------------------------------------------------------ */
  const marqueeSection = document.getElementById('partners');
  const marqueeToggle = document.getElementById('marquee-toggle');
  let marqueePaused = false;

  function updateMarqueeButtonLabel() {
    if (!marqueeToggle) return;
    const labelSpan = marqueeToggle.querySelector('[data-i18n]');
    if (!labelSpan) return;
    labelSpan.dataset.i18n = marqueePaused ? 'marquee_play' : 'marquee_pause';
    labelSpan.textContent = marqueePaused ? t('marquee_play') : t('marquee_pause');
  }

  if (marqueeToggle && marqueeSection) {
    marqueeToggle.addEventListener('click', () => {
      marqueePaused = !marqueePaused;
      marqueeSection.classList.toggle('is-paused', marqueePaused);
      updateMarqueeButtonLabel();
    });
  }

  /* ------------------------------------------------------------------------
     Inquiry Modal + Accessible Validation (:user-invalid + ARIA sync)
     ------------------------------------------------------------------------ */
  const inquiryModal = document.getElementById('inquiry-modal');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryConfirmation = document.getElementById('inquiry-confirmation');
  const sectorSelect = document.getElementById('inq-sector');
  const confirmRefCode = document.getElementById('confirm-ref-code');

  const dirtyFields = new WeakMap();
  const flaggedFields = new WeakSet();
  const announcedFields = new WeakSet();
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  const linkFieldError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncFieldAria = (el, shouldAnnounce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const isInvalid = supportsUserInvalid
      ? el.matches(':user-invalid') || el.classList.contains('user-invalid-fallback')
      : el.classList.contains('user-invalid-fallback');

    if (isInvalid) {
      if (shouldAnnounce && !announcedFields.has(el)) {
        const errorEl = document.getElementById(el.dataset.error);
        const label = el.labels?.[0]?.textContent?.replace('*', '').trim() || '';
        if (errorEl) announce(label ? `${label}: ${errorEl.textContent.trim()}` : errorEl.textContent.trim());
        announcedFields.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkFieldError(el, true);
      flaggedFields.add(el);
    } else if (flaggedFields.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkFieldError(el, false);
      flaggedFields.delete(el);
      announcedFields.delete(el);
    }
  };

  function resetInquiryModal() {
    if (!inquiryForm || !inquiryConfirmation) return;
    inquiryForm.reset();
    inquiryForm.hidden = false;
    inquiryConfirmation.hidden = true;
    inquiryForm.querySelectorAll('input, select, textarea').forEach((el) => {
      dirtyFields.delete(el);
      flaggedFields.delete(el);
      announcedFields.delete(el);
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkFieldError(el, false);
    });
  }

  function openInquiryModal(preselectSector = '') {
    if (!inquiryModal) return;
    resetInquiryModal();
    if (preselectSector && sectorSelect) {
      sectorSelect.value = preselectSector;
    }
    inquiryModal.showModal();
  }

  document.querySelectorAll('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openInquiryModal();
    });
  });

  if (inquiryForm) {
    inquiryForm.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const updateFallbackClass = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    inquiryForm.addEventListener('blur', (e) => {
      const el = e.target;
      if (!el.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyFields.get(el) || { interacted: false, blurred: false };
        state.blurred = true;
        dirtyFields.set(el, state);
        if (state.interacted) updateFallbackClass(el);
      }
      syncFieldAria(el, true);
    }, true);

    inquiryForm.addEventListener('input', (e) => {
      const el = e.target;
      if (!el.matches?.('input, select, textarea')) return;
      if (!supportsUserInvalid) {
        const state = dirtyFields.get(el) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyFields.set(el, state);
        if (state.blurred) updateFallbackClass(el);
      } else if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
      }
      syncFieldAria(el, false);
    });

    inquiryForm.addEventListener('change', (e) => {
      const el = e.target;
      if (!el.matches?.('select, input, textarea')) return;
      if (!supportsUserInvalid) {
        dirtyFields.set(el, { interacted: true, blurred: true });
        updateFallbackClass(el);
      } else if (el.classList.contains('user-invalid-fallback') && el.validity.valid) {
        el.classList.remove('user-invalid-fallback');
      }
      syncFieldAria(el, true);
    });

    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const controls = [...inquiryForm.querySelectorAll('input, select, textarea')];
      let firstInvalid = null;

      controls.forEach((el) => {
        if (!supportsUserInvalid) {
          dirtyFields.set(el, { interacted: true, blurred: true });
          updateFallbackClass(el);
        }
        if (!el.validity.valid) {
          if (!firstInvalid) firstInvalid = el;
          // Ensure native :user-invalid updates by calling report/check semantics cleanly
          el.classList.add('user-invalid-fallback');
          announcedFields.add(el);
          syncFieldAria(el, false);
        } else {
          el.classList.remove('user-invalid-fallback');
          syncFieldAria(el, false);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        const errorEl = document.getElementById(firstInvalid.dataset.error);
        if (errorEl) announce(errorEl.textContent.trim());
        return;
      }

      // Generate reference number and show confirmation state
      const refNum = String(Math.floor(100 + Math.random() * 899));
      if (confirmRefCode) confirmRefCode.textContent = `MV-2027-${refNum}`;
      inquiryForm.hidden = true;
      inquiryConfirmation.hidden = false;
      announce(t('confirm_title'));
      inquiryConfirmation.querySelector('button')?.focus();
    });
  }

  /* ------------------------------------------------------------------------
     Venture Detail Modal
     ------------------------------------------------------------------------ */
  const ventureModal = document.getElementById('venture-modal');
  const vmIndex = document.getElementById('vm-index');
  const vmSector = document.getElementById('vm-sector');
  const vmTitle = document.getElementById('venture-modal-title');
  const vmImage = document.getElementById('vm-image');
  const vmOverview = document.getElementById('vm-overview');
  const vmFocus = document.getElementById('vm-focus');
  const vmFootprint = document.getElementById('vm-footprint');
  const vmHighlights = document.getElementById('vm-highlights');
  const vmInquireBtn = document.getElementById('vm-inquire-btn');
  const vmExternalLink = document.getElementById('vm-external-link');
  const vmExternalLabel = document.getElementById('vm-external-label');
  let activeVentureKey = null;

  function openVentureModal(key) {
    const venture = venturesData[key];
    if (!venture || !ventureModal) return;
    activeVentureKey = key;

    const copy = venture[currentLang];
    vmIndex.textContent = venture.index;
    vmSector.textContent = copy.sector;
    vmTitle.textContent = copy.name;
    vmImage.src = venture.image;
    vmImage.alt = copy.name;
    vmOverview.textContent = copy.overview;
    vmFocus.textContent = copy.focus;
    vmFootprint.textContent = copy.footprint;

    vmHighlights.replaceChildren();
    copy.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      vmHighlights.appendChild(li);
    });

    if (venture.externalUrl) {
      vmExternalLink.href = venture.externalUrl;
      vmExternalLabel.textContent = venture.externalLabel;
      vmExternalLink.hidden = false;
    } else {
      vmExternalLink.hidden = true;
    }

    ventureModal.showModal();
  }

  document.querySelectorAll('[data-open-venture]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openVentureModal(btn.dataset.openVenture);
    });
  });

  vmInquireBtn?.addEventListener('click', () => {
    const sector = activeVentureKey ? venturesData[activeVentureKey]?.sectorValue : '';
    if (ventureModal?.open) ventureModal.close();
    openInquiryModal(sector);
  });

  /* ------------------------------------------------------------------------
     Update Reader Modal
     ------------------------------------------------------------------------ */
  const updateModal = document.getElementById('update-modal');
  const umTag = document.getElementById('um-tag');
  const umDate = document.getElementById('um-date');
  const umTitle = document.getElementById('update-modal-title');
  const umBody = document.getElementById('um-body');

  function openUpdateModal(key) {
    const update = updatesData[key];
    if (!update || !updateModal) return;

    const copy = update[currentLang];
    umTag.textContent = copy.tag;
    umDate.textContent = copy.date;
    umTitle.textContent = copy.title;

    umBody.replaceChildren();
    copy.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      umBody.appendChild(p);
    });

    updateModal.showModal();
  }

  document.querySelectorAll('[data-open-update]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openUpdateModal(btn.dataset.openUpdate);
    });
  });

  /* ------------------------------------------------------------------------
     IntersectionObserver Scroll Reveal (reduced-motion safe)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion && revealItems.length) {
    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Initialize Language
     ------------------------------------------------------------------------ */
  applyLanguage(currentLang);
})();
