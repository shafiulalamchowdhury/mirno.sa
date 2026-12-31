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
      page_description: 'Mirno Venture Company (mirno.sa, CR 7051849649) is a Saudi multi-sector holding company operating across education, hospitality, specialty coffee, cloud infrastructure, and workforce solutions.',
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
      cr_short: 'CR',
      cr_full_label: 'CR National Number',

      /* Hero */
      hero_eyebrow: 'Kingdom of Saudi Arabia — Multi-Sector Holding',
      hero_headline: 'Building Essential Ventures Across Saudi Arabia.',
      hero_subheadline: 'A multi-sector holding company operating across education, hospitality, technology, and workforce solutions.',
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
      about_headline: 'Engineered for longevity, operational clarity, and measurable impact across the Kingdom.',
      about_p1: "Mirno Venture Company develops, acquires, and operates focused businesses across vital pillars of Saudi Arabia's real economy — from accredited higher training and official international testing to high-efficiency hospitality, specialty coffee, managed cloud infrastructure, and institutional workforce deployment.",
      about_p2: 'Headquartered in Saudi Arabia under Commercial Registration 7051849649, we prioritize governance, repeatable unit economics, and execution speed over short-term trends. Every venture in our portfolio operates with dedicated leadership backed by shared group standards.',
      metrics_aria: 'Operating metrics',
      metric_sectors_label: 'Active Sectors',
      metric_sectors_sub: 'Core economic verticals',
      metric_cities_label: 'Cities Operated',
      metric_cities_sub: 'Riyadh · Abha · Khamis Mushait',
      metric_ventures_label: 'Dedicated Ventures',
      metric_ventures_sub: 'Operating companies & platforms',
      metric_cr_label: 'CR National Number',
      metric_cr_sub: 'Kingdom of Saudi Arabia',

      /* Ventures */
      ventures_kicker: 'Portfolio',
      ventures_title: 'Flagship Ventures',
      ventures_lead: "Five essential operating verticals built for Saudi Arabia's institutional and consumer markets.",
      view_venture: 'View Venture',

      v1_sector: 'Education & Assessment',
      v1_name: 'EduVenture',
      v1_desc: 'TVTC-licensed higher training institute and official examination center delivering IELTS, Aptis, and professional testing in Saudi Arabia.',

      v2_sector: 'Food & Hospitality',
      v2_name: 'Venture Food',
      v2_desc: 'Quick-service dining and beverage concepts built for operational efficiency in Abha and expanding across the Kingdom.',

      v3_sector: 'Specialty Coffee',
      v3_name: 'Venture Cafe & Qahwa',
      v3_desc: 'Craft coffee concepts, pour-over bars, and specialty bean and equipment operations.',

      v4_sector: 'Technology & Cloud Infrastructure',
      v4_name: 'HostZo & SaaS',
      v4_desc: 'Managed web hosting, digital infrastructure, and vertical software platforms including MirnoQR.',

      v5_sector: 'Manpower & Workforce Solutions',
      v5_name: 'Mirno Workforce',
      v5_desc: 'Reliable staffing, operational personnel, and B2B workforce deployment across Saudi Arabia.',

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
      u2_tag: 'Infrastructure',
      u2_title: 'HostZo introduces upgraded managed infrastructure and MirnoQR hospitality suite',
      u2_excerpt: 'Low-latency cloud hosting stacks paired with QR-native ordering, digital menus, and branch analytics for multi-site F&B operators.',

      u3_date: '14 Sep 2026',
      u3_tag: 'Expansion',
      u3_title: 'Mirno Venture consolidates hospitality, coffee, and workforce operations under unified governance',
      u3_excerpt: 'Shared procurement, compliance, and B2B staffing standards strengthen operational readiness across Riyadh, Abha, and Khamis Mushait.',

      /* Partners Marquee */
      partners_title: 'Partners & Institutions',
      partners_sub: 'Institutional bodies, assessment networks, and group platforms across our operating ecosystem.',
      marquee_pause: 'Pause',
      marquee_play: 'Play',

      /* Footer */
      footer_kicker: 'Inquiries & Mandates',
      footer_cta_title: 'Partner with a disciplined operator in Saudi Arabia.',
      footer_cta_button: 'Initiate Inquiry',
      footer_hq_title: 'Corporate Registry',
      footer_company_full: 'Mirno Venture Company',
      footer_cities_line1: 'Riyadh · Abha · Khamis Mushait',
      footer_cities_line2: 'Kingdom of Saudi Arabia',
      footer_sectors_title: 'Sectors',
      footer_direct_title: 'Direct Channels',
      footer_whatsapp: 'WhatsApp Business',
      footer_language_title: 'Language & Legal',
      footer_pdpl: 'Saudi PDPL Privacy Notice',
      footer_copyright: '© 2027 Mirno Venture Company. All rights reserved.',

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
      sector_education: 'Education & Assessment (EduVenture)',
      sector_food_coffee: 'Food & Specialty Coffee',
      sector_it: 'IT, Cloud Hosting & SaaS (HostZo / MirnoQR)',
      sector_manpower: 'Manpower & Workforce Solutions',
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
      pdpl_p1: 'Mirno Venture Company (Commercial Registration National Number: 7051849649) respects your privacy and handles personal data in accordance with the Personal Data Protection Law (PDPL) of the Kingdom of Saudi Arabia.',
      pdpl_p2: 'Information submitted through our partnership inquiry form (such as name, organization, email, phone number, and message) is collected strictly for evaluating business, institutional, and vendor inquiries. We do not sell personal data or share it with unaffiliated third parties except as required by applicable Saudi law.',
      pdpl_p3: 'To request access, correction, or deletion of your submitted contact information, email hello@mirno.sa referencing your inquiry date or reference code.',

      lang_switched_msg: 'Language switched to English.',
      toggle_to_ar_aria: 'Switch language to Arabic',
      toggle_to_en_aria: 'التبديل إلى اللغة الإنجليزية',
    },

    ar: {
      page_title: 'شركة ميرنو فينتشر | بناء مشاريع جوهرية في المملكة العربية السعودية',
      page_description: 'شركة ميرنو فينتشر (mirno.sa، السجل التجاري الرقم الوطني: 7051849649) شركة قابضة متعددة القطاعات تعمل في التعليم والضيافة والقهوة المختصة والبنية التحتية السحابية وحلول القوى العاملة.',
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
      cr_short: 'الرقم الوطني للسجل',
      cr_full_label: 'الرقم الوطني للسجل التجاري',

      /* Hero */
      hero_eyebrow: 'المملكة العربية السعودية — شركة قابضة متعددة القطاعات',
      hero_headline: 'نبني مشاريع جوهرية في المملكة العربية السعودية.',
      hero_subheadline: 'شركة قابضة متعددة القطاعات تعمل في مجالات التعليم، والضيافة، والتقنية، وحلول القوى العاملة.',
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
      about_headline: 'مؤسسة للاستدامة والوضوح التشغيلي والأثر القابل للقياس في مختلف مناطق المملكة.',
      about_p1: 'تقوم شركة ميرنو فينتشر بتطوير وتشغيل شركات متخصصة في ركائز حيوية من الاقتصاد الحقيقي في المملكة العربية السعودية — بدءاً من التدريب العالي المعتمد والاختبارات الدولية الرسمية، وصولاً إلى الضيافة عالية الكفاءة والقهوة المختصة والبنية التحتية السحابية وتوفير القوى العاملة.',
      about_p2: 'تعمل الشركة انطلاقاً من مقرها في المملكة العربية السعودية تحت الرقم الوطني للسجل التجاري 7051849649، مع التركيز على الحوكمة واقتصاديات الوحدة المتكررة وسرعة التنفيذ، حيث يدير كل مشروع قيادة متخصصة مدعومة بمعايير المجموعة المشتركة.',
      metrics_aria: 'المؤشرات التشغيلية',
      metric_sectors_label: 'القطاعات النشطة',
      metric_sectors_sub: 'قطاعات اقتصادية رئيسية',
      metric_cities_label: 'المدن التشغيلية',
      metric_cities_sub: 'الرياض · أبها · خميس مشيط',
      metric_ventures_label: 'المشاريع المتخصصة',
      metric_ventures_sub: 'شركات ومنصات عاملة',
      metric_cr_label: 'الرقم الوطني للسجل',
      metric_cr_sub: 'المملكة العربية السعودية',

      /* Ventures */
      ventures_kicker: 'المحفظة',
      ventures_title: 'المشاريع الرئيسية',
      ventures_lead: 'خمسة قطاعات تشغيلية حيوية مصممة لخدمة الأسواق المؤسسية والاستهلاكية في المملكة.',
      view_venture: 'عرض المشروع',

      v1_sector: 'التعليم والتقييم والاختبارات',
      v1_name: 'إيديو فينتشر',
      v1_desc: 'معهد تدريب عالٍ مرخص من المؤسسة العامة للتدريب التقني والمهني ومركز اختبارات رسمي لتقديم آيلتس وأبتيس والاختبارات المهنية في المملكة.',

      v2_sector: 'الأغذية والضيافة',
      v2_name: 'فينتشر فود',
      v2_desc: 'مفاهيم مطاعم الخدمة السريعة والمشروبات المصممة لكفاءة التشغيل في أبها والتوسع في مختلف مناطق المملكة.',

      v3_sector: 'القهوة المختصة',
      v3_name: 'فينتشر كافيه وقهوة',
      v3_desc: 'مفاهيم القهوة الحرفية وبارات التقطير وعمليات البن المختص والمعدات التشغيلية.',

      v4_sector: 'التقنية والبنية السحابية',
      v4_name: 'هوست زو والبرمجيات السحابية',
      v4_desc: 'استضافة مواقع مُدارة وبنية رقمية ومنصات برمجية متخصصة بما في ذلك نظام MirnoQR.',

      v5_sector: 'القوى العاملة وحلول التوظيف',
      v5_name: 'ميرنو للقوى العاملة',
      v5_desc: 'توفير الكوادر التشغيلية الموثوقة وحلول التوظيف والتشغيل للشركات في المملكة العربية السعودية.',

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
      u2_tag: 'البنية التقنية',
      u2_title: 'هوست زو تطلق الجيل الجديد من الاستضافة المُدارة ومنصة MirnoQR للضيافة',
      u2_excerpt: 'بنية استضافة سحابية منخفضة الكمون مدعومة بأنظمة الطلب عبر رمز QR والقوائم الرقمية وتحليلات الفروع.',

      u3_date: '١٤ سبتمبر ٢٠٢٦',
      u3_tag: 'التوسع',
      u3_title: 'ميرنو فينتشر توحّد حوكمة قطاعات الضيافة والقهوة والقوى العاملة',
      u3_excerpt: 'معايير مشتركة للمشتريات والامتثال وتوفير الكوادر تعزز الجاهزية التشغيلية في الرياض وأبها وخميس مشيط.',

      /* Partners Marquee */
      partners_title: 'الشركاء والجهات المؤسسية',
      partners_sub: 'الجهات التنظيمية وشبكات الاختبارات الدولية ومنصات المجموعة ضمن منظومتنا التشغيلية.',
      marquee_pause: 'إيقاف',
      marquee_play: 'تشغيل',

      /* Footer */
      footer_kicker: 'الاستفسارات والشراكات',
      footer_cta_title: 'تشارك مع مشغّل منضبط في المملكة العربية السعودية.',
      footer_cta_button: 'ابدأ التواصل',
      footer_hq_title: 'السجل المؤسسي',
      footer_company_full: 'شركة ميرنو فينتشر',
      footer_cities_line1: 'الرياض · أبها · خميس مشيط',
      footer_cities_line2: 'المملكة العربية السعودية',
      footer_sectors_title: 'القطاعات',
      footer_direct_title: 'قنوات التواصل المباشر',
      footer_whatsapp: 'واتساب للأعمال',
      footer_language_title: 'اللغة والجانب النظامي',
      footer_pdpl: 'إشعار خصوصية البيانات (PDPL)',
      footer_copyright: '© ٢٠٢٧ شركة ميرنو فينتشر. جميع الحقوق محفوظة.',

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
      sector_education: 'التعليم والتقييم (إيديو فينتشر)',
      sector_food_coffee: 'الأغذية والقهوة المختصة',
      sector_it: 'التقنية والاستضافة السحابية (HostZo / MirnoQR)',
      sector_manpower: 'القوى العاملة وحلول التوظيف',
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
      pdpl_p1: 'تلتزم شركة ميرنو فينتشر (الرقم الوطني للسجل التجاري: 7051849649) بحماية خصوصيتك ومعالجة البيانات الشخصية وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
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
        sector: 'Education & Assessment',
        name: 'EduVenture',
        overview: 'EduVenture operates as a TVTC-licensed higher training institute and accredited official examination center serving candidates, universities, and corporate partners across Saudi Arabia.',
        focus: 'Accredited training & high-stakes international testing',
        footprint: 'Abha · Khamis Mushait · National candidate reach',
        highlights: [
          'Official computer-delivered and paper-based IELTS examination venue',
          'Accredited Aptis English proficiency testing and institutional cohorts',
          'Professional certification proctoring built to international security standards',
          'Structured English and career-readiness training programs licensed by TVTC',
        ],
      },
      ar: {
        sector: 'التعليم والتقييم والاختبارات',
        name: 'إيديو فينتشر',
        overview: 'تعمل إيديو فينتشر كمعهد تدريب عالٍ مرخص من المؤسسة العامة للتدريب التقني والمهني ومركز اختبارات رسمي معتمد يخدم المتقدمين والجامعات والجهات المؤسسية في المملكة.',
        focus: 'التدريب المعتمد والاختبارات الدولية عالية الموثوقية',
        footprint: 'أبها · خميس مشيط · خدمة المتقدمين على مستوى المملكة',
        highlights: [
          'مركز رسمي معتمد لاختبارات IELTS المحوسبة والورقية',
          'تنفيذ اختبارات Aptis المعتمدة لتقييم كفاءة اللغة الإنجليزية للمؤسسات والأفراد',
          'مراقبة وتنفيذ الاختبارات المهنية وفق أعلى معايير الأمن والجودة الدولية',
          'برامج تدريب لغوي وتأهيل مهني مرخصة من المؤسسة العامة للتدريب التقني والمهني',
        ],
      },
    },
    food: {
      index: '02',
      sectorValue: 'food-coffee',
      image: 'assets/venture-food.jpg',
      externalUrl: '',
      externalLabel: '',
      en: {
        sector: 'Food & Hospitality',
        name: 'Venture Food',
        overview: 'Venture Food builds disciplined quick-service dining and beverage concepts engineered for fast throughput, consistent quality, and scalable branch economics across the Kingdom.',
        focus: 'Quick-service restaurant (QSR) operations & multi-site rollout',
        footprint: 'Abha · Asir Region · Expanding Kingdom-wide',
        highlights: [
          'Standardized kitchen workflows optimized for peak-hour reliability',
          'Centralized supplier sourcing and strict food-safety compliance',
          'Digital ordering readiness integrated directly with MirnoQR platforms',
          'Unit-level reporting designed for repeatable franchise and branch growth',
        ],
      },
      ar: {
        sector: 'الأغذية والضيافة',
        name: 'فينتشر فود',
        overview: 'تطور فينتشر فود مفاهيم مطاعم الخدمة السريعة والمشروبات المصممة لسرعة الخدمة وثبات الجودة وكفاءة اقتصاديات الفروع القابلة للتوسع داخل المملكة.',
        focus: 'تشغيل مطاعم الخدمة السريعة والتوسع متعدد الفروع',
        footprint: 'أبها · منطقة عسير · خطط توسع على مستوى المملكة',
        highlights: [
          'عمليات مطبخ معيارية مصممة للحفاظ على الموثوقية خلال أوقات الذروة',
          'سلاسل توريد مركزية والتزام صارم بمعايير سلامة الغذاء',
          'تكامل مباشر مع أنظمة الطلب الرقمي ومنصة MirnoQR',
          'تقارير أداء على مستوى كل فرع لدعم النمو والتوسع المستدام',
        ],
      },
    },
    coffee: {
      index: '03',
      sectorValue: 'food-coffee',
      image: 'assets/venture-coffee.jpg',
      externalUrl: '',
      externalLabel: '',
      en: {
        sector: 'Specialty Coffee',
        name: 'Venture Cafe & Qahwa',
        overview: 'Venture Cafe & Qahwa unites architectural coffee spaces with Saudi hospitality heritage — operating specialty espresso and pour-over bars alongside curated bean and equipment lines.',
        focus: 'Specialty cafés, pour-over bars & coffee supply',
        footprint: 'Southern Region · Riyadh pipeline',
        highlights: [
          'Curated single-origin roasts, manual pour-over, and modern Saudi qahwa service',
          'Minimalist store architecture designed for calm guest experiences',
          'Commercial coffee equipment sourcing and barista workflow training',
          'Wholesale bean supply readiness for corporate and hospitality clients',
        ],
      },
      ar: {
        sector: 'القهوة المختصة',
        name: 'فينتشر كافيه وقهوة',
        overview: 'تجمع فينتشر كافيه وقهوة بين التصميم المعماري المعاصر وأصالة الضيافة السعودية، عبر تشغيل بارات القهوة المختصة والتقطير اليدوي وتوريد البن والمعدات.',
        focus: 'المقاهي المختصة وبارات التقطير وتوريد البن والمعدات',
        footprint: 'المنطقة الجنوبية · توسع مستقبلي نحو الرياض',
        highlights: [
          'محاصيل قهوة مختصة منتقاة وطرق تقطير يدوية وضيافة قهوة سعودية معاصرة',
          'تصميم معماري هادئ يمنح الضيوف تجربة استثنائية ومتزنة',
          'توفير المعدات التجارية وتأهيل فرق الباريستا وفق معايير احترافية',
          'جاهزية التوريد بالجملة للجهات والشركات وقطاع الضيافة',
        ],
      },
    },
    tech: {
      index: '04',
      sectorValue: 'it',
      image: 'assets/venture-tech.jpg',
      externalUrl: 'https://hostzo.com',
      externalLabel: 'hostzo.com',
      en: {
        sector: 'Technology & Cloud Infrastructure',
        name: 'HostZo & SaaS',
        overview: 'HostZo powers businesses with resilient managed web hosting and cloud infrastructure, complemented by Mirno Venture’s vertical SaaS products including the MirnoQR hospitality suite.',
        focus: 'Managed hosting, cloud ops & vertical B2B software',
        footprint: 'Saudi Arabia & global edge delivery',
        highlights: [
          'High-availability managed web hosting, DNS, and SSL operations via hostzo.com',
          'MirnoQR: QR-native ordering, digital menus, and live branch analytics for F&B',
          'Security-first infrastructure hardening, automated backups, and uptime monitoring',
          'Dedicated technical support aligning with growing SME and enterprise workloads',
        ],
      },
      ar: {
        sector: 'التقنية والبنية السحابية',
        name: 'هوست زو والبرمجيات السحابية',
        overview: 'توفر هوست زو خدمات استضافة مواقع مُدارة وبنية سحابية موثوقة للشركات، إلى جانب منظومة المنتجات البرمجية المتخصصة التابعة للمجموعة وفي مقدمتها نظام MirnoQR.',
        focus: 'الاستضافة المُدارة والعمليات السحابية وبرمجيات الأعمال',
        footprint: 'المملكة العربية السعودية وتوزيع عالمي للخدمة',
        highlights: [
          'استضافة مُدارة عالية الاعتمادية وإدارة DNS وشهادات الأمان عبر hostzo.com',
          'منصة MirnoQR للطلب عبر رمز QR والقوائم الرقمية وتحليلات الفروع',
          'تحصين أمني للبنية التحتية ونسخ احتياطي آلي ومراقبة مستمرة للاستمرارية',
          'دعم فني متخصص يواكب نمو المنشآت الصغيرة والمتوسطة والمؤسسات',
        ],
      },
    },
    workforce: {
      index: '05',
      sectorValue: 'manpower',
      image: 'assets/venture-workforce.jpg',
      externalUrl: '',
      externalLabel: '',
      en: {
        sector: 'Manpower & Workforce Solutions',
        name: 'Mirno Workforce',
        overview: 'Mirno Workforce delivers compliant, dependable staffing and operational personnel tailored to hospitality, facilities, events, and commercial B2B contracts across Saudi Arabia.',
        focus: 'B2B workforce deployment & operational staffing',
        footprint: 'Riyadh · Abha · Khamis Mushait',
        highlights: [
          'Vetted operational personnel for hospitality, retail, and support functions',
          'Flexible SLA-backed deployment for seasonal peaks and multi-site contracts',
          'Centralized onboarding, attendance tracking, and compliance governance',
          'Single accountable partner for enterprise procurement and HR teams',
        ],
      },
      ar: {
        sector: 'القوى العاملة وحلول التوظيف',
        name: 'ميرنو للقوى العاملة',
        overview: 'تقدم ميرنو للقوى العاملة حلول توظيف وإمداد كوادر تشغيلية موثوقة ومتوافقة نظامياً لقطاعات الضيافة والمرافق والفعاليات وعقود الأعمال في المملكة.',
        focus: 'توفير القوى العاملة لقطاع الأعمال والتشغيل الميداني',
        footprint: 'الرياض · أبها · خميس مشيط',
        highlights: [
          'كوادر تشغيلية مؤهلة لقطاعات الضيافة والتجزئة والخدمات المساندة',
          'مرونة في الإمداد وفق اتفاقيات مستوى خدمة لتغطية المواسم والمشاريع متعددة المواقع',
          'عمليات استقطاب ومتابعة حضور وحوكمة امتثال مركزية',
          'شريك تشغيلي واحد يسهل التنسيق لإدارات المشتريات والموارد البشرية',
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
          'EduVenture (venture.edu.sa), the education and assessment subsidiary of Mirno Venture Company, has commissioned expanded computer-delivered testing capacity designed to meet rising demand for IELTS, Aptis, and professional certification exams across the Asir region.',
          'The upgraded facility features acoustically insulated rooms, redundant power and connectivity links, and dedicated invigilation stations calibrated to international exam-delivery protocols.',
          'By increasing weekly session availability, EduVenture shortens wait times for university applicants, scholarship candidates, and corporate training cohorts while upholding TVTC institutional standards.',
        ],
      },
      ar: {
        tag: 'التعليم',
        date: '١٢ ديسمبر ٢٠٢٦',
        title: 'إيديو فينتشر توسع الطاقة الاستيعابية للاختبارات الرسمية المحوسبة في المنطقة الجنوبية',
        paragraphs: [
          'أطلقت شركة إيديو فينتشر (venture.edu.sa)، ذراع التعليم والتقييم في شركة ميرنو فينتشر، توسعة جديدة لطاقتها الاستيعابية في الاختبارات المحوسبة لتلبية الطلب المتزايد على اختبارات آيلتس وأبتيس والشهادات المهنية في منطقة عسير.',
          'تتضمن المرافق المطورة قاعات معزولة صوتياً وأنظمة طاقة واتصال احتياطية ومحطات مراقبة مجهزة وفق معايير تقديم الاختبارات الدولية المعتمدة.',
          'وتسهم زيادة الجلسات الأسبوعية في تقليص فترات الانتظار لمتقدمي الجامعات والابتعاث وبرامج التدريب المؤسسي مع الالتزام التام بمعايير المؤسسة العامة للتدريب التقني والمهني.',
        ],
      },
    },
    u2: {
      en: {
        tag: 'Infrastructure',
        date: '28 Oct 2026',
        title: 'HostZo introduces upgraded managed infrastructure and MirnoQR hospitality suite',
        paragraphs: [
          'Mirno Venture’s technology division, HostZo (hostzo.com), has rolled out an upgraded managed cloud hosting architecture focused on uptime resilience, simplified domain governance, and low-latency performance for regional businesses.',
          'Alongside infrastructure enhancements, the team released an updated version of MirnoQR — a vertical SaaS platform built for quick-service restaurants and specialty cafés requiring instant QR ordering, multilingual digital menus, and real-time branch reporting.',
          'Both offerings share unified engineering support, giving operators inside and outside the Mirno portfolio a single dependable digital backbone.',
        ],
      },
      ar: {
        tag: 'البنية التقنية',
        date: '٢٨ أكتوبر ٢٠٢٦',
        title: 'هوست زو تطلق الجيل الجديد من الاستضافة المُدارة ومنصة MirnoQR للضيافة',
        paragraphs: [
          'أطلق القطاع التقني في ميرنو فينتشر، هوست زو (hostzo.com)، بنية استضافة سحابية مُدارة مطورة تركز على استمرارية التشغيل وسهولة إدارة النطاقات والأداء السريع للشركات في المنطقة.',
          'وبالتوازي مع ذلك، أتاح الفريق تحديثاً رئيسياً لمنصة MirnoQR المصممة لمطاعم الخدمة السريعة والمقاهي المختصة لتمكين الطلب الفوري عبر رمز QR والقوائم الرقمية متعددة اللغات وتقارير الفروع اللحظية.',
          'ويخضع كلا الحلين لدعم هندسي موحد يوفر للمشغلين داخل مجموعة ميرنو وخارجها أساساً رقمياً موثوقاً.',
        ],
      },
    },
    u3: {
      en: {
        tag: 'Expansion',
        date: '14 Sep 2026',
        title: 'Mirno Venture consolidates hospitality, coffee, and workforce operations under unified governance',
        paragraphs: [
          'To prepare for multi-city growth across Riyadh, Abha, and Khamis Mushait, Mirno Venture Company has aligned Venture Food, Venture Cafe & Qahwa, and Mirno Workforce under a shared corporate governance and procurement framework.',
          'The unified operating model centralizes vendor qualification, compliance oversight, and staffing readiness — freeing individual venture managers to focus directly on guest experience, unit economics, and service quality.',
          'The milestone reflects the holding company’s long-horizon strategy of building resilient, repeatable operating platforms across Saudi Arabia’s essential sectors.',
        ],
      },
      ar: {
        tag: 'التوسع',
        date: '١٤ سبتمبر ٢٠٢٦',
        title: 'ميرنو فينتشر توحّد حوكمة قطاعات الضيافة والقهوة والقوى العاملة',
        paragraphs: [
          'استعداداً للتوسع متعدد المدن في الرياض وأبها وخميس مشيط، وحّدت شركة ميرنو فينتشر أعمال فينتشر فود وفينتشر كافيه وقهوة وميرنو للقوى العاملة تحت إطار موحد للحوكمة والمشتريات.',
          'يتولى النموذج التشغيلي الموحد مركزية تأهيل الموردين والرقابة على الامتثال وجاهزية الكوادر، مما يتيح لمديري المشاريع التركيز المباشر على تجربة الضيف وجودة الخدمة وكفاءة التشغيل.',
          'ويعكس هذا الإنجاز رؤية الشركة القابضة بعيدة المدى في بناء منصات تشغيلية مستدامة وقابلة للتكرار عبر القطاعات الجوهرية في المملكة.',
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
    return i18n[currentLang]?.[key] ?? i18n.en[key] ?? key;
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
     PDPL Privacy Notice Modal
     ------------------------------------------------------------------------ */
  const pdplModal = document.getElementById('pdpl-modal');
  document.getElementById('open-pdpl')?.addEventListener('click', () => {
    pdplModal?.showModal();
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
