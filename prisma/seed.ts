import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const MAP_EMBED =
  "https://maps.google.com/maps?q=7783+Ibn+Katheer+Street,+King+Abdulaziz+District,+Riyadh+12233&hl=ar&z=17&output=embed";

const ABOUT = {
  commercialRegister: "1009188241",
  taxNumber: "312831418100003",
  riyadhMembership: "1094788",
  isoCertificate: "ISO 9001 · 14001 · 45001",
  statYears: 30,
  statServices: 19,
  statProjects: 8,
  statIso: 3,
  valueIcons: [
    { key: "professionalism", icon: "HiOutlineBriefcase" },
    { key: "transparency", icon: "HiOutlineEye" },
    { key: "innovation", icon: "HiOutlineLightBulb" },
    { key: "safety", icon: "HiOutlineShieldCheck" },
    { key: "sustainability", icon: "HiOutlineGlobeAlt" },
  ],
  translations: {
    ar: {
      title: "شركة العماد المتكاملة للمقاولات",
      description:
        "شركة «EICC» العماد المتكاملة للمقاولات شركة مقاولات سعودية تأسست عام 2025 على يد المهندس عماد إسكندر سعد، بخبرة تتجاوز 30 عامًا في قطاع الإنشاءات. متخصصة في المقاولات العامة والتشطيبات والأعمال الكهروميكانيكية، وتقدّم استشارات فنية لمشاريع MEP في جميع مناطق المملكة.",
      vision: {
        title: "رؤيتنا",
        description:
          "أن نكون الخيار الأول في المملكة العربية السعودية في مجال المقاولات العامة من خلال التميز في الجودة والالتزام، والمساهمة في تطوير البنية التحتية برؤية مستدامة.",
      },
      mission: {
        title: "رسالتنا",
        description:
          "تقديم خدمات مقاولات عالية الجودة تشمل الأعمال المدنية والمعمارية والميكانيكية والكهربائية، مع الالتزام الصارم بالمواصفات الفنية والجداول الزمنية، وبناء علاقات طويلة الأمد مع العملاء على أساس الثقة والمصداقية.",
      },
      values: {
        title: "قيمنا",
        description: "نلتزم بمجموعة من القيم التي تحكم عملنا وعلاقتنا مع عملائنا وشركائنا.",
        items: [
          { description: "الاحترافية" },
          { description: "الشفافية" },
          { description: "الابتكار" },
          { description: "السلامة" },
          { description: "الاستدامة" },
        ],
      },
    },
    en: {
      title: "Al Emad Integrated Contracting Company",
      description:
        "“EICC” Al Emad Integrated Contracting Company is a Saudi contracting company established in 2025 by Eng. Emad Iskander Saad, a seasoned professional with over 30 years of experience in construction. The company specializes in general contracting, finishes, and electromechanical works, and provides technical consultancy for MEP projects across the Kingdom.",
      vision: {
        title: "Our Vision",
        description:
          "To be the premier choice in the Kingdom of Saudi Arabia in general contracting, through excellence in quality and commitment, and contributing to infrastructure development with a sustainable vision.",
      },
      mission: {
        title: "Our Mission",
        description:
          "Providing high-quality contracting services, including civil, architectural, mechanical, and electrical works, with strict adherence to technical specifications and timelines, and building long-term relationships with clients through trust and credibility.",
      },
      values: {
        title: "Our Values",
        description: "We adhere to a set of values that govern our work and our relationships with clients and partners.",
        items: [
          { description: "Professionalism" },
          { description: "Transparency" },
          { description: "Innovation" },
          { description: "Safety" },
          { description: "Sustainability" },
        ],
      },
    },
  },
};

const CONTACT = {
  email1: "eicc@eicc-sa.com",
  email2: null as string | null,
  phone1: "+966 56 206 5880",
  phone2: "011 291 4335",
  mapEmbed: MAP_EMBED,
  whatsapp: "https://wa.me/966562065880",
  translations: {
    ar: {
      address1: "مبنى سوبر أوفيس – الدور الثالث – مكتب رقم 2",
      address2: "شارع ابن كثير، حي الملك عبدالعزيز، الرياض 12233 – RHAB7783",
      working_hours1: "الأحد – الخميس",
      working_hours2: "8:00 ص – 5:00 م",
    },
    en: {
      address1: "Super Office Building – 3rd Floor – Office No. 2",
      address2: "Ibn Katheer St., King Abdulaziz Dist., Riyadh 12233 – RHAB7783",
      working_hours1: "Sunday – Thursday",
      working_hours2: "8:00 AM – 5:00 PM",
    },
  },
};

const PROJECTS = [
  {
    slug: "mediserv-jeddah-warehouse",
    image: "/projects/mediserv.jpg",
    gallery: ["/projects/mediserv.jpg"],
    value: "4,760,000 ر.س",
    sortOrder: 1,
    translations: {
      ar: {
        title: "مستودع ميديسيرف جدة",
        status: "ongoing",
        client: "شركة المستلزمات والخدمات الطبية (ميديسيرف)",
        location: "جدة",
        duration: "30 أسبوعًا",
        date: "مارس 2025",
        description:
          "أعمال مدنية لمنطقة مكاتب بمساحة 500م² تشمل الحفر والردم والخرسانات والبلوك والتشطيبات وأعمال MEP والهاردسكيب الخارجي. الاستشاري: الغرافي للاستشارات الهندسية. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "MEDISERV Jeddah Warehouse",
        status: "ongoing",
        client: "Medical Supplies & Service Co. (MEDISERV)",
        location: "Jeddah",
        duration: "30 weeks",
        date: "March 2025",
        description:
          "Civil works for a 500 sqm office area including excavation, backfilling, concreting, block works, finishing, EMP works, and outdoor hardscape. Consultant: Al Garafi Engineering Consultancy. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "amazon-ruh5-jed3-warehouse-fitout",
    image: "/projects/amazon-1.jpg",
    gallery: ["/projects/amazon-1.jpg", "/projects/amazon-2.jpg"],
    value: "570,620 ر.س",
    sortOrder: 2,
    translations: {
      ar: {
        title: "تشطيب مستودعات أمازون RUH5 و JED3",
        status: "ongoing",
        client: "شركة آفاق كيو تك للتجارة العامة (أمازون)",
        location: "الرياض وجدة",
        duration: "6 أسابيع",
        date: "يونيو 2025",
        description:
          "أعمال تشطيبات و MEP، تعديلات كهربائية، ترقية الأنظمة الإلكترونية والأمنية، كاميرات المراقبة، التحكم بالدخول، أنظمة البيانات والواي فاي والإنارة، بما في ذلك المجاري والكابلات. الاستشاري: Arab Sustainable Architecture / TTW. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "AMAZON – RUH5 & JED3 SSD Warehouse Fit-out",
        status: "ongoing",
        client: "Afaq Q Tech General Trading Co. (Amazon)",
        location: "Riyadh & Jeddah",
        duration: "6 weeks",
        date: "June 2025",
        description:
          "Finishing and EMP works, electrical modification, upgrading electronic and security systems, CCTV, access control, data/Wi-Fi systems and lighting fixtures, including containment, conduits, cable trays, trunking, cables and wires. Consultant: Arab Sustainable Architecture / TTW. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "rawodah-fuel-station-total",
    image: "/projects/rawodah.jpg",
    gallery: ["/projects/rawodah.jpg"],
    value: "1,527,000 ر.س",
    sortOrder: 3,
    translations: {
      ar: {
        title: "محطة وقود الروضة «توتال»",
        status: "completed",
        client: "شركة تسهيلات للتسويق (TMC)",
        location: "الرياض",
        duration: "35 أسبوعًا",
        date: "ديسمبر 2021",
        description:
          "أعمال معمارية ومدنية و MEP، خزانات وقود تحت أرضية، شبكة أنابيب الوقود، أنظمة كشف التسرب، والهاردسكيب واللاندسكيب. الاستشاري: دار الهندسة. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "Rawodah Fuel Station “TOTAL”",
        status: "completed",
        client: "Tashilat Marketing Co. (TMC)",
        location: "Riyadh",
        duration: "35 weeks",
        date: "December 2021",
        description:
          "Architectural, civil and MEP works, underground fuel tanks, fuel piping system, leak detection systems, and outdoor hard and landscape. Consultant: Dar Al Handasa. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "petro-2000-fuel-station-aramco",
    image: "/projects/petro2000.jpg",
    gallery: ["/projects/petro2000.jpg"],
    value: "2,850,000 ر.س",
    sortOrder: 4,
    translations: {
      ar: {
        title: "محطة وقود بترو 2000 «أرامكو»",
        status: "completed",
        client: "شركة تسهيلات للتسويق (TMC)",
        location: "الرياض",
        duration: "35 أسبوعًا",
        date: "مارس 2022",
        description:
          "أعمال معمارية ومدنية و MEP لمحطة أرامكو، خزانات وقود تحت أرضية، شبكة أنابيب الوقود، أنظمة كشف التسرب، والهاردسكيب واللاندسكيب. الاستشاري: دار الهندسة. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "Petro 2000 Fuel Station “ARAMCO”",
        status: "completed",
        client: "Tashilat Marketing Co. (TMC)",
        location: "Riyadh",
        duration: "35 weeks",
        date: "March 2022",
        description:
          "Architectural, civil and MEP works for an ARAMCO station, underground fuel tanks, fuel piping system, leak detection systems, and outdoor hard and landscape. Consultant: Dar Al Handasa. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "ibn-haytham-fuel-station-aramco",
    image: "/projects/ibnhaytham.jpg",
    gallery: ["/projects/ibnhaytham.jpg"],
    value: "1,850,500 ر.س",
    sortOrder: 5,
    translations: {
      ar: {
        title: "محطة وقود ابن الهيثم «أرامكو»",
        status: "completed",
        client: "شركة تسهيلات للتسويق (TMC)",
        location: "الرياض",
        duration: "35 أسبوعًا",
        date: "مارس 2025",
        description:
          "أعمال معمارية ومدنية و MEP كاملة لمحطة أرامكو مع خزانات وقود تحت أرضية وشبكة أنابيب وأنظمة كشف التسرب والهاردسكيب واللاندسكيب. الاستشاري: Tubaila Team Work (TTW). المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "IBN HAYTHAM Fuel Station “ARAMCO”",
        status: "completed",
        client: "Tashilat Marketing Co. (TMC)",
        location: "Riyadh",
        duration: "35 weeks",
        date: "March 2025",
        description:
          "Full architectural, civil and MEP works for an ARAMCO station with underground fuel tanks, fuel piping, leak detection systems, and outdoor hard and landscape. Consultant: Tubaila Team Work (TTW). Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "royal-institute-traditional-art-rita",
    image: "/projects/rita.jpg",
    gallery: ["/projects/rita.jpg"],
    value: "6,500,000 ر.س",
    sortOrder: 6,
    translations: {
      ar: {
        title: "المعهد الملكي للفنون التقليدية (RITA)",
        status: "completed",
        client: "وزارة الثقافة",
        location: "الرياض",
        duration: "26 أسبوعًا",
        date: "يوليو 2020",
        description:
          "تصميم وتنفيذ أعمال معمارية ومدنية و MEP، نظام إطفاء الحريق، أنظمة البيانات والصوتيات، الري، واللاندسكيب والهاردسكيب. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "Royal Institute of Traditional Art (RITA)",
        status: "completed",
        client: "Ministry of Culture (MOC)",
        location: "Riyadh",
        duration: "26 weeks",
        date: "July 2020",
        description:
          "Design and build of architectural, civil and MEP works, fire fighting system, data system, audio visual system, irrigation, landscape and hardscape. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "ministry-of-labor-granada-oasis-a1",
    image: "/projects/mol.jpg",
    gallery: ["/projects/mol.jpg"],
    value: "8,500,000 ر.س",
    sortOrder: 7,
    translations: {
      ar: {
        title: "وزارة العمل – برج غرناطة أوسيس A1",
        status: "completed",
        client: "وزارة العمل",
        location: "الرياض",
        duration: "45 يومًا",
        date: "يونيو 2019",
        description:
          "تصميم وتنفيذ MEP، أنظمة الإطفاء والبيانات، نظام الاجتماعات، الإعلان العام، الأمن، وتعديل شبكة المياه المبردة ووحدات FCU. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "Ministry of Labor – Granada Oasis Tower A1",
        status: "completed",
        client: "Ministry of Labor (MOL)",
        location: "Riyadh",
        duration: "45 days",
        date: "June 2019",
        description:
          "Design and build of MEP, fire fighting system, data system, meeting schedule system, public address, security systems, and modification of chilled water piping and FCUs. Contractor: Al Khateeb United Trading & Contracting Co.",
      },
    },
  },
  {
    slug: "stc-tango-showrooms",
    image: "/projects/stc-1.jpg",
    gallery: [
      "/projects/stc-1.jpg",
      "/projects/stc-2.jpg",
      "/projects/stc-3.jpg",
      "/projects/stc-4.jpg",
      "/projects/stc-5.jpg",
      "/projects/stc-6.jpg",
    ],
    value: "6,340,467 ر.س",
    sortOrder: 8,
    translations: {
      ar: {
        title: "معارض STC و TANGO",
        status: "completed",
        client: "شركة الاتصالات السعودية – سيل أدفانس",
        location: "على مستوى المملكة",
        duration: "60 أسبوعًا",
        date: "مارس 2018",
        description:
          "تصميم وتنفيذ أعمال التشطيب الداخلي، قواطع جافة وزجاجية، أسقف، أرضيات مرتفعة، باركيه، سجاد، أبواب، تكسيات خشبية، MEP، إطفاء الحريق، أنظمة البيانات، والأثاث. المقاول: شركة الخطيب المتحدة للتجارة والمقاولات.",
      },
      en: {
        title: "STC Showrooms & TANGO Showrooms",
        status: "completed",
        client: "STC – Sale Advance Co. Ltd.",
        location: "Kingdom-wide",
        duration: "60 weeks",
        date: "March 2018",
        description:
          "Design and build fit-out works, civil works, drywall and glass partitions, ceilings, raised floor, parquet, carpets, doors, wooden cladding, MEP, fire fighting system, data system and furniture. Contractor: Al Khateeb United Trading & Contracting Co. Ltd.",
      },
    },
  },
];

const CERTIFICATES = [
  {
    slug: "iso-9001",
    imageAr: "/certificates/iso-9001.jpg",
    imageEn: "/certificates/iso-9001.jpg",
    badge: "ISO",
    number: "AE250824QM41A",
    issue: new Date("2025-08-24"),
    expiry: new Date("2028-08-23"),
    sortOrder: 1,
    translations: {
      ar: {
        name: "ISO 9001:2015",
        subject: "نظام إدارة الجودة",
        body: "Excellence Quality Assurance – UK",
      },
      en: {
        name: "ISO 9001:2015",
        subject: "Quality Management System",
        body: "Excellence Quality Assurance – UK",
      },
    },
  },
  {
    slug: "iso-45001",
    imageAr: "/certificates/iso-45001.jpg",
    imageEn: "/certificates/iso-45001.jpg",
    badge: "ISO",
    number: "AE250824OH41A",
    issue: new Date("2025-08-24"),
    expiry: new Date("2028-08-23"),
    sortOrder: 2,
    translations: {
      ar: {
        name: "ISO 45001:2018",
        subject: "نظام إدارة الصحة والسلامة المهنية",
        body: "Excellence Quality Assurance – UK",
      },
      en: {
        name: "ISO 45001:2018",
        subject: "Occupational Health & Safety Management System",
        body: "Excellence Quality Assurance – UK",
      },
    },
  },
  {
    slug: "iso-14001",
    imageAr: "/certificates/iso-14001.jpg",
    imageEn: "/certificates/iso-14001.jpg",
    badge: "ISO",
    number: "AE250824EM41A",
    issue: new Date("2025-08-24"),
    expiry: new Date("2028-08-23"),
    sortOrder: 3,
    translations: {
      ar: {
        name: "ISO 14001:2015",
        subject: "نظام الإدارة البيئية",
        body: "Excellence Quality Assurance – UK",
      },
      en: {
        name: "ISO 14001:2015",
        subject: "Environmental Management System",
        body: "Excellence Quality Assurance – UK",
      },
    },
  },
  {
    slug: "commercial-register",
    imageAr: "/certificates/commercial-register.jpg",
    imageEn: "/certificates/commercial-register.jpg",
    badge: "CR",
    number: "1009188241",
    issue: new Date("2025-01-30"),
    expiry: null,
    sortOrder: 4,
    translations: {
      ar: {
        name: "شهادة السجل التجاري",
        subject: "وزارة التجارة — الرقم الوطني 7043707723",
        body: "MC.gov.sa",
      },
      en: {
        name: "Commercial Registration Certificate",
        subject: "Ministry of Commerce — National Number 7043707723",
        body: "MC.gov.sa",
      },
    },
  },
  {
    slug: "vat-registration",
    imageAr: "/certificates/vat.jpg",
    imageEn: "/certificates/vat.jpg",
    badge: "VAT",
    number: "312831418100003",
    issue: new Date("2025-02-19"),
    expiry: null,
    sortOrder: 5,
    translations: {
      ar: {
        name: "شهادة تسجيل ضريبة القيمة المضافة",
        subject: "هيئة الزكاة والضريبة والجمارك — الفترة: ربع سنوي",
        body: "ZATCA",
      },
      en: {
        name: "VAT Registration Certificate",
        subject: "Zakat, Tax and Customs Authority — Tax period: Quarterly",
        body: "ZATCA",
      },
    },
  },
  {
    slug: "riyadh-chamber",
    imageAr: "/certificates/riyadh-chamber.jpg",
    imageEn: "/certificates/riyadh-chamber.jpg",
    badge: "Chamber",
    number: "1094788",
    issue: new Date("2025-01-30"),
    expiry: new Date("2026-01-19"),
    sortOrder: 6,
    translations: {
      ar: {
        name: "عضوية غرفة الرياض التجارية",
        subject: "الدرجة السادسة",
        body: "غرفة الرياض",
      },
      en: {
        name: "Riyadh Chamber Membership",
        subject: "Grade Six",
        body: "Riyadh Chamber",
      },
    },
  },
];

const CLIENTS = [
  { ar: "شركة المستلزمات والخدمات الطبية (ميديسيرف)", en: "Medical Supplies & Service Co. (MEDISERV)" },
  { ar: "شركة آفاق كيو تك للتجارة العامة (أمازون)", en: "Afaq Q Tech General Trading (Amazon)" },
  { ar: "شركة تسهيلات للتسويق (TMC)", en: "Tashilat Marketing Co. (TMC)" },
  { ar: "وزارة الثقافة", en: "Ministry of Culture (MOC)" },
  { ar: "وزارة العمل", en: "Ministry of Labor (MOL)" },
  { ar: "شركة الاتصالات السعودية (STC)", en: "STC – Sale Advance Co." },
];

const CONTRACTORS = [
  { ar: "شركة الخطيب المتحدة", en: "Al Khateeb United Co." },
  { ar: "واي كونكت", en: "Wi Connect" },
  { ar: "مؤسسة سعودي كونستركشنيرز (Saudico)", en: "Saudi Constructioneers Est. (Saudico)" },
  { ar: "نيولوك للكهربائيات والإلكترونيات", en: "New Look for Electrical & Electronics" },
  { ar: "شركة إيهاب حنا للمقاولات", en: "Ehab Hana Contracting Co." },
];

const TEAM_GROUPS = [
  {
    key: "staff",
    translations: {
      ar: { title: "فريق التنفيذ لدى EICC" },
      en: { title: "EICC Execution Team" },
    },
    items: [
      { count: 4, icon: "BsConeStriped", color: "#f59e0b", ar: "مهندسون", en: "Engineers" },
      { count: 2, icon: "BsPencilFill", color: "#1d4ed8", ar: "مصممو CAD", en: "CAD Designers" },
      { count: 2, icon: "BsClipboardCheckFill", color: "#ea580c", ar: "مشرفون / مقاولون", en: "Supervisors / Foremen" },
      { count: 2, icon: "BsPersonCheckFill", color: "#047857", ar: "رئيس فريق", en: "Lead Man" },
      { count: 10, icon: "BsWrenchAdjustable", color: "#0ea5e9", ar: "فنيون ميكانيك ماهرون", en: "Skilled Mechanical Technicians" },
      { count: 4, icon: "BsLightningChargeFill", color: "#4d7c0f", ar: "فنيون كهرباء ماهرون", en: "Skilled Electrical Technicians" },
      { count: 2, icon: "BsTruck", color: "#2dd4bf", ar: "سائقون", en: "Drivers" },
    ],
  },
  {
    key: "partners",
    translations: {
      ar: { title: "عمالة عبر شراكات" },
      en: { title: "Manpower via Partnerships" },
    },
    items: [
      { count: 20, icon: "BsPersonBadgeFill", color: "#1d4ed8", ar: "عمالة ماهرة", en: "Skilled Labor" },
      { count: 10, icon: "BsPeopleFill", color: "#ea580c", ar: "عمالة نصف ماهرة", en: "Semi-skilled Labor" },
    ],
  },
];

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@eicc.sa").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || adminPassword.length < 10) {
    throw new Error("Set ADMIN_PASSWORD in .env (at least 10 characters) before seeding");
  }
  const password = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { password, isAdmin: true, status: "active" },
    create: {
      name: "Admin",
      email: adminEmail,
      password,
      isAdmin: true,
      status: "active",
    },
  });

  const existingHero = await prisma.hero.findFirst();
  const heroData = {
    translations: {
      ar: {
        title: "شركة العماد المتكاملة للمقاولات",
        description: "حلول متكاملة في المقاولات المدنية والتشطيبات والأعمال الكهروميكانيكية في جميع مناطق المملكة.",
      },
      en: {
        title: "Al Emad Integrated Contracting Co.",
        description: "Integrated solutions in civil contracting, fit-out, and electromechanical works across the Kingdom.",
      },
    },
  };
  if (existingHero) {
    await prisma.hero.update({ where: { id: existingHero.id }, data: heroData });
  } else {
    await prisma.hero.create({ data: heroData });
  }

  const existingAbout = await prisma.about.findFirst();
  const aboutData = {
    commercialRegister: ABOUT.commercialRegister,
    taxNumber: ABOUT.taxNumber,
    riyadhMembership: ABOUT.riyadhMembership,
    isoCertificate: ABOUT.isoCertificate,
    statYears: ABOUT.statYears,
    statServices: ABOUT.statServices,
    statProjects: ABOUT.statProjects,
    statIso: ABOUT.statIso,
    valueIcons: ABOUT.valueIcons,
    translations: ABOUT.translations,
  };
  if (existingAbout) {
    await prisma.about.update({ where: { id: existingAbout.id }, data: aboutData });
  } else {
    await prisma.about.create({ data: aboutData });
  }

  const existingContact = await prisma.contact.findFirst();
  const contactData = {
    email1: CONTACT.email1,
    email2: CONTACT.email2,
    phone1: CONTACT.phone1,
    phone2: CONTACT.phone2,
    mapEmbed: CONTACT.mapEmbed,
    whatsapp: CONTACT.whatsapp,
    translations: CONTACT.translations,
  };
  if (existingContact) {
    await prisma.contact.update({ where: { id: existingContact.id }, data: contactData });
  } else {
    await prisma.contact.create({ data: contactData });
  }

  for (const project of PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        image: project.image,
        gallery: project.gallery,
        value: project.value,
        translations: project.translations,
        sortOrder: project.sortOrder,
      },
      create: project,
    });
  }

  for (const cert of CERTIFICATES) {
    await prisma.certificate.upsert({
      where: { slug: cert.slug },
      update: {
        imageAr: cert.imageAr,
        imageEn: cert.imageEn,
        badge: cert.badge,
        number: cert.number,
        issue: cert.issue,
        expiry: cert.expiry,
        translations: cert.translations,
        sortOrder: cert.sortOrder,
      },
      create: cert,
    });
  }

  if ((await prisma.client.count()) === 0) {
    await prisma.client.createMany({
      data: CLIENTS.map((c, i) => ({
        sortOrder: i + 1,
        translations: { ar: { name: c.ar }, en: { name: c.en } },
      })),
    });
  }

  if ((await prisma.contractor.count()) === 0) {
    await prisma.contractor.createMany({
      data: CONTRACTORS.map((c, i) => ({
        sortOrder: i + 1,
        translations: { ar: { name: c.ar }, en: { name: c.en } },
      })),
    });
  }

  if ((await prisma.teamGroup.count()) === 0) {
    for (let gi = 0; gi < TEAM_GROUPS.length; gi++) {
      const group = TEAM_GROUPS[gi];
      const created = await prisma.teamGroup.create({
        data: {
          key: group.key,
          translations: group.translations,
          sortOrder: gi + 1,
        },
      });
      await prisma.teamGroupItem.createMany({
        data: group.items.map((item, ii) => ({
          teamGroupId: created.id,
          count: item.count,
          icon: item.icon,
          color: item.color,
          sortOrder: ii + 1,
          translations: { ar: { title: item.ar }, en: { title: item.en } },
        })),
      });
    }
  }

  console.log("Seed complete. Company profile, contact, projects, certificates, and clients loaded.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
