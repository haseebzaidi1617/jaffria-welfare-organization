/**
 * Bilingual content repository (English & Urdu) for
 * Jaffria Welfare Organization Jamke Chattha.
 * All constitution clauses, aims, guiding principles, posters,
 * and contact details are sourced from the organization's official records.
 */

window.JWO_DATA = {
  meta: {
    phoneNumbers: [
      { display: "0319-2626926", raw: "923192626926", tel: "+923192626926", primary: true },
      { display: "0309-3334446", raw: "923093334446", tel: "+923093334446", primary: true },
      { display: "0313-5074949", raw: "923135074949", tel: "+923135074949", primary: false },
      { display: "0300-1561464", raw: "923001561464", tel: "+923001561464", primary: false }
    ],
    bankAccounts: [
      {
        holder: "SYED SAMAR ABBAS ZAIDI",
        bank: "ALFALAH BANK",
        account: "84331011175908"
      },
      {
        holder: "SYED ADNAN ALI",
        bank: "MEEZAN BANK",
        account: "02330104931918"
      },
      {
        holder: "SYED AHSAN ALI",
        bank: "ASKARI BANK",
        account: "00260210118313"
      },
      {
        holder: "SYED SAMAR ABBAS ZAIDI",
        bank: "EASYPAISA",
        account: "03192626926"
      }
    ],
    images: {
      logo: "assets/images/logo.jpeg",
      crockeryBanner: "assets/images/banner-crockery-fund.jpeg",
      aimsPoster: "assets/images/poster-aims-emerald.jpeg",
      principlesPoster: "assets/images/poster-islamic-principles.jpeg",
      eventBedset: "assets/images/event-bedset-assistance.jpeg"
    },
    githubRepo: {
      owner: "haseebzaidi1617",
      repo: "jaffria-welfare-organization",
      branch: "main",
      galleryJsonPath: "data/ceo-gallery.json",
      imagesDir: "assets/images/activities"
    }
  },

  ui: {
    en: {
      orgShort: "Jaffria Welfare",
      orgName: "Jaffria Welfare Organization Jamke Chattha",
      tagline: "Together for a Better Tomorrow",
      sacredMotto: "Service to Humanity is Worship",
      location: "Mohalla Sadaat, Jamke Chattha, District Wazirabad (Gujranwala Region)",
      nonPoliticalBadge: "Non-Political • Non-Profit • Community Welfare",
      switchToLang: "اردو",
      switchLangTooltip: "Switch to Urdu (اردو)",
      themeDarkLabel: "Light Blue",
      themeLightLabel: "Light Green",
      menuLabel: "Menu",
      tabs: [
        { id: "overview", label: "Overview", icon: "home" },
        { id: "history", label: "History", icon: "history" },
        { id: "team", label: "Team", icon: "users" },
        { id: "current", label: "Our Current Projects", icon: "activity" },
        { id: "gallery", label: "Gallery", icon: "image" },
        { id: "previous", label: "Previous Activities", icon: "check-circle" },
        { id: "future", label: "Future Missions", icon: "compass" },
        { id: "constitution", label: "Constitution", icon: "book-open" },
        { id: "principles", label: "Guiding Principles", icon: "sparkles" },
        { id: "contact", label: "Contact & Join", icon: "phone" }
      ],
      hero: {
        ctaDonate: "Donate Now",
        ctaJoin: "Become a Member (Rs. 500/mo)",
        ctaConstitution: "Read Constitution",
        ctaCurrent: "See Our Current Projects",
        stats: [
          { value: "Rs. 500", label: "Standard Monthly Fund" },
          { value: "9", label: "Core Welfare Pillars" },
          { value: "10 + 17", label: "Core Committee & Nizarat" },
          { value: "100%", label: "Receipt-Based Transparency" },
          { value: "72 Members", label: "Total Organization Members" }
        ]
      },
      donateModal: {
        title: "Donate Now — Official Bank Accounts",
        subtitle: "Per Article 4 of our Constitution, every rupee is recorded and spent strictly on verified welfare work with receipt-based transparency.",
        holderLabel: "Account Title",
        bankLabel: "Bank Name",
        accountLabel: "Account Number",
        copyBtn: "Copy Account No.",
        copiedMsg: "Account number copied to clipboard!",
        whatsappNote: "After sending your donation, share your receipt on WhatsApp for official record."
      },
      sections: {
        aimsTitle: "Aims & Objectives (Aghraz-o-Maqasid)",
        aimsSubtitle: "Nine foundational welfare pillars guiding our service for Momineen and the local community in Jamke Chattha.",
        eventsPostersTitle: "Events Posters",
        eventsPostersSubtitle: "Official welfare posters and awareness charters — click any poster to inspect in full resolution.",
        announcementsTitle: "Announcements",
        announcementsSubtitle: "Current community appeals, fundraising updates, and milestone announcements.",
        ceoGalleryTitle: "Activities Gallery (Added by Admin)",
        ceoGallerySubtitle: "Field welfare activities and community moments published by the Admin for all website visitors.",
        ceoAddPhotoBtn: "Publish Activity Pictures (Admin)",
        ceoGalleryEmpty: "No activity pictures added yet. New activity photos published by the Admin will appear here for everyone visiting the website.",
        historyTitle: "History",
        historySubtitle: "Founded on 28 October 2023 in Jamke Chatha to serve humanity, orphans, and underprivileged families.",
        teamTitle: "Organizational Structure & Team",
        teamSubtitle: "A two-tier governance model ensuring elders' wisdom, majority consensus, and accountable day-to-day execution.",
        currentTitle: "Current Projects – Jaffria Welfare Organization Jamke Chatha",
        currentSubtitle: "Active welfare programs supporting orphan families, education, marriage assistance, and medical first aid.",
        previousTitle: "Previous Activities",
        previousSubtitle: "Alhamdulillah — completed community welfare initiatives, utility support, and collective marriage donations.",
        futureTitle: "Future Missions & Roadmap",
        futureSubtitle: "Long-term community institutions we are building together — join us with Rs. 300 or Rs. 500 monthly.",
        constitutionTitle: "Constitution (Dastoor)",
        constitutionSubtitle: "The 10 official articles governing membership, financial transparency, discipline, and decision-making.",
        constitutionSearchPlaceholder: "Search articles (e.g., 500, receipt, meeting, Nizarat)...",
        principlesTitle: "Quran & Ahlulbayt (A.S.) Guiding Principles",
        principlesSubtitle: "Moral, spiritual, and social guidelines published by Jaffria Welfare Society Jamke Chattha.",
        contactTitle: "Contact & Membership Application",
        contactSubtitle: "Reach out to our Liaison Secretary or join the monthly welfare mission in Jamke Chattha."
      },
      calculator: {
        title: "Collective Impact Estimator",
        subtitle: "See how small, consistent monthly contributions of Rs. 300 or Rs. 500 unite to build community welfare.",
        membersLabel: "Contributing Members",
        tierLabel: "Monthly Contribution Tier",
        monthlyTotalLabel: "Monthly Fund Pool",
        yearlyTotalLabel: "Annual Welfare Capacity",
        ruleNote: "Per Article 10: Any major expenditure above Rs. 10,000 requires formal approval from the Supervisory Board (Nizarat)."
      },
      form: {
        title: "Membership / Inquiry Request",
        subtitle: "Per Article 3, new members join with the endorsement of 2 existing members and a monthly pledge of Rs. 500 (or Rs. 300 / as able).",
        nameLabel: "Full Name",
        namePlaceholder: "Enter your full name",
        phoneLabel: "Phone / WhatsApp Number",
        phonePlaceholder: "03XX-XXXXXXX",
        mohallaLabel: "Area / Mohalla",
        mohallaPlaceholder: "e.g., Mohalla Sadaat, Jamke Chattha",
        planLabel: "Monthly Contribution Pledge",
        planOptions: [
          "Rs. 500 / month (Standard Membership)",
          "Rs. 300 / month (Starter Contribution)",
          "Custom / As Able (Article 3)",
          "General Inquiry / Seeking Assistance"
        ],
        ref1Label: "Recommending Member 1 (Optional for inquiry)",
        ref1Placeholder: "Name of 1st existing member",
        ref2Label: "Recommending Member 2 (Optional for inquiry)",
        ref2Placeholder: "Name of 2nd existing member",
        messageLabel: "Message / Notes",
        messagePlaceholder: "How would you like to contribute or connect?",
        recipientLabel: "Send via WhatsApp to:",
        submitWhatsApp: "Send via WhatsApp",
        copySummary: "Copy Application Text",
        copiedSuccess: "Application text copied to clipboard!",
        validationError: "Please enter your full name and phone number first."
      },
      footer: {
        prayer: "Duago: Jaffria Welfare Organization Jamke Chattha",
        rights: "Non-Political • Non-Profit • Transparent Community Welfare",
        quickLinks: "Quick Navigation",
        contactHeading: "Official Contact Numbers"
      }
    },

    ur: {
      orgShort: "جعفریہ ویلفیئر",
      orgName: "جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ",
      tagline: "بہتر کل کے لیے ایک ساتھ",
      sacredMotto: "خدمتِ خلق عبادت ہے",
      location: "محلہ سادات، جامکے چٹھہ، ضلع وزیرآباد (ریجن گوجرانوالہ)",
      nonPoliticalBadge: "غیر سیاسی • غیر منافع بخش • فلاحی تنظیم",
      switchToLang: "English",
      switchLangTooltip: "انگریزی زبان منتخب کریں (English)",
      themeDarkLabel: "ہلکا نیلا",
      themeLightLabel: "ہلکا سبز",
      menuLabel: "مینو",
      tabs: [
        { id: "overview", label: "سرورق", icon: "home" },
        { id: "history", label: "تاریخ", icon: "history" },
        { id: "team", label: "تنظیمی ٹیم", icon: "users" },
        { id: "current", label: "ہمارے موجودہ منصوبے", icon: "activity" },
        { id: "gallery", label: "گیلری", icon: "image" },
        { id: "previous", label: "سابقہ سرگرمیاں", icon: "check-circle" },
        { id: "future", label: "مستقبل کے مشن", icon: "compass" },
        { id: "constitution", label: "دستورِ تنظیم", icon: "book-open" },
        { id: "principles", label: "رہنما اصول", icon: "sparkles" },
        { id: "contact", label: "رابطہ و رکنیت", icon: "phone" }
      ],
      hero: {
        ctaDonate: "ابھی عطیہ دیں",
        ctaJoin: "رکن بنیں (ماہانہ 500 روپے)",
        ctaConstitution: "دستور پڑھیں",
        ctaCurrent: "موجودہ منصوبے دیکھیں",
        stats: [
          { value: "500 روپے", label: "ماہانہ بنیادی فنڈ" },
          { value: "9 ستون", label: "اغراض و مقاصد" },
          { value: "10 + 17", label: "کور کمیٹی اور نظارَت" },
          { value: "100%", label: "رسید کے ساتھ شفاف حساب" },
          { value: "72 اراکین", label: "تنظیم کے کل اراکین" }
        ]
      },
      donateModal: {
        title: "ابھی عطیہ دیں — بینک اکاؤنٹس کی تفصیل",
        subtitle: "دستور کی دفعہ 4 کے مطابق ہر روپیہ مکمل رسید اور شفافیت کے ساتھ صرف فلاحی کاموں پر خرچ کیا جاتا ہے۔",
        holderLabel: "اکاؤنٹ ٹائٹل",
        bankLabel: "بینک کا نام",
        accountLabel: "اکاؤنٹ نمبر",
        copyBtn: "اکاؤنٹ نمبر کاپی کریں",
        copiedMsg: "اکاؤنٹ نمبر کاپی ہو گیا!",
        whatsappNote: "عطیہ بھیجنے کے بعد رسید واٹس ایپ پر ضرور شیئر کریں۔"
      },
      sections: {
        aimsTitle: "اغراض و مقاصد",
        aimsSubtitle: "مومنین کی فلاح و بہبود کے لیے جامکے چٹھہ میں قائم پلیٹ فارم کے 9 بنیادی ستون۔",
        eventsPostersTitle: "ایونٹس پوسٹرز",
        eventsPostersSubtitle: "تنظیمی پوسٹرز اور فلاحی چارٹرز — مکمل تصویر دیکھنے کے لیے کلک کریں۔",
        announcementsTitle: "اعلانات",
        announcementsSubtitle: "تازہ ترین فلاحی اپیلیں، مہمات اور اہم اعلانات۔",
        ceoGalleryTitle: "سرگرمیوں کی گیلری (ایڈمن کی جانب سے)",
        ceoGallerySubtitle: "تنظیم کے ایڈمن کی جانب سے شامل کردہ فلاحی سرگرمیوں کی تصاویر — تمام زائرین کے لیے دستیاب۔",
        ceoAddPhotoBtn: "سرگرمی کی تصاویر شائع کریں (ایڈمن)",
        ceoGalleryEmpty: "ابھی تک کوئی سرگرمی کی تصویر شامل نہیں کی گئی۔ ایڈمن کی جانب سے شائع کردہ نئی تصاویر تمام زائرین کو یہاں نظر آئیں گی۔",
        historyTitle: "تاریخ",
        historySubtitle: "28 اکتوبر 2023ء کو جامکے چٹھہ میں خدمتِ خلق، یتیم بچوں اور مستحق خاندانوں کی مدد کے لیے بنیاد رکھی گئی۔",
        teamTitle: "تنظیمی ڈھانچہ اور ٹیم",
        teamSubtitle: "بزرگوں کی نظارَت، اکثریتی مشاورت اور ذمہ دار کور کمیٹی پر مشتمل شفاف نظام۔",
        currentTitle: "موجودہ منصوبے — جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ",
        currentSubtitle: "یتیم خاندانوں، تعلیم، شادی میں معاونت اور فری میڈیکل فرسٹ ایڈ کے جاری فلاحی منصوبے۔",
        previousTitle: "سابقہ سرگرمیاں",
        previousSubtitle: "الحمدللہ مسجد و واٹر فلٹریشن پلانٹ کے بل، مرمت اور اجتماعی شادیوں کے لیے مکمل کیے گئے تعاون۔",
        futureTitle: "مستقبل کے منصوبے اور مشن",
        futureSubtitle: "آنے والے بڑے فلاحی ادارے اور پروگرامز — ماہانہ 300 یا 500 روپے سے اپنا حصہ ڈالیں۔",
        constitutionTitle: "دستورِ جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ",
        constitutionSubtitle: "رکنیت، فنڈ کے اصول، میٹنگز، نظم و ضبط اور تنظیمی ڈھانچے کی مکمل 10 دفعات۔",
        constitutionSearchPlaceholder: "دستور میں تلاش کریں (مثلاً: 500، رسید، میٹنگ، نظارت)...",
        principlesTitle: "قرآن و اہلبیتؑ کے مطابق زندگی گزارنے کے رہنما اصول",
        principlesSubtitle: "جعفریہ ویلفیئر سوسائٹی جامکے چٹھہ کی جانب سے شائع کردہ دینی و اخلاقی رہنمائی۔",
        contactTitle: "رابطہ اور رکنیت فارم",
        contactSubtitle: "گروپ میں شامل ہونے یا فلاحی تعاون کے لیے رابطہ سیکرٹری اور عہدیداران سے رابطہ کریں۔"
      },
      calculator: {
        title: "اجتماعی فنڈ کا تخمینہ",
        subtitle: "دیکھیں کہ کس طرح 300 یا 500 روپے ماہانہ کا چھوٹا سا تعاون مل کر بڑے فلاحی کام ممکن بناتا ہے۔",
        membersLabel: "تعاون کرنے والے اراکین",
        tierLabel: "ماہانہ تعاون کی شرح",
        monthlyTotalLabel: "ماہانہ مجموعی فنڈ",
        yearlyTotalLabel: "سالانہ فلاحی گنجائش",
        ruleNote: "دفعہ 10 کے مطابق: 10,000 روپے سے زائد کا بڑا خرچ نظارَت (Supervisory Board) کی اجازت سے ہوگا۔"
      },
      form: {
        title: "رکنیت / رابطہ درخواست",
        subtitle: "دفعہ 3 کے مطابق نیا رکن 2 پرانے اراکین کی سفارش اور ماہانہ 500 روپے (یا استطاعت کے مطابق 300 روپے) سے شامل ہو سکتا ہے۔",
        nameLabel: "مکمل نام",
        namePlaceholder: "اپنا مکمل نام لکھیں",
        phoneLabel: "فون / واٹس ایپ نمبر",
        phonePlaceholder: "03XX-XXXXXXX",
        mohallaLabel: "علاقہ / محلہ",
        mohallaPlaceholder: "مثلاً: محلہ سادات، جامکے چٹھہ",
        planLabel: "ماہانہ فنڈ کی نوعیت",
        planOptions: [
          "500 روپے ماہانہ (معیاری رکنیت)",
          "300 روپے ماہانہ (ابتدائی تعاون)",
          "استطاعت کے مطابق (دفعہ 3)",
          "عمومی معلومات / مستحق امداد رابطہ"
        ],
        ref1Label: "سفارش کنندہ رکن 1 (اختیاری)",
        ref1Placeholder: "پہلے پرانے رکن کا نام",
        ref2Label: "سفارش کنندہ رکن 2 (اختیاری)",
        ref2Placeholder: "دوسرے پرانے رکن کا نام",
        messageLabel: "پیغام / تفصیل",
        messagePlaceholder: "آپ کس طرح تعاون یا رابطہ کرنا چاہتے ہیں؟",
        recipientLabel: "واٹس ایپ وصول کنندہ نمبر:",
        submitWhatsApp: "واٹس ایپ پر بھیجیں",
        copySummary: "درخواست کاپی کریں",
        copiedSuccess: "درخواست کا متن کاپی ہو گیا!",
        validationError: "براہِ کرم اپنا نام اور فون نمبر درج کریں۔"
      },
      footer: {
        prayer: "دعا گو: جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ",
        rights: "غیر سیاسی • غیر منافع بخش • شفاف فلاحی تنظیم",
        quickLinks: "فوری لنکس",
        contactHeading: "رابطہ نمبرز"
      }
    }
  },

  aims: [
    {
      id: 1,
      icon: "book",
      en: { title: "Dars-e-Quran & Seerat-e-Ahlulbayt (A.S.)", desc: "Promoting Quranic teachings and the noble character of Ahlulbayt (A.S.) for spiritual and moral upliftment." },
      ur: { title: "درسِ قرآن و سیرتِ اہل بیتؑ", desc: "روحانی و اخلاقی تربیت کے لیے درسِ قرآن اور سیرتِ معصومینؑ کا فروغ۔" }
    },
    {
      id: 2,
      icon: "shield",
      en: { title: "Protection of Community Assets", desc: "Preserving and expanding shared assets — starting with our community crockery bank for Momineen gatherings." },
      ur: { title: "اپنے اثاثہ جات کی حفاظت", desc: "مشترکہ فلاحی اثاثہ جات (بشمول کراکری کا سامان) کی حفاظت اور ان میں اضافہ۔" }
    },
    {
      id: 3,
      icon: "briefcase",
      en: { title: "Own Business & Employment Support", desc: "Creating self-employment opportunities and guiding unemployed youth toward dignified livelihoods." },
      ur: { title: "اپنا کاروبار — بے روزگاروں کے لیے روزگار", desc: "بے روزگار افراد کے لیے باعزت روزگار اور ذاتی کاروبار میں رہنمائی و معاونت۔" }
    },
    {
      id: 4,
      icon: "graduation",
      en: { title: "School System — Light of Education", desc: "Illuminating future generations through accessible, quality educational support and a community school system." },
      ur: { title: "سکول سسٹم — تعلیم کی روشنی", desc: "نئی نسل کے روشن مستقبل کے لیے تعلیمی رہنمائی اور معیاری سکول سسٹم کا قیام۔" }
    },
    {
      id: 5,
      icon: "medical",
      en: { title: "Free Dispensary & First Aid Center", desc: "Establishing a free medical dispensary and first aid center to serve sick and deserving residents." },
      ur: { title: "فری ڈسپنسری / فرسٹ ایڈ میڈیکل سنٹر", desc: "بیمار اور مستحق افراد کے علاج معالجے کے لیے مفت ڈسپنسری اور فرسٹ ایڈ سنٹر۔" }
    },
    {
      id: 6,
      icon: "heart",
      en: { title: "Assistance for Deserving Individuals", desc: "Supporting widows, orphans, and struggling families discreetly with dignity and verified accountability." },
      ur: { title: "مستحق افراد کی امداد", desc: "یتیموں، بیواؤں اور ضرورت مند خاندانوں کی باعزت اور شفاف مالی و فلاحی مدد۔" }
    },
    {
      id: 7,
      icon: "landmark",
      en: { title: "Janazah Gah, Graveyard & Burial Needs", desc: "Maintaining the Janazah Gah, cemetery upkeep, and providing essential burial arrangements for families." },
      ur: { title: "جنازہ گاہ / قبرستان، تدفین کے لوازمات", desc: "جنازہ گاہ اور قبرستان کی دیکھ بھال اور تدفین کے ضروری لوازمات کی فراہمی۔" }
    },
    {
      id: 8,
      icon: "droplet",
      en: { title: "Water Filtration Plant Maintenance", desc: "Regular maintenance and upkeep of community water filtration plants so families have clean drinking water." },
      ur: { title: "واٹر فلٹریشن پلانٹ کی مرمت و دیکھ بھال", desc: "پینے کے صاف پانی کی فراہمی کے لیے واٹر فلٹریشن پلانٹ کی باقاعدہ مرمت و نگرانی۔" }
    },
    {
      id: 9,
      icon: "mosque",
      en: { title: "Mosque & Imambargah Utility Bills", desc: "Ensuring timely payment of electricity and utility bills for local Masajid and Imambargahs." },
      ur: { title: "مسجد و امام بارگاہ کے بل کی ادائیگی", desc: "مقامی مساجد و امام بارگاہوں کے بجلی و دیگر بلوں کی بروقت ادائیگی۔" }
    }
  ],

  history: {
    intro: {
      en: "Jaffria Welfare Organization Jamke Chatha was founded by Syed Adnan Ali on 28 October 2023, with the support and cooperation of Syed Ahsan Zaidi, Syed Muntazir Mahdi, Syed Samar Zaidi, and Syed Khurram Shahzad. The organization was established with the aim of serving humanity, supporting underprivileged families, helping orphan children, and promoting education, healthcare, and social welfare. Since its establishment, the organization has been working to bring positive changes to the community through various welfare initiatives.",
      ur: "جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ کی بنیاد سید عدنان علی نے 28 اکتوبر 2023ء کو سید احسن زیدی، سید منتظر مہدی، سید ثمر زیدی اور سید خرم شہزاد کے تعاون اور سرپرستی سے رکھی۔ اس تنظیم کے قیام کا مقصد خدمتِ خلق، مستحق خاندانوں کی مدد، یتیم بچوں کی کفالت و سرپرستی اور تعلیم، صحت اور سماجی فلاح و بہبود کو فروغ دینا ہے۔ اپنے قیام سے لے کر آج تک یہ تنظیم مختلف فلاحی اقدامات کے ذریعے معاشرے میں مثبت تبدیلی لانے کے لیے کوشاں ہے۔"
    },
    highlights: [
      {
        en: { badge: "28 October 2023", title: "Foundation by Syed Adnan Ali & Co-Founders", text: "Established in Jamke Chatha by Syed Adnan Ali with the active support and cooperation of Syed Ahsan Zaidi, Syed Muntazir Mahdi, Syed Samar Zaidi, and Syed Khurram Shahzad to serve humanity and support orphan children and deserving families." },
        ur: { badge: "28 اکتوبر 2023ء", title: "تنظیم کا قیام — سید عدنان علی اور رفقاء", text: "سید عدنان علی نے سید احسن زیدی، سید منتظر مہدی، سید ثمر زیدی اور سید خرم شہزاد کے تعاون سے خدمتِ خلق، یتیم بچوں کی امداد اور تعلیم و صحت کے فروغ کے لیے تنظیم کی بنیاد رکھی۔" }
      },
      {
        en: { badge: "Community Assets", title: "Crockery Bank & Essential Facilities", text: "With the generous cooperation of Momineen, the organization procured community crockery items and strengthened local welfare assets for collective gatherings and families in need." },
        ur: { badge: "مشترکہ اثاثہ جات", title: "کراکري کے سامان کی خریداری", text: "الحمدللہ مومنین کے تعاون سے تنظیم نے کراکری کا مکمل سامان خریدا تاکہ اجتماعی مواقع اور مستحق خاندانوں کو سہولت میسر آ سکے۔" }
      },
      {
        en: { badge: "Spiritual Foundation", title: "Quran & Ahlulbayt (A.S.) Guiding Charter", text: "Published a comprehensive community poster of 24 Guiding Principles, Usul-e-Din, and Furu-e-Din to pair material welfare with moral and spiritual reformation." },
        ur: { badge: "روحانی بنیاد", title: "قرآن و اہلبیتؑ کے رہنما اصولوں کی اشاعت", text: "مادی فلاح کے ساتھ ساتھ اخلاقی و دینی تربیت کے لیے 24 رہنما اصولوں، اصولِ دین اور فروعِ دین پر مبنی جامع چارٹر شائع کیا گیا۔" }
      },
      {
        en: { badge: "Institutionalization", title: "Adoption of the 10-Article Constitution", text: "Formalized a non-political, non-profit constitution featuring a Supervisory Board (Nizarat), 5-member Core Committee, receipt-based accounting, and majority-vote governance." },
        ur: { badge: "باقاعدہ نظم", title: "10 نکاتی دستورِ تنظیم کا نفاذ", text: "غیر سیاسی اور غیر منافع بخش اصولوں پر مبنی مکمل دستور مرتب کیا گیا جس میں نظارَت، 5 رکنی کور کمیٹی، رسید پر مبنی حساب اور اکثریتی فیصلوں کو لازم قرار دیا گیا۔" }
      }
    ]
  },

  team: {
    governanceNote: {
      en: "Every decision is anchored in collective consultation (Shura). No single individual can make unilateral decisions, and expenditures above Rs. 10,000 require formal Supervisory Board approval.",
      ur: "تنظیم کا ہر فیصلہ باہمی مشاورت اور اکثریت کی رائے سے ہوتا ہے۔ کوئی فرد اکیلا فیصلہ نہیں کر سکتا اور 10,000 روپے سے زائد کا خرچ نظارَت کی اجازت سے مشروط ہے۔"
    },
    supervisoryBoard: {
      en: {
        title: "Supervisory Board (Nizarat)",
        badge: "Highest Decision-Making Authority",
        desc: "Composed of respected elders and experienced community members. Nizarat provides strategic guidance to office-bearers, approves major initiatives, authorizes large expenditures (e.g., over Rs. 10,000), and gives the final ruling in case of any dispute."
      },
      ur: {
        title: "نظارَت (Supervisory Board)",
        badge: "تنظیم کا سب سے بڑا فیصلہ ساز ادارہ",
        desc: "یہ بزرگ اور تجربہ کار افراد پر مشتمل ہوتا ہے۔ نظارَت عہدیداران کی رہنمائی کرتی ہے، بڑے فیصلوں اور 10,000 روپے سے زائد کے اخراجات کی منظوری دیتی ہے اور اختلاف کی صورت میں حتمی فیصلہ کرتی ہے۔"
      }
    },
    coreCommitteeIntro: {
      en: "Core / Management Committee (5 Office-Bearers) — Coordinates weekly, holds mandatory monthly meetings, manages routine operations and events, and reports every decision to Nizarat.",
      ur: "کور کمیٹی / مینجمنٹ کمیٹی (5 عہدیدار) — ہر ہفتے رابطے میں رہتی ہے، ماہانہ میٹنگ منعقد کرتی ہے، روزمرہ کے کام و پروگرام چلاتی ہے اور ہر فیصلے کی رپورٹ نظارَت کو پیش کرتی ہے۔"
    },
    roles: [
      {
        num: 1,
        en: { title: "General Secretary", role: "Executive Coordination & Meetings", desc: "Convenes monthly meetings, documents majority decisions, oversees overall discipline, and submits committee reports to Nizarat." },
        ur: { title: "جنرل سیکرٹری", role: "انتظامی رابطہ اور میٹنگز", desc: "ماہانہ میٹنگز کا انعقاد، اکثریتی فیصلوں کی دستاویز بندی، نظم و ضبط کی نگرانی اور نظارَت کو رپورٹس کی فراہمی۔" }
      },
      {
        num: 2,
        en: { title: "Finance Secretary", role: "Fund Mobilization & Receipts", desc: "Organizes monthly Rs. 500/300 member collections, issues official receipts, and ensures all incoming funds are recorded." },
        ur: { title: "فنانس سیکرٹری", role: "فنڈ جمع کرنا اور رسیدات", desc: "ماہانہ 500/300 روپے فنڈ کی منظم وصولی، باقاعدہ رسیدوں کا اجرا اور تمام آمدن کا اندراج۔" }
      },
      {
        num: 3,
        en: { title: "Accounts Secretary", role: "Ledger Verification & Disbursement Control", desc: "No funds may be withdrawn without the Accounts Secretary. Maintains complete income/expense ledgers and prepares monthly group reports." },
        ur: { title: "اکاؤنٹس سیکرٹری", role: "مکمل حساب کتاب اور رقم کا اجراء", desc: "اکاؤنٹس سیکرٹری کے بغیر کوئی رقم نکالی نہیں جا سکتی۔ آمدن و خرچ کا مکمل حساب اور ماہانہ رپورٹ تیار کرنا۔" }
      },
      {
        num: 4,
        en: { title: "Media Secretary", role: "Awareness, Posters & Public Updates", desc: "Designs educational posters, shares monthly transparency updates, documents welfare milestones, and communicates community appeals." },
        ur: { title: "میڈیا سیکرٹری", role: "آگاہی، پوسٹرز اور میڈیا رپورٹس", desc: "فلاحی پوسٹرز کی تیاری، گروپ میں شفاف رپورٹس اور سرگرمیوں کی اشاعت اور عوامی آگاہی مہم۔" }
      },
      {
        num: 5,
        en: { title: "Liaison Secretary (Rabta Secretary)", role: "Member Outreach & Invitations", desc: "Follows up with members (including 3-month inactive/non-paying outreach per Articles 3 & 6) and delivers invitations for motivational programs." },
        ur: { title: "رابطہ سیکرٹری", role: "اراکین سے رابطہ اور دعوت", desc: "ہر مومن تک دعوت پہنچانا، نئے اراکین سے رابطہ اور 3 ماہ تک فنڈ نہ دینے یا غیر حاضر رہنے والے اراکین سے رابطہ کرنا۔" }
      }
    ],
    supervisoryMembersTitle: {
      en: "Jaffaria Welfare Supervisory Members (Nizarat)",
      ur: "جعفریہ ویلفیئر سپروائزری ممبران (نظارَت)"
    },
    supervisoryMembersCount: {
      en: "17 Members",
      ur: "17 اراکین"
    },
    supervisoryMembers: [
      { n: 1, en: "Syed Arif Hussain Zaidi", ur: "سید عارف حسین زیدی" },
      { n: 2, en: "Syed Akhlaq Zaidi", ur: "سید اخلاق زیدی" },
      { n: 3, en: "Syed Zahid Hussain Zaidi", ur: "سید زاہد حسین زیدی" },
      { n: 4, en: "Syed Ghazanfar Zaidi", ur: "سید غضنفر زیدی" },
      { n: 5, en: "Syed Shafqat Zaidi", ur: "سید شفقت زیدی" },
      { n: 6, en: "Syed Dilshad Zaidi", ur: "سید دلشاد زیدی" },
      { n: 7, en: "Syed Hassan Zaidi", ur: "سید حسن زیدی" },
      { n: 8, en: "Syed Imran Zaidi", ur: "سید عمران زیدی" },
      { n: 9, en: "Syed Waheed Kausar Zaidi", ur: "سید وحید کوثر زیدی" },
      { n: 10, en: "Syed Moazzam Abbas Zaidi", ur: "سید معظم عباس زیدی" },
      { n: 11, en: "Syed Athar Abbas", ur: "سید اطہر عباس" },
      { n: 12, en: "Syed Itrat Hussain Naqvi", ur: "سید عترت حسین نقوی" },
      { n: 13, en: "Syed Mubashir Zaidi", ur: "سید مبشر زیدی" },
      { n: 14, en: "Syed Munazzam Hussain Zaidi", ur: "سید منظم حسین زیدی" },
      { n: 15, en: "Syed Aqeel Zaidi", ur: "سید عقیل زیدی" },
      { n: 16, en: "Syed Fazal Abbas", ur: "سید فضل عباس" },
      { n: 17, en: "Syed Sabir Hussain", ur: "سید صابر حسین" }
    ],
    coreCommitteeMembersTitle: {
      en: "Core Committee Members",
      ur: "کور کمیٹی ممبران"
    },
    coreCommitteeMembersCount: {
      en: "10 Members",
      ur: "10 اراکین"
    },
    coreCommitteeMembers: [
      { n: 1, en: "Syed Samar Zaidi", ur: "سید ثمر زیدی" },
      { n: 2, en: "Syed Raza Ali Abidi", ur: "سید رضا علی عابدی" },
      { n: 3, en: "Syed Ahsan Ali", ur: "سید احسن علی" },
      { n: 4, en: "Syed Muntazir Mehdi", ur: "سید منتظر مہدی" },
      { n: 5, en: "Syed Khursheed Zaidi", ur: "سید خورشید زیدی" },
      { n: 6, en: "Syed Khurram Shahzad", ur: "سید خرم شہزاد" },
      { n: 7, en: "Syed Sajid Hussain", ur: "سید ساجد حسین" },
      { n: 8, en: "Syed Imran Safdar", ur: "سید عمران صفدر" },
      { n: 9, en: "Syed Adnan Ali", ur: "سید عدنان علی" },
      { n: 10, en: "Syed Aal-e-Raza Zaidi", ur: "سید آلِ رضا زیدی" }
    ]
  },

  currentWorkings: [
    {
      statusEn: "Project 01 • Active",
      statusUr: "منصوبہ 01 • جاری",
      progress: 85,
      en: { title: "1. Free Medical First Aid", desc: "Providing timely free medical first aid, basic medicines, and emergency health support for deserving families and patients in Jamke Chatha." },
      ur: { title: "1۔ فری میڈیکل فرسٹ ایڈ", desc: "جامکے چٹھہ کے مستحق اور بیمار افراد کو فوری اور مفت طبی امداد (فرسٹ ایڈ) اور بنیادی ادویات کی فراہمی۔" }
    },
    {
      statusEn: "Project 02 • Active",
      statusUr: "منصوبہ 02 • جاری",
      progress: 90,
      en: { title: "2. Ration Distribution to Orphan Families", desc: "Regular, dignified monthly food ration distribution ensuring orphan households and widows never face hunger." },
      ur: { title: "2۔ یتیم خاندانوں میں راشن کی تقسیم", desc: "یتیم بچوں والے خاندانوں اور بیواؤں کو باعزت طریقے سے ماہانہ راشن کی باقاعدہ فراہمی۔" }
    },
    {
      statusEn: "Project 03 • In Progress",
      statusUr: "منصوبہ 03 • جاری",
      progress: 70,
      en: { title: "3. School Project", desc: "Developing our community School System initiative (Light of Education) to provide quality schooling and learning opportunities for every child." },
      ur: { title: "3۔ سکول پروجیکٹ", desc: "تعلیم کی روشنی کے مشن کے تحت معیاری سکول سسٹم کا منصوبہ تاکہ ہر بچہ بہتر تعلیم حاصل کر سکے۔" }
    },
    {
      statusEn: "Project 04 • Active",
      statusUr: "منصوبہ 04 • جاری",
      progress: 80,
      en: { title: "4. Marriage Assistance for Orphan Girls", desc: "Supporting dignified weddings for orphan daughters, including active joint bed-set and household assistance drives (Rs. 80,000 community bed-set campaign)." },
      ur: { title: "4۔ یتیم بچیوں کی شادی میں معاونت", desc: "یتیم بچیوں کی باعزت رخصتی کے لیے ضروری گھریلو سامان، بیڈ سیٹ تعاون (80,000 روپے کا مشترکہ منصوبہ) اور مالی مدد۔" }
    },
    {
      statusEn: "Project 05 • Active",
      statusUr: "منصوبہ 05 • جاری",
      progress: 88,
      en: { title: "5. Educational Support for Orphan Children", desc: "Covering school fees, books, uniforms, and educational guidance so orphan children continue their studies uninterrupted." },
      ur: { title: "5۔ یتیم بچوں کی تعلیمی معاونت", desc: "یتیم بچوں کی فیسوں، کتابوں، یونیفارم اور تعلیمی ضروریات کی مستقل کفالت و رہنمائی۔" }
    }
  ],

  previousActivities: [
    {
      dateEn: "Activity 01",
      dateUr: "سرگرمی 01",
      en: { title: "1. Monthly Utility Bills Support for Masjid and Water Filtration Plant", desc: "Consistently supporting monthly electricity and utility bills for the Masjid and the community water filtration plant so worship and clean water remain uninterrupted." },
      ur: { title: "1۔ مسجد اور واٹر فلٹریشن پلانٹ کے ماہانہ بلوں کی ادائیگی", desc: "مسجد اور کمیونٹی واٹر فلٹریشن پلانٹ کے ماہانہ بجلی و دیگر بلوں کی بروقت اور مستقل ادائیگی میں تعاون۔" }
    },
    {
      dateEn: "Activity 02",
      dateUr: "سرگرمی 02",
      en: { title: "2. Water Filtration Plant Repair and Maintenance", desc: "Carried out repair, servicing, and ongoing maintenance of the community water filtration plant to guarantee safe, clean drinking water for residents." },
      ur: { title: "2۔ واٹر فلٹریشن پلانٹ کی مرمت و دیکھ بھال", desc: "علاقہ مکینوں کو پینے کے صاف پانی کی فراہمی یقینی بنانے کے لیے واٹر فلٹریشن پلانٹ کی مرمت اور دیکھ بھال۔" }
    },
    {
      dateEn: "Activity 03",
      dateUr: "سرگرمی 03",
      en: { title: "3. Financial Donations for Collective Marriage Ceremonies (Ijtimai Shadi)", desc: "Provided financial donations and collective support toward Ijtimai Shadi (collective marriage ceremonies) to ease the burden on deserving families." },
      ur: { title: "3۔ اجتماعی شادی (Ijtimai Shadi) کی تقریبات کے لیے مالی تعاون", desc: "مستحق خاندانوں کی بوجھ میں کمی اور باعزت رخصتی کے لیے اجتماعی شادی کی تقریبات میں مالی عطیات اور تعاون۔" }
    },
    {
      dateEn: "Milestone 04",
      dateUr: "سنگِ میل 04",
      en: { title: "4. Purchase of Community Crockery Set & Guiding Principles Charter", desc: "Alhamdulillah, procured community crockery assets and published the Quran & Ahlulbayt (A.S.) Guiding Principles poster across Jamke Chatha." },
      ur: { title: "4۔ کراکری کے سامان کی خریداری اور رہنما اصولوں کی اشاعت", desc: "الحمدللہ مومنین کے تعاون سے کراکری کا سامان خریدا گیا اور قرآن و اہلبیتؑ کے رہنما اصولوں کا پوسٹر شائع کیا گیا۔" }
    }
  ],

  futureMissions: [
    {
      priorityEn: "Phase 1 Priority",
      priorityUr: "پہلی ترجیح",
      en: { title: "Free Dispensary & First Aid Medical Center", desc: "Establishing a local clinic offering basic medicines, first aid, and checkups free of cost for deserving families in Jamke Chattha." },
      ur: { title: "فری ڈسپنسری اور فرسٹ ایڈ میڈیکل سنٹر", desc: "جامکے چٹھہ کے مستحق اور بیمار افراد کے لیے مفت ادویات، فرسٹ ایڈ اور بنیادی طبی سہولیات کا مرکز۔" }
    },
    {
      priorityEn: "Education Mission",
      priorityUr: "تعلیمی مشن",
      en: { title: "Jaffria School System — Light of Education", desc: "Building a structured educational platform and scholarship support so no child in our community is deprived of schooling." },
      ur: { title: "سکول سسٹم — تعلیم کی روشنی", desc: "معیاری تعلیمی ادارے اور تعلیمی وظائف کا نظام تاکہ کوئی بھی بچہ وسائل کی کمی کے باعث تعلیم سے محروم نہ رہے۔" }
    },
    {
      priorityEn: "Economic Empowerment",
      priorityUr: "معاشی خود انحصاری",
      en: { title: "Apna Karobar — Employment for Unemployed Youth", desc: "Interest-free micro-business guidance and livelihood setups so deserving families become self-reliant donors rather than recipients." },
      ur: { title: "اپنا کاروبار — بے روزگاروں کے لیے روزگار", desc: "بلا سود چھوٹے کاروبار اور ہنر مندی کی فراہمی تاکہ ضرورت مند افراد خود کفیل ہو کر باعزت روزگار کما سکیں۔" }
    },
    {
      priorityEn: "Civic Infrastructure",
      priorityUr: "سماجی سہولیات",
      en: { title: "Janazah Gah, Graveyard & Clean Water Expansion", desc: "Upgrading graveyard facilities, burial kits, and maintaining clean drinking water filtration plants across the neighborhood." },
      ur: { title: "جنازہ گاہ، قبرستان اور صاف پانی کے منصوبے", desc: "تدفین کے لوازمات کی مکمل دستیابی، قبرستان کی بہتری اور واٹر فلٹریشن پلانٹس کی مستقل دیکھ بھال۔" }
    },
    {
      priorityEn: "Spiritual Gatherings",
      priorityUr: "دینی و تربیتی پروگرام",
      en: { title: "Regular Dars-e-Quran & Motivational Programs", desc: "Hosting periodic motivational and spiritual sessions led by assigned teams with personal invitations from the Liaison Secretary." },
      ur: { title: "باقاعدہ درسِ قرآن و موٹیویشنل پروگرامز", desc: "مومنین کو جوڑنے اور فلاحی شعور بیدار کرنے کے لیے وقتاً فوقتاً تربیتی و موٹیویشنل پروگراموں کا انعقاد۔" }
    }
  ],

  constitution: [
    {
      num: 1,
      en: {
        title: "Name & Introduction",
        points: [
          "The name of the organization shall be Jaffria Welfare Organization Jamke Chattha.",
          "It is a strictly non-political, non-profit, community welfare organization."
        ]
      },
      ur: {
        title: "1۔ نام اور تعارف",
        points: [
          "تنظیم کا نام: جعفریہ ویلفیئر آرگنائزیشن جامکے چٹھہ ہوگا۔",
          "یہ ایک غیر سیاسی، غیر منافع بخش، فلاحی تنظیم ہے۔"
        ]
      }
    },
    {
      num: 2,
      en: {
        title: "Objectives (Maqsad)",
        points: [
          "Welfare and betterment of Momineen, and assistance to the needy.",
          "Guidance and support in education, healthcare, and employment.",
          "Fostering unity, love, and coordination among Momineen.",
          "Collecting funds systematically and spending them with complete transparency."
        ]
      },
      ur: {
        title: "2۔ مقصد",
        points: [
          "مومنین کی فلاح و بہبود، ضرورت مندوں کی مدد",
          "تعلیم، صحت اور روزگار میں رہنمائی",
          "مومنین میں اتحاد، محبت اور کوآرڈینیشن پیدا کرنا",
          "فنڈ کو منظم طریقے سے جمع کرنا اور شفاف طریقے سے خرچ کرنا"
        ]
      }
    },
    {
      num: 3,
      en: {
        title: "Membership (Rukniyat)",
        points: [
          "Every Momin who accepts and abides by the organization's Constitution may become a member.",
          "A new member shall be inducted upon the recommendation of 2 existing members.",
          "Each member shall contribute a monthly fund of Rs. 500.",
          "A member unable to contribute Rs. 500 may contribute according to their capacity, while the collective effort remains that every member contributes Rs. 500.",
          "The Liaison Secretary shall contact any member who does not contribute to the fund for 3 consecutive months."
        ]
      },
      ur: {
        title: "3۔ رکنیت",
        points: [
          "ہر مومن جو تنظیم کے دستور کو مانتا ہو، رکن بن سکتا ہے۔",
          "نیا رکن 2 پرانے اراکین کی سفارش پر شامل ہوگا۔",
          "ہر رکن کو ماہانہ 500 روپے فنڈ دینا ہوگا۔",
          "جو رکن 500 روپے نہ دے سکے، وہ اپنی استطاعت کے مطابق دے سکتا ہے، لیکن کوشش یہی ہوگی کہ ہر رکن 500 روپے لازمی دے۔",
          "3 ماہ تک مسلسل فنڈ نہ دینے والے رکن سے رابطہ سیکرٹری رابطہ کرے گا۔"
        ]
      }
    },
    {
      num: 4,
      en: {
        title: "Principles of Funds",
        points: [
          "Funds shall be spent exclusively on welfare activities.",
          "A complete written record of every income and expense shall be maintained.",
          "No amount shall be disbursed without a valid receipt.",
          "A monthly fund report shall be shared in the group every month.",
          "No funds shall be withdrawn without the authorization of the Accounts Secretary."
        ]
      },
      ur: {
        title: "4۔ فنڈ کے اصول",
        points: [
          "فنڈ صرف فلاحی کاموں پر خرچ ہوگا۔",
          "ہر آمدن اور خرچ کا مکمل حساب لکھا جائے گا۔",
          "بغیر رسید کے کوئی رقم نہیں دی جائے گی۔",
          "ہر ماہ فنڈ کی رپورٹ گروپ میں شیئر کی جائے گی۔",
          "اکاؤنٹس سیکرٹری کے بغیر کوئی رقم نکالی نہیں جائے گی۔"
        ]
      }
    },
    {
      num: 5,
      en: {
        title: "Meeting Principles",
        points: [
          "At least 1 meeting per month shall be mandatory.",
          "Essential decisions shall be made by majority vote.",
          "Every member shall have the full right to express their opinion in the meeting."
        ]
      },
      ur: {
        title: "5۔ میٹنگ کے اصول",
        points: [
          "ہر ماہ کم از کم 1 میٹنگ لازمی ہوگی۔",
          "ضروری فیصلے اکثریت کی رائے سے ہوں گے۔",
          "میٹنگ میں ہر رکن کو اپنی رائے دینے کا پورا حق ہوگا۔"
        ]
      }
    },
    {
      num: 6,
      en: {
        title: "Discipline (Nazm-o-Zabt)",
        points: [
          "Disrespect toward anyone, unproductive arguments, and political discussions shall not be permitted in the group.",
          "Organizational work shall never be used for personal benefit.",
          "Every member shall treat every other member with respect.",
          "A member who remains absent without valid reason for 3 months shall be contacted, and an appropriate decision shall be taken."
        ]
      },
      ur: {
        title: "6۔ نظم و ضبط",
        points: [
          "گروپ میں کسی کی بے عزتی، بحث اور سیاسی گفتگو کی اجازت نہیں ہوگی۔",
          "تنظیم کا کام ذاتی مفاد کے لیے استعمال نہیں ہوگا۔",
          "ہر رکن ایک دوسرے کا احترام کرے گا۔",
          "جو رکن 3 ماہ تک بغیر وجہ غیر حاضر رہے، اس سے رابطہ کر کے فیصلہ کیا جائے گا۔"
        ]
      }
    },
    {
      num: 7,
      en: {
        title: "Motivational Programs",
        points: [
          "Periodic motivational programs shall be organized to increase funds and unite Momineen.",
          "Responsibility for each program shall be assigned in advance.",
          "The Liaison Secretary shall be responsible for delivering the invitation to every Momin."
        ]
      },
      ur: {
        title: "7۔ موٹیویشنل پروگرام",
        points: [
          "فنڈ بڑھانے اور مومنین کو جوڑنے کے لیے وقتاً فوقتاً موٹیویشنل پروگرام ہوں گے۔",
          "ہر پروگرام کی ذمہ داری پہلے سے طے کی جائے گی۔",
          "رابطہ سیکرٹری ہر مومن تک دعوت پہنچانے کا ذمہ دار ہوگا۔"
        ]
      }
    },
    {
      num: 8,
      en: {
        title: "Final Decision",
        points: [
          "In case of any disagreement, the final decision shall be made by majority opinion in consultation with the Supervisory Board (Nizarat).",
          "No single individual shall be permitted to make unilateral decisions."
        ]
      },
      ur: {
        title: "8۔ آخری فیصلہ",
        points: [
          "کسی بھی اختلاف کی صورت میں آخری فیصلہ اکثریت کی رائے اور نظارَت کی مشاورت سے ہوگا۔",
          "کوئی بھی فرد اکیلا فیصلہ نہیں کر سکے گا۔"
        ]
      }
    },
    {
      num: 9,
      en: {
        title: "Amendments to the Constitution",
        points: [
          "Amendments to the Constitution may only be made through a majority vote of all members.",
          "Full consultation shall be conducted in the group prior to any amendment."
        ]
      },
      ur: {
        title: "9۔ دستور میں تبدیلی",
        points: [
          "دستور میں تبدیلی صرف تمام اراکین کی اکثریت کی رائے سے ہوگی۔",
          "تبدیلی سے پہلے گروپ میں مکمل مشاورت کی جائے گی۔"
        ]
      }
    },
    {
      num: 10,
      en: {
        title: "Organizational Structure",
        points: [
          "1. Supervisory Board (Nizarat): The highest decision-making body comprising respected elders and experienced individuals. Guides office-bearers, approves major decisions, resolves disputes, and authorizes major expenditures (e.g., over Rs. 10,000).",
          "2. Core / Management Committee: Manages day-to-day affairs with 5 office-bearers — General Secretary, Finance Secretary, Accounts Secretary, Media Secretary, and Liaison Secretary. Coordinates weekly, meets monthly, manages minor decisions & events, and reports every decision to Nizarat."
        ]
      },
      ur: {
        title: "10۔ تنظیمی ڈھانچہ",
        points: [
          "1۔ نظارَت (Supervisory Board): یہ تنظیم کا سب سے بڑا فیصلہ ساز ادارہ ہوگا، جس میں بزرگ اور تجربہ کار افراد ہوں گے۔ عہدیداران کی رہنمائی، بڑے فیصلوں اور 10,000 روپے سے زیادہ کے خرچ کی منظوری اور اختلاف میں حتمی فیصلہ نظارَت کرے گی۔",
          "2۔ کور کمیٹی / مینجمنٹ کمیٹی: روزمرہ کے کام چلانے والی 5 رکنی کمیٹی (1۔ جنرل سیکرٹری، 2۔ فنانس سیکرٹری، 3۔ اکاؤنٹس سیکرٹری، 4۔ میڈیا سیکرٹری، 5۔ رابطہ سیکرٹری)۔ ہر ہفتے رابطے میں رہے گی، ماہانہ میٹنگ کرے گی، چھوٹے فیصلے و پروگرام چلائے گی اور ہر فیصلے کی رپورٹ نظارَت کو دے گی۔"
        ]
      }
    }
  ],

  principles: {
    twentyFour: [
      { n: 1, ur: "اپنے والدین کا احترام کیا کرو", en: "Respect and honor your parents." },
      { n: 2, ur: "نماز قائم کرو", en: "Establish daily prayers (Salah)." },
      { n: 3, ur: "نگاہِ حرام سے بچو اور طہارت قائم کرو", en: "Guard your gaze from the unlawful and maintain purity." },
      { n: 4, ur: "تکبر، غرور اور حسد سے بچو", en: "Avoid arrogance, pride, and envy." },
      { n: 5, ur: "اللہ کی ذات کے ساتھ کسی کو شریک نہ کرو", en: "Do not associate any partners with Allah." },
      { n: 6, ur: "حق بات کہو چاہے اپنے خلاف ہی کیوں نہ ہو", en: "Speak the truth even if it goes against yourself." },
      { n: 7, ur: "غصے کو قابو میں رکھو", en: "Control your anger." },
      { n: 8, ur: "سود نہ کھاؤ", en: "Do not consume interest or usury (Riba)." },
      { n: 9, ur: "مہمانوں کی عزت کیا کرو", en: "Honor and welcome your guests." },
      { n: 10, ur: "وعدہ خلافی نہ کرو", en: "Never break your promises." },
      { n: 11, ur: "صدقہ و خیرات دیا کرو", en: "Give charity and alms regularly." },
      { n: 12, ur: "گالی گلوچ سے پرہیز کرو", en: "Refrain from foul and abusive language." },
      { n: 13, ur: "فضول خرچی نہ کیا کرو", en: "Avoid extravagance and wastefulness." },
      { n: 14, ur: "یتیموں کی کفالت کرو", en: "Support and care for orphans." },
      { n: 15, ur: "لوگوں کے درمیان عدل و انصاف سے کام لو", en: "Act with justice and fairness among people." },
      { n: 16, ur: "چھوٹے بڑوں کا ادب کیا کرو", en: "Respect elders and show kindness to the young." },
      { n: 17, ur: "نیکی پہلے خود کرو اور پھر دوسروں کو تلقین کرو", en: "Practice goodness yourself before advising others." },
      { n: 18, ur: "اللہ کی رحمت سے مایوس نہ ہو", en: "Never despair of Allah's mercy." },
      { n: 19, ur: "غیبت، چغلی اور جھوٹ سے بچو", en: "Avoid backbiting, slander, and falsehood." },
      { n: 20, ur: "شراب اور دوسری منشیات سے پرہیز کرو", en: "Abstain from alcohol and all intoxicants." },
      { n: 21, ur: "گناہ اور زیادتی میں کسی کی مدد نہ کرو", en: "Do not assist anyone in sin or oppression." },
      { n: 22, ur: "کسی کی ٹوہ میں نہ رہا کرو (تجسس نہ کرو)", en: "Do not spy or pry into others' private affairs." },
      { n: 23, ur: "نیکی اور اچھائی میں دوسروں کی مدد کرو", en: "Cooperate with others in righteousness and goodness." },
      { n: 24, ur: "بغیر اجازت دوسروں کے گھروں میں داخل نہ ہوں", en: "Do not enter others' homes without permission." }
    ],
    usulEDin: [
      { n: 1, ur: "توحید", en: "Tawhid (Oneness of Allah)" },
      { n: 2, ur: "عدل", en: "Adl (Divine Justice)" },
      { n: 3, ur: "نبوت", en: "Nubuwwah (Prophethood)" },
      { n: 4, ur: "امامت", en: "Imamah (Divine Leadership)" },
      { n: 5, ur: "قیامت", en: "Qiyamah (Day of Judgment)" }
    ],
    furuEDin: [
      { n: 1, ur: "نماز", en: "Salah (Prayer)" },
      { n: 2, ur: "روزہ", en: "Sawm (Fasting)" },
      { n: 3, ur: "حج", en: "Hajj (Pilgrimage)" },
      { n: 4, ur: "زکوٰۃ (صدقہ)", en: "Zakah (Almsgiving)" },
      { n: 5, ur: "خمس (پانچواں حصہ)", en: "Khums (One-Fifth)" },
      { n: 6, ur: "جہاد (جدوجہد)", en: "Jihad (Striving in Allah's Path)" },
      { n: 7, ur: "امر بالمعروف (صحیح کا حکم دینا)", en: "Amr bil Ma'ruf (Enjoining Good)" },
      { n: 8, ur: "نہی عن المنکر (غلط سے منع کرنا)", en: "Nahy 'anil Munkar (Forbidding Evil)" },
      { n: 9, ur: "تولیٰ (اہلبیتؑ سے محبت و حمایت)", en: "Tawalla (Love for Ahlulbayt A.S.)" },
      { n: 10, ur: "تبریٰ (اہلبیتؑ کے دشمنوں سے لاتعلقی)", en: "Tabarra (Dissociation from their Enemies)" }
    ],
    majorSins: [
      { n: 1, ur: "شرک (اللہ کے ساتھ شریک ٹھہرانا)", en: "Shirk (Associating partners with Allah)" },
      { n: 2, ur: "کفر (اللہ کو نہ ماننا)", en: "Kufr (Disbelief)" },
      { n: 3, ur: "قتل", en: "Unlawful Killing" },
      { n: 4, ur: "زنا اور ہم جنس پرستی", en: "Adultery & Immorality" },
      { n: 5, ur: "سود", en: "Usury / Interest (Riba)" },
      { n: 6, ur: "شراب کا استعمال", en: "Consuming Alcohol" },
      { n: 7, ur: "جوا", en: "Gambling" },
      { n: 8, ur: "خودکشی", en: "Suicide" },
      { n: 9, ur: "نماز کو ترک کرنا", en: "Abandoning Prayer (Salah)" },
      { n: 10, ur: "رمضان المبارک میں روزے چھوڑنا", en: "Neglecting Ramadan Fasts" },
      { n: 11, ur: "چوری", en: "Theft" },
      { n: 12, ur: "زکوٰۃ ادا نہ کرنا", en: "Withholding Zakah" },
      { n: 13, ur: "اپنے والدین کی بے عزتی کرنا", en: "Disrespecting Parents" },
      { n: 14, ur: "پاک دامن عورت پر الزام لگانا", en: "False Accusation against Chaste Women" },
      { n: 15, ur: "ناجائز طریقوں سے حاصل کردہ دولت کا استعمال", en: "Consuming Unlawfully Acquired Wealth" }
    ],
    khidmatEKhalq: {
      header: {
        urTitle: "خدمتِ خلق از نظرِ قرآن و حدیث",
        enTitle: "Khidmat-e-Khalq in the Light of Quran and Hadith",
        urSubtitle: "قرآن و حدیث کی روشنی میں خدمتِ انسانیت کا بیان",
        enSubtitle: "Serving Humanity in the Light of Quran and Hadith",
        articleTitleUr: "خدمتِ خلق",
        articleTitleEn: "Khidmat-e-Khalq (Serving Humanity)"
      },
      quranSection: {
        titleUr: "قرآنی اصول",
        titleEn: "Quranic Principles",
        noteUr: "تعارفی و فکری اصول (مضمون کی روشنی میں) — تصدیق شدہ قرآنی آیات شامل کیے جانے کی صورت میں عربی متن، اردو ترجمہ اور سورہ و آیت حوالہ یہاں دکھایا جائے گا۔",
        noteEn: "Explanatory principles from the article — verified Quranic Ayat (Arabic text, English/Urdu translation, and Surah/Ayat reference) will appear here when added.",
        topics: [
          {
            id: "cooperation",
            n: 1,
            urTitle: "تعاون",
            enTitle: "Cooperation",
            urText: "بہت سی مشکلات ایسی ہوتی ہیں جن کے سامنے ایک اکیلا شخص گھٹنے ٹیک دیتا ہے لیکن اگر اس کی کوشش کے ساتھ ایک یا چند دوسرے اشخاص کی کوششیں بھی شامل ہوں تو وہ ان مشکلات پر قابو پا سکتا ہے۔ اصولاً انسانی زندگی \"تعاون\" کی بنیاد کے بغیر کوئی مفہوم نہیں رکھتی اور حیوانی زندگی میں تبدیل ہو جاتی ہے۔",
            enText: "There are many hardships before which a single individual may falter, yet if the efforts of one or more other people join with theirs, those difficulties can be overcome. Fundamentally, human life loses its true meaning without the foundation of \"mutual cooperation\" and is reduced to a mere animal existence.",
            verses: []
          },
          {
            id: "helping-needy",
            n: 2,
            urTitle: "ضرورت مندوں کی مدد",
            enTitle: "Helping Those in Need",
            urText: "لہذا اسلام باتاکید حکم دیتا ہے کہ مسلمان اپنے دینی بھائیوں کی ضرورت کے سلسلے میں ان کی مدد کریں اور انھیں مشکلات کا مقابلہ کرنے کے لیے تنہا نہ چھوڑ دیں۔",
            enText: "Therefore, Islam emphatically commands that Muslims assist their brothers and sisters in faith in times of need and never leave them alone to face hardships.",
            verses: []
          },
          {
            id: "social-responsibility",
            n: 3,
            urTitle: "اجتماعی ذمہ داری",
            enTitle: "Social Responsibility",
            urText: "اس نے اس عظیم کام کی انجام دہی کے لیے ہر مسلمان کو ذمہ دار ٹھہرایا ہے اور اس سلسلے میں کسی غفلت اور کوتاہی کو جائز قرار نہیں دیا۔",
            enText: "Islam has held every Muslim accountable for fulfilling this noble duty and does not permit any negligence or shortcoming in carrying it out.",
            verses: []
          },
          {
            id: "serving-humanity",
            n: 4,
            urTitle: "خدمتِ انسانیت",
            enTitle: "Serving Humanity",
            urText: "ان واضح اور روشن بیانات سے جو دین کے بزرگ رہنماؤں سے نقل کیے گئے ہیں اور دوسری روایات سے جن کی تشریح کی یہاں گنجائش نہیں ہے، یہ بات بخوبی عیاں ہو جاتی ہے کہ اسلام نے مسلمانوں اور ہم جنسوں کی مدد اور ان کی ضروریات کی بجا آوری کی کوشش اور اجتماعی خدمات کے سلسلے میں قدم اٹھانے کو محبوب ترین اور اہم ترین عبادات کی صف میں قرار دیا ہے۔",
            enText: "From these clear and illuminating statements narrated from the great leaders of the faith, as well as other traditions that space does not allow us to elaborate here, it becomes abundantly clear that Islam has ranked helping fellow Muslims and humanity at large, striving to fulfill their needs, and stepping forward in collective social service among the most beloved and foremost acts of worship.",
            verses: []
          }
        ]
      },
      ahadeesSection: {
        titleUr: "احادیث و روایات",
        titleEn: "Ahadees & Riwayat",
        narrators: [
          { key: "all", ur: "تمام روایات", en: "All Narrations" },
          { key: "prophet", ur: "رسول اکرم ﷺ", en: "Holy Prophet (S.A.W.W.)" },
          { key: "sadiq", ur: "امام صادق علیہ السلام", en: "Imam Sadiq (A.S.)" },
          { key: "baqir", ur: "امام باقر علیہ السلام", en: "Imam Baqir (A.S.)" },
          { key: "hussain", ur: "امام حسین علیہ السلام", en: "Imam Hussain (A.S.)" },
          { key: "ali", ur: "امام علی علیہ السلام", en: "Imam Ali (A.S.)" },
          { key: "kadhim", ur: "امام کاظم علیہ السلام", en: "Imam Kadhim (A.S.)" },
          { key: "safwan", ur: "واقعہ صفوان جمال", en: "Safwan Jammal Incident" }
        ],
        items: [
          {
            n: 1,
            narratorKey: "prophet",
            narratorUr: "رسول اکرم ﷺ",
            narratorEn: "Holy Prophet (S.A.W.W.)",
            attributionUr: "رسول اکرم صلی اللہ علیہ وآلہ وسلم نے فرمایا ہے:",
            attributionEn: "The Holy Prophet (S.A.W.W.) said:",
            urText: "\"وہ جس شخص کو مسلمانوں کے کاموں کا خیال نہ ہو وہ مسلمان نہیں ہے اور وہ شخص بھی مسلمان نہیں جو ایک مسلمان کو مدد کے لیے پکارتے سنے اور اس کی مدد نہ کرے\"",
            enText: "\"Whoever does not care about the affairs of Muslims is not a Muslim, and neither is the one who hears a Muslim calling out for help and does not respond to assist them.\""
          },
          {
            n: 2,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Jafar Sadiq (A.S.) says:",
            urText: "\"اگر کسی ایک مومن بھائی اس کے پاس آئے اور اپنی کوئی ضرورت پوری کرنے کے لیے اس سے مدد طلب کرے اور وہ قدرت رکھتے ہوئے اس کی مدد نہ کرے تو خدا اسے اس بات میں مبتلا کر دیتا ہے کہ وہ ہمارے کسی دشمن کی مدد کرے اور اس بنا پر اس عذاب کا مالک بنے\"",
            enText: "\"If a believing brother comes to someone seeking help to fulfill a need, and despite having the ability to assist, that person refuses to help him, Allah will afflict him by causing him to end up aiding one of our enemies—thereby making him deserving of divine punishment.\""
          },
          {
            n: 3,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Jafar Sadiq (A.S.) says:",
            urText: "\"وہ جس شخص سے اس کا کوئی مومن بھائی کوئی حاجت طلب کرے اور وہ قدرت رکھتے ہوئے بھی اسے پورا نہ کرے تو قیامت کے دن خدا اسے اس حالت میں اٹھائے گا کہ اس کے ہاتھ کن سے بندھے ہوں گے اور جب تک تمام لوگوں کا حساب ختم نہیں ہو جائے گا اسے اسی حالت میں رکھے گا\"",
            enText: "\"Whoever has a believing brother ask him for a need and refuses to fulfill it despite having the means, Allah will raise him on the Day of Judgment with his hands bound and shackled, and will keep him in that state until the reckoning of all people is completed.\""
          },
          {
            n: 4,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Jafar Sadiq (A.S.) says:",
            urText: "\"دوسری طرف خدا تعالیٰ نے اس عمل کے لیے جو ثواب قرار دیا ہے وہ اتنا عظیم ہے کہ دوسرے اعمال سے حاصل کردہ ثواب میں اس کی مثال کہیں ملتی ہے۔\"",
            enText: "\"On the other hand, the reward that Almighty Allah has ordained for this act is so immense that its equal is scarcely found among the rewards earned through other deeds.\""
          },
          {
            n: 5,
            narratorKey: "prophet",
            narratorUr: "رسول اکرم ﷺ",
            narratorEn: "Holy Prophet (S.A.W.W.)",
            attributionUr: "رسول اکرم صلی اللہ علیہ وآلہ وسلم کا ارشاد ہے:",
            attributionEn: "The Holy Prophet (S.A.W.W.) stated:",
            urText: "\"خدا تعالیٰ کے نزدیک بہشت میں ایسے بندے بھی ہیں جو راہ کو کرتے ہیں اور اونچا مقام رکھتے ہیں، اور وہ لوگ وہ ہیں جو اپنے بھائیوں کی ضرورت پوری کرتے رہے ہوں\"",
            enText: "\"Near Almighty Allah in Paradise, there are servants who enjoy a lofty rank and high station; they are the ones who devoted themselves to fulfilling the needs of their brothers.\""
          },
          {
            n: 6,
            narratorKey: "prophet",
            narratorUr: "رسول اکرم ﷺ",
            narratorEn: "Holy Prophet (S.A.W.W.)",
            attributionUr: "رسول اکرم صلی اللہ علیہ وآلہ وسلم کا ارشاد ہے:",
            attributionEn: "The Holy Prophet (S.A.W.W.) stated:",
            urText: "\"جو شخص اپنے مسلمان بھائی کی حاجت پوری کرتا ہے وہ اس شخص کی مانند ہے جس نے تمام عمر خدا کی عبادت کی ہو\"",
            enText: "\"Whoever fulfills the need of his Muslim brother is like one who has worshipped Allah for his entire lifetime.\""
          },
          {
            n: 7,
            narratorKey: "prophet",
            narratorUr: "رسول اکرم ﷺ",
            narratorEn: "Holy Prophet (S.A.W.W.)",
            attributionUr: "رسول اکرم صلی اللہ علیہ وآلہ وسلم کا ارشاد ہے:",
            attributionEn: "The Holy Prophet (S.A.W.W.) stated:",
            urText: "\"جو شخص کسی مسلمان کی مدد کرے اور پانی پلاتا ہے یا کسی کا گھر کا رخ اس کی جانب سے پھیرے، جو شخص سیلاب یا آگ میں پھنسے ہوئے لوگوں کی مدد کو جائے اور انھیں نجات دلائے، خدا تعالیٰ اس پر بہشت واجب کر دیتا ہے\"",
            enText: "\"Whoever assists a Muslim, gives them water to drink, wards off harm from their household, or rushes to aid and rescue people trapped in a flood or fire—Almighty Allah makes Paradise obligatory for them.\""
          },
          {
            n: 8,
            narratorKey: "baqir",
            narratorUr: "امام باقر علیہ السلام",
            narratorEn: "Imam Muhammad Baqir (A.S.)",
            attributionUr: "امام باقر علیہ السلام بھی فرماتے ہیں:",
            attributionEn: "Imam Muhammad Baqir (A.S.) also says:",
            urText: "\"جب کوئی شخص مجھ سے حاجت طلب کرے تو میں اسے انجام دینے میں جلدی کرتا کہ کہیں ایسا نہ ہو کہ وہ اس سے بے نیاز ہو جائے اور اسی باعث میرے نصیب میں نہ ہو\"",
            enText: "\"Whenever someone asks me for a need, I hasten to fulfill it lest they no longer require it and I thereby miss the blessing of serving them.\""
          },
          {
            n: 9,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "اسی طرح امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Likewise, Imam Jafar Sadiq (A.S.) says:",
            urText: "\"جو شخص دوسرے مسلمان کی ضرورت پوری کرنے کی خاطر اس کا ہاتھ پکڑے اور اس شخص کی مانند ہے جس نے خدا کی راہ میں جہاد کیا ہو\"",
            enText: "\"Whoever takes the hand of another Muslim to help fulfill his need is like one who has striven in the path of Allah (Jihad).\""
          },
          {
            n: 10,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "اسی طرح امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Likewise, Imam Jafar Sadiq (A.S.) says:",
            urText: "\"وہ بھی ایسا ہی ہے کہ جو اگر ایک مسلمان دوسرے مسلمان کی حاجت پوری کرے گا تو خدا تعالیٰ اسے آواز دے کر کہے گا کہ اس کا ثواب میرے پاس ہے اور میں تیرے لیے بہشت سے کم پر راضی نہیں ہوں\"",
            enText: "\"It is likewise so that when a Muslim fulfills the need of another Muslim, Almighty Allah calls out to him saying: 'Your reward rests with Me, and I will not be pleased to grant you anything less than Paradise.'\""
          },
          {
            n: 11,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "اسی طرح امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Likewise, Imam Jafar Sadiq (A.S.) says:",
            urText: "جو شخص اپنے دینی بھائی کی ضروریات میں سے کوئی ضرورت پوری کرے تو قیامت کے دن خداوندِ عالم اس کی ایک لاکھ خواہشات کو عملی شکل دے گا، جن میں سے پہلی خود اس کے لیے بہشت ہے۔ اور باقی میں سے اس کی قوم اور رشتہ داروں اور دینی بھائیوں کے لیے بہشت ہے، بشرطیکہ وہ جنت پرست نہ ہوں۔",
            enText: "Whoever fulfills one of the needs of his brother in faith, on the Day of Judgment the Lord of the Worlds will grant one hundred thousand of his wishes—the very first of which is Paradise for himself, and from the rest, Paradise for his people, relatives, and brothers in faith, provided they are not idolaters.",
          },
          {
            n: 12,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "اسی طرح امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "Likewise, Imam Jafar Sadiq (A.S.) says:",
            urText: "جو مومن اپنے بھائی کی مشکل آسان کر دے، خدا تعالیٰ اس کی حاجت اس پر آسان کر دے گا اور جب وہ اس کی ایک لغزش اور عیب مخفی رکھے تو خداوندِ عالم اس کے ستر عیبوں پر پردہ ڈالے گا۔ خدا کی قسم جب تک انسان اپنے مسلمان بھائی کا یار و مددگار خدا تعالیٰ اس کا یار و مددگار ہو گا۔",
            enText: "Whoever among the believers eases the hardship of his brother, Almighty Allah will ease his own need for him; and when he conceals one slip or fault of his brother, the Lord of the Worlds will veil seventy of his faults. By Allah, as long as a person remains a helper and supporter of his Muslim brother, Almighty Allah remains his helper and supporter."
          },
          {
            n: 13,
            narratorKey: "sadiq",
            extraTags: ["safwan"],
            isIncident: true,
            incidentLabelUr: "واقعہ: صفوان جمال و امام جعفر صادق علیہ السلام",
            incidentLabelEn: "Incident: Safwan Jammal & Imam Jafar Sadiq (A.S.)",
            narratorUr: "امام صادق علیہ السلام (بواسطہ صفوان جمال)",
            narratorEn: "Imam Jafar Sadiq (A.S.) & Safwan Jammal",
            attributionUr: "صفوان جمال جو امام صادق علیہ السلام اور امام کاظم علیہ السلام کے رفقاء میں سے تھے، یوں کہتا ہے:",
            attributionEn: "Safwan Jammal, one of the companions of Imam Sadiq (A.S.) and Imam Kadhim (A.S.), narrates:",
            urText: "\"میں امام صادق علیہ السلام کی خدمت میں حاضر تھا۔ اہلِ مکہ میں سے میمون نامی ایک شخص وارد ہوا اور تنگدستی اور وطن واپسی کے لیے سفر خرچ نہ ہونے کی شکایت کی، تو امام علیہ السلام نے مجھے حکم دیا کہ اٹھ کھڑا ہوں اور اس کی مدد کروں۔ میں اٹھ کھڑا ہوا اور پروردگار کی مدد سے اس کی ضرورت پوری کی اور پھر دوبارہ مجلس میں لوٹ آیا۔ امام علیہ السلام نے مجھ سے صورتحال کے بارے میں دریافت کیا۔ میں نے عرض کیا کہ خدا تعالیٰ نے اس کی ضرورت پوری کر دی ہے۔ آپ نے فرمایا: یاد رکھ، میرے نزدیک ایک مسلمان بھائی کی مدد کرنا خانہ کعبہ کے اطراف میں سات مرتبہ طواف کرنے سے بہتر ہے۔\"",
            enText: "\"I was present in the company of Imam Jafar Sadiq (A.S.) when a man from Makkah named Maymun arrived and complained of hardship and lacking travel expenses to return home. The Imam (A.S.) instructed me to rise and help him. I stood up, fulfilled his need with the help of the Lord, and then returned to the gathering. The Imam (A.S.) asked me how the matter went. I replied that Almighty Allah had fulfilled his need. The Imam (A.S.) said: 'Remember, in my sight, helping a Muslim brother is better than performing Tawaf (circumambulation) around the Holy Kaaba seven times.'\""
          },
          {
            n: 14,
            narratorKey: "sadiq",
            narratorUr: "امام صادق علیہ السلام",
            narratorEn: "Imam Jafar Sadiq (A.S.)",
            attributionUr: "اور آخر میں امام صادق علیہ السلام فرماتے ہیں:",
            attributionEn: "And finally, Imam Jafar Sadiq (A.S.) says:",
            urText: "\"خداوندِ عزوجل نے یوں فرمایا ہے: لوگ میرے روزی خوار اور (بندے) ہیں، لہٰذا میرے نزدیک وہی زیادہ محبوب ہے جو ان سے زیادہ محبت رکھے اور ان کی ضروریات پوری کرنے میں زیادہ کوشش کرے۔\"",
            enText: "\"Allah, the Almighty and Exalted, has declared: 'Creation is My dependent family (servants); therefore, the most beloved to Me among them is the one who loves them most and strives hardest to fulfill their needs.'\""
          },
          {
            n: 15,
            narratorKey: "kadhim",
            narratorUr: "امام کاظم علیہ السلام",
            narratorEn: "Imam Musa Kadhim (A.S.)",
            leadInUr: "بلا شبہ مسلمانوں کو خوش اور مسرور کرنا اس بات کا موجب بنتا ہے کہ قیامت کے دن انسان خود مسرور ہو۔",
            leadInEn: "Undoubtedly, bringing joy and happiness to Muslims becomes the means for a person to be filled with joy on the Day of Judgment.",
            attributionUr: "امام کاظم علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Musa Kadhim (A.S.) says:",
            urText: "\"خدا کے بندوں کا ایک گروہ ایسا ہے جو لوگوں کی حاجات پوری کرنے کی کوشش کرتا ہے۔ قیامت کے دن ان لوگوں کے دل مطمئن ہوں گے اور جو شخص کسی مومن کو خوش کرتا ہے، خداوندِ عالم قیامت کے دن اس کے دل کو مسرور کرے گا۔\"",
            enText: "\"There is a group among Allah's servants who strive to fulfill the needs of people; on the Day of Judgment, their hearts will be at peace. Whoever brings joy to a believer, the Lord of the Worlds will gladden their heart on the Day of Judgment.\""
          },
          {
            n: 16,
            narratorKey: "baqir",
            narratorUr: "امام باقر علیہ السلام",
            narratorEn: "Imam Muhammad Baqir (A.S.)",
            leadInUr: "مختصر یہ کہ یہ عمل یعنی اپنے ہم جنسوں اور مسلمانوں کی مدد کرنا اتنی اہمیت رکھتا ہے کہ خداوند تعالیٰ اس کی نیت اور ارادہ کرنے کا بھی ثواب دیتا ہے۔",
            leadInEn: "In short, helping one's fellow human beings and Muslims holds such immense value that Almighty Allah rewards even the sincere intention and desire to do so.",
            attributionUr: "امام باقر علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Muhammad Baqir (A.S.) says:",
            urText: "\"بعض اوقات یہ ہوتا ہے کہ کوئی شخص کسی مومن سے حاجت طلب کرتا ہے اور گو وہ اسے پورا کرنے پر مائل ہوتا ہے لیکن اس پر قدرت نہیں رکھتا۔ خداوندِ عالم اس کے اسی ارادے اور باطنی میلان کی بنا پر اسے بہشت عطا فرماتا ہے۔\"",
            enText: "\"Sometimes a person asks a believer for help, and although the believer earnestly desires to fulfill that need, he lacks the means to do so. Because of that very intention and sincere inner inclination, the Lord of the Worlds grants him Paradise.\""
          },
          {
            n: 17,
            narratorKey: "hussain",
            narratorUr: "امام حسین علیہ السلام",
            narratorEn: "Imam Hussain (A.S.)",
            attributionUr: "نتیجہ اس بحث کا وہی ہے جیسا کہ امام حسین علیہ السلام نے فرمایا ہے:",
            attributionEn: "The essence of this entire discussion is summed up in the words of Imam Hussain (A.S.):",
            urText: "\"لوگوں کا تم سے حاجات طلب کرنا پروردگار کی نعمتوں میں سے ہے، لہٰذا تم ان کی وجہ سے ملول اور پریشان مت ہو۔\"",
            enText: "\"People turning to you with their needs is among the blessings of the Lord upon you; therefore, do not grow weary or distressed because of them.\""
          },
          {
            n: 18,
            narratorKey: "ali",
            narratorUr: "امام علی علیہ السلام",
            narratorEn: "Imam Ali (A.S.)",
            attributionUr: "امام علی علیہ السلام فرماتے ہیں:",
            attributionEn: "Imam Ali (A.S.) says:",
            urText: "\"اس شخص پر حیرت ہوتی ہے جس سے اس کا مسلمان بھائی کوئی حاجت طلب کرتا ہے اور وہ اسے پوری کرنے سے پہلو تہی کرتا ہے اور اپنے آپ کو اچھا کام کرنے کے قابل نہیں سمجھتا۔ کیا یہ کام ثواب نہیں رکھتا کہ وہ اس کا امیدوار ہو؟ اور کیا اس وسیلے سے پروردگارِ عالم کے عذاب کو اپنے اوپر سے کم نہیں کر سکتا؟ سچ پوچھیے کیا پسندیدہ اخلاق اور صفات میں سے بھی زہد پرہیزگاری برتنا چاہیے؟\"",
            enText: "\"How astonishing is the person whose Muslim brother asks him for a need, yet he turns away from fulfilling it and does not deem himself worthy of doing a good deed! Does this act not carry a reward worth hoping for? Can he not, through this means, lighten the punishment of the Lord of the Worlds upon himself? Tell the truth—should one ever practice abstinence even from noble character and virtuous deeds?\""
          }
        ],
        conclusion: {
          urTitle: "خلاصہ مضمون",
          enTitle: "Conclusion",
          urText: "ان واضح اور روشن بیانات سے جو دین کے بزرگ رہنماؤں سے نقل کیے گئے ہیں اور دوسری روایات سے جن کی تشریح کی یہاں گنجائش نہیں ہے، یہ بات بخوبی عیاں ہو جاتی ہے کہ اسلام نے مسلمانوں اور ہم جنسوں کی مدد اور ان کی ضروریات کی بجا آوری کی کوشش اور اجتماعی خدمات کے سلسلے میں قدم اٹھانے کو محبوب ترین اور اہم ترین عبادات کی صف میں قرار دیا ہے۔ اس نے اس عظیم کام کی انجام دہی کے لیے ہر مسلمان کو ذمہ دار ٹھہرایا ہے اور اس سلسلے میں کسی غفلت اور کوتاہی کو جائز قرار نہیں دیا۔",
          enText: "From these clear and illuminating teachings narrated from the great leaders of the faith, as well as numerous other traditions that space does not permit us to elaborate here, it becomes abundantly clear that Islam has placed helping fellow Muslims and all human beings, striving to fulfill their needs, and stepping forward in collective social service among the most beloved and foremost acts of worship. It has held every Muslim responsible for carrying out this noble duty and has not permitted any negligence or shortcoming in this regard."
        }
      }
    }
  },

  eventsPosters: [
    {
      src: "assets/images/poster-aims-emerald.jpeg",
      enTitle: "9 Aims & Objectives Poster",
      urTitle: "9 اغراض و مقاصد پوسٹر",
      enDesc: "Service to Humanity is Worship — showcasing education, medical, employment, assets, graveyard, water plant & mosque support.",
      urDesc: "خدمتِ خلق عبادت ہے — تعلیم، صحت، روزگار، اثاثہ جات، جنازہ گاہ، واٹر پلانٹ اور مسجد کے بلوں کے مقاصد۔"
    },
    {
      src: "assets/images/poster-islamic-principles.jpeg",
      enTitle: "Quran & Ahlulbayt (A.S.) Guiding Principles",
      urTitle: "قرآن و اہلبیتؑ کے رہنما اصول",
      enDesc: "24 Guiding Principles, Usul-e-Din, Furu-e-Din, and Major Sins awareness published by Jaffria Welfare Society Jamke Chattha.",
      urDesc: "جعفریہ ویلفیئر سوسائٹی جامکے چٹھہ کی جانب سے 24 رہنما اصول، اصولِ دین و فروعِ دین کا چارٹر۔"
    },
    {
      src: "assets/images/logo.jpeg",
      enTitle: "Official Organization Emblem",
      urTitle: "تنظیم کا باضابطہ لوگو",
      enDesc: "Jaffria Welfare Fund — Jamke Chattha Welfare Organization: Together for a Better Tomorrow.",
      urDesc: "جعفریہ ویلفیئر فنڈ — جامکے چٹھہ ویلفیئر آرگنائزیشن: بہتر کل کے لیے ایک ساتھ۔"
    }
  ],

  announcements: [
    {
      src: "assets/images/event-bedset-assistance.jpeg",
      badgeEn: "Urgent Appeal",
      badgeUr: "اہم اطلاع",
      enTitle: "Bed Set Assistance Appeal (Rs. 80,000 Drive)",
      urTitle: "اہم اطلاع: بیڈ سیٹ تعاون مہم",
      enDesc: "Joint community welfare effort: Rs. 45,000 donor pledge, Rs. 25,000 approved by Jaffria Welfare, Rs. 10,000 remaining appeal.",
      urDesc: "مشترکہ فلاحی تعاون: 80,000 روپے بیڈ سیٹ مہم (45,000 مخیر حضرات، 25,000 جعفریہ ویلفیئر کی منظور شدہ امداد، 10,000 کمی)۔"
    },
    {
      src: "assets/images/banner-crockery-fund.jpeg",
      badgeEn: "Community Update",
      badgeUr: "تنظیمی اعلان",
      enTitle: "Crockery Milestone & Monthly Rs. 300 / 500 Appeal",
      urTitle: "کراکري کی خریداری اور ماہانہ اپیل",
      enDesc: "Alhamdulillah, community crockery has been purchased! Join our monthly Rs. 300 or Rs. 500 contribution drive.",
      urDesc: "الحمدللہ مومنین کے تعاون سے کراکری کا سامان خریدا جا چکا ہے — ماہانہ 300 یا 500 روپے سے اپنا حصہ ڈالیں۔"
    },
    // {
    //   src: "assets/images/announcement-first-aid.jpeg",
    //   badgeEn: "Inaugural Announcement",
    //   badgeUr: "افتتاحی اعلان",
    //   enTitle: "Jafria Welfare First Aid Medical Center",
    //   urTitle: "جعفریہ ویلفیئر فرسٹ ایڈ میڈیکل سینٹر",
    //   enDesc: "Opening Sunday, 5 December at 2:00 PM (Location: Syed Samar Zaidi). Daily timings: 6:00 PM to 9:00 PM. Contact: Syed Samar Abbas Zaidi (0319-2626926).",
    //   urDesc: "مومنین کی آسانی کے لیے میڈیکل فرسٹ ایڈ سینٹر کا افتتاح اتوار 5 دسمبر دوپہر 2 بجے (مقام: سید ثمر زیدی)۔ اوقات: شام 6 سے رات 9 بجے۔ رابطہ: سید ثمر عباس زیدی (0319-2626926)۔"
    // }
  ],

  ceoGallery: []
};


