const translations = {
  en: {
    brand: "Dawak 3ndk",
    nav: {
      prescriptions: "Prescriptions",
      inventory: "Inventory",
      bundles: "Bundles",
      analytics: "Analytics",
      reports: "Reports",
    },
    search: "Search data...",
    themeToggle: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    langToggle: "العربية",
    hero: {
      title: "Select Your Digital Foundation",
      subtitle:
        "Scale your pharmacy operations with precise inventory tracking, clinical intelligence, and seamless patient management on the Dawak 3ndk ecosystem.",
    },
    plans: {
      basic: {
        name: "Basic",
        tagline: "Essential management for local pharmacies.",
        price: "E£1,499",
        period: "/mo",
        features: ["Up to 500 Inventory SKUs", "Digital Prescriptions", "Basic Sales Analytics"],
        disabledFeature: "Advanced AI Insights",
        cta: "Start Core Trial",
      },
      professional: {
        badge: "Most Popular",
        name: "Professional",
        tagline: "High-volume clinical workflow optimization.",
        price: "E£3,999",
        period: "/mo",
        features: [
          "Unlimited Inventory SKUs",
          "Multi-branch Sync",
          "Automated Drug Alerts",
          "Priority Compliance Reports",
        ],
        cta: "Upgrade to Pro",
      },
      enterprise: {
        name: "Enterprise",
        tagline: "Custom solutions for pharmacy chains.",
        price: "Custom",
        features: [
          "Dedicated Account Manager",
          "Full API Integration",
          "White-label Patient Portal",
          "On-premise Backup Options",
        ],
        cta: "Contact Sales",
      },
    },
    trust: {
      title: "Clinical-Grade Reliability",
      items: [
        { title: "HIPAA Compliant", text: "Full data encryption for patient safety and regulatory standards." },
        { title: "99.9% Uptime", text: "Reliable cloud infrastructure to keep your pharmacy running 24/7." },
        { title: "Real-time Insights", text: "Monitor prescription turnover and stock levels instantly." },
        { title: "Clinical Support", text: "24/7 technical assistance from pharmacy software experts." },
      ],
    },
    promo: {
      eyebrow: "Limited Opportunity",
      title: "Transition to Dawak 3ndk Enterprise with Zero Migration Cost.",
      text:
        "Move your existing database to our secure cloud. Our team handles the technical heavy lifting while you focus on patient care.",
      cta: "Get Free Migration Consultation",
    },
    footer: {
      copyright: "© 2024 Dawak 3ndk Technical Solutions. Authorized Personnel Only.",
      links: ["Privacy Policy", "Terms of Clinical Use", "Drug Safety Data", "Support Portal", "Compliance"],
    },

    bundlesPage: {
      hero: {
        title: "Build a Custom Medicine Bundle",
        subtitle:
          "Pick exactly the medications a patient needs, bundle them into one subscription, and have them delivered automatically every month.",
      },
      builder: {
        title: "Choose the Medicines",
        subtitle: "Add as many medications as the patient needs — you can edit the bundle anytime.",
        searchPlaceholder: "Search medicines...",
        selectedCount: (n) => `${n} selected`,
        emptyState: "No medicines selected yet. Pick from the list to start building the bundle.",
      },
      summary: {
        badge: "Custom Bundle",
        name: "Monthly Medicine Bundle",
        tagline: "One subscription, every medicine the patient needs, delivered monthly.",
        basePriceLabel: "Base subscription",
        medicinesLabel: "Selected medicines",
        totalLabel: "Estimated monthly total",
        cta: "Subscribe to This Bundle",
        features: [
          "Delivered monthly to the patient's door",
          "Add, remove, or swap medicines anytime",
          "Automatic refill & dosage reminders",
          "Reviewed by a licensed pharmacist",
        ],
      },
      steps: {
        title: "How Bundling Works",
        items: [
          { title: "Select Medicines", text: "Pick every medication the patient regularly needs from our catalog." },
          { title: "Set the Schedule", text: "Choose the monthly delivery date that fits the patient's routine." },
          { title: "We Handle the Rest", text: "We verify, pack, and ship the bundle automatically every month." },
        ],
      },
      trust: {
        title: "Why Pharmacies Bundle With Us",
        items: [
          { title: "Free Monthly Delivery", text: "Every bundle ships to the patient at no extra delivery cost." },
          { title: "Pharmacist Verified", text: "Each bundle is checked for interactions before it ships." },
          { title: "Cancel Anytime", text: "Patients can pause, edit, or cancel their bundle whenever needed." },
          { title: "Refill Reminders", text: "Automatic reminders keep patients on track with their doses." },
        ],
      },
      promo: {
        eyebrow: "Need Guidance?",
        title: "Not Sure Which Medicines to Bundle?",
        text:
          "Our clinical team can help you build the right monthly bundle for each patient's treatment plan.",
        cta: "Talk to Our Pharmacist",
      },
    },
  },

  ar: {
    brand: "دواك عندك",
    nav: {
      prescriptions: "الوصفات الطبية",
      inventory: "المخزون",
      bundles: "الباقات",
      analytics: "التحليلات",
      reports: "التقارير",
    },
    search: "...ابحث في البيانات",
    themeToggle: {
      toLight: "التبديل إلى الوضع الفاتح",
      toDark: "التبديل إلى الوضع الداكن",
    },
    langToggle: "English",
    hero: {
      title: "اختر أساسك الرقمي",
      subtitle:
        "طوّر عمليات صيدليتك بتتبع دقيق للمخزون، وذكاء سريري، وإدارة سلسة لبيانات المرضى ضمن منظومة دواك عندك.",
    },
    plans: {
      basic: {
        name: "الأساسية",
        tagline: "إدارة أساسية للصيدليات المحلية.",
        price: "1,499 ج.م",
        period: "/شهريًا",
        features: ["حتى 500 صنف مخزون", "وصفات طبية رقمية", "تحليلات مبيعات أساسية"],
        disabledFeature: "رؤى ذكاء اصطناعي متقدمة",
        cta: "ابدأ التجربة الأساسية",
      },
      professional: {
        badge: "الأكثر شيوعًا",
        name: "الاحترافية",
        tagline: "تحسين سير العمل السريري للحجم الكبير.",
        price: "3,999 ج.م",
        period: "/شهريًا",
        features: [
          "أصناف مخزون غير محدودة",
          "مزامنة متعددة الفروع",
          "تنبيهات دوائية آلية",
          "تقارير امتثال ذات أولوية",
        ],
        cta: "الترقية إلى الاحترافية",
      },
      enterprise: {
        name: "المؤسسات",
        tagline: "حلول مخصصة لسلاسل الصيدليات.",
        price: "مخصص",
        features: [
          "مدير حساب مخصص",
          "تكامل كامل مع واجهات البرمجة",
          "بوابة مرضى بعلامة تجارية خاصة",
          "خيارات نسخ احتياطي محلي",
        ],
        cta: "تواصل مع المبيعات",
      },
    },
    trust: {
      title: "موثوقية بمستوى سريري",
      items: [
        { title: "متوافق مع HIPAA", text: "تشفير كامل للبيانات لضمان سلامة المرضى والامتثال التنظيمي." },
        { title: "توفر بنسبة 99.9%", text: "بنية سحابية موثوقة تُبقي صيدليتك تعمل على مدار الساعة." },
        { title: "رؤى فورية", text: "راقب معدل دوران الوصفات ومستويات المخزون لحظيًا." },
        { title: "دعم سريري", text: "مساعدة فنية على مدار الساعة من خبراء برمجيات الصيدليات." },
      ],
    },
    promo: {
      eyebrow: "فرصة محدودة",
      title: "انتقل إلى دواك عندك للمؤسسات بتكلفة ترحيل صفرية.",
      text:
        "انقل قاعدة بياناتك الحالية إلى سحابتنا الآمنة. يتولى فريقنا الأعمال الفنية الشاقة بينما تركز أنت على رعاية المرضى.",
      cta: "احصل على استشارة ترحيل مجانية",
    },
    footer: {
      copyright: "© 2024 دواك عندك للحلول التقنية. للموظفين المصرح لهم فقط.",
      links: ["سياسة الخصوصية", "شروط الاستخدام السريري", "بيانات سلامة الأدوية", "بوابة الدعم", "الامتثال"],
    },

    bundlesPage: {
      hero: {
        title: "أنشئ باقة أدوية مخصصة",
        subtitle:
          "اختر بالضبط الأدوية التي يحتاجها المريض، اجمعها في اشتراك واحد، واحصل على توصيلها تلقائيًا كل شهر.",
      },
      builder: {
        title: "اختر الأدوية",
        subtitle: "أضف كل الأدوية التي يحتاجها المريض — يمكنك تعديل الباقة في أي وقت.",
        searchPlaceholder: "...ابحث عن دواء",
        selectedCount: (n) => `تم اختيار ${n}`,
        emptyState: "لم يتم اختيار أي دواء بعد. اختر من القائمة لبدء إنشاء الباقة.",
      },
      summary: {
        badge: "باقة مخصصة",
        name: "باقة الأدوية الشهرية",
        tagline: "اشتراك واحد يضم كل الأدوية التي يحتاجها المريض، يُوصَّل شهريًا.",
        basePriceLabel: "الاشتراك الأساسي",
        medicinesLabel: "الأدوية المختارة",
        totalLabel: "الإجمالي الشهري التقديري",
        cta: "اشترك في هذه الباقة",
        features: [
          "يُوصَّل شهريًا إلى باب المريض",
          "أضف أو احذف أو استبدل الأدوية في أي وقت",
          "تذكيرات تلقائية لإعادة الصرف والجرعات",
          "تتم مراجعتها من قبل صيدلي مرخّص",
        ],
      },
      steps: {
        title: "كيف تعمل الباقات",
        items: [
          { title: "اختر الأدوية", text: "اختر كل دواء يحتاجه المريض بانتظام من كتالوجنا." },
          { title: "حدد الجدول الزمني", text: "اختر تاريخ التوصيل الشهري الذي يناسب روتين المريض." },
          { title: "نتولى الباقي", text: "نقوم بالتحقق والتعبئة والشحن تلقائيًا كل شهر." },
        ],
      },
      trust: {
        title: "لماذا تختار الصيدليات باقاتنا",
        items: [
          { title: "توصيل شهري مجاني", text: "يتم شحن كل باقة إلى المريض دون أي تكلفة توصيل إضافية." },
          { title: "مراجعة صيدلانية", text: "يتم فحص كل باقة للتحقق من التداخلات الدوائية قبل شحنها." },
          { title: "الإلغاء في أي وقت", text: "يمكن للمرضى إيقاف الباقة أو تعديلها أو إلغاؤها متى احتاجوا." },
          { title: "تذكيرات إعادة الصرف", text: "تذكيرات تلقائية تُبقي المرضى ملتزمين بمواعيد جرعاتهم." },
        ],
      },
      promo: {
        eyebrow: "بحاجة إلى مساعدة؟",
        title: "لست متأكدًا من الأدوية التي يجب إضافتها؟",
        text: "يمكن لفريقنا السريري مساعدتك في بناء الباقة الشهرية المناسبة لخطة علاج كل مريض.",
        cta: "تحدث مع صيدلينا",
      },
    },
  },
};

export default translations;