// جميع بيانات موقع شركة العماد المتكاملة للمقاولات (ثابتة – من ملف الشركة)
export const company = {
  nameAr: "شركة العماد المتكاملة للمقاولات",
  nameEn: "Al-Emad Integrated Contracting Co.",
  short: "EICC",
  founded: 2025,
  founder: "المهندس / عماد إسكندر سعد",
  founderExp: "خبرة تزيد عن 30 عامًا في قطاع الإنشاءات",
  cr: "1009188241",
  vat: "312831418100003",
  tin: "3128314181",
  membership: "1094788",
  iso: ["ISO 9001:2015", "ISO 45001:2018", "ISO 14001:2015"],
  address: {
    line1: "مبنى سوبر أوفيس – الدور الثالث – مكتب رقم 2",
    line2: "حي الملك عبدالعزيز، الرياض RHAB 7783",
    country: "المملكة العربية السعودية",
    street: "شارع ابن كثير – حي الملك عبدالعزيز",
    postal: "12233",
  },
  phones: ["+966 56 206 5880", "011 291 4335"],
  email: "eicc@eicc-sa.com",
  website: "www.eicc-sa.com",
};
export const stats = [
  { value: "30+", label: "عام خبرة قيادية", icon: "award" },
  { value: "8+", label: "مشروع", icon: "building" },
  { value: "3", label: "شهادات ISO", icon: "shield-check" },
  { value: "19+", label: "خدمة متخصصة", icon: "layers" },
];
 

export const vision =
  "أن نكون الخيار الأول في المملكة العربية السعودية في مجال المقاولات العامة من خلال التميز في الجودة والالتزام، والمساهمة في تطوير البنية التحتية برؤية مستدامة.";

export const mission =
  "تقديم خدمات مقاولات عالية الجودة تشمل الأعمال المدنية والمعمارية والميكانيكية والكهربائية، مع الالتزام الصارم بالمواصفات الفنية والجداول الزمنية، وبناء علاقات طويلة الأمد مع عملائنا مبنية على الثقة والمصداقية.";

export const values = [
  { title: "الاحترافية", desc: "نلتزم بأعلى معايير الجودة والدقة في التنفيذ.", icon: "target" },
  { title: "الشفافية", desc: "نؤمن بأهمية الوضوح والصراحة في التعامل مع عملائنا وشركائنا.", icon: "handshake" },
  { title: "الابتكار", desc: "نبحث دائمًا عن الحلول الذكية لتحسين الأداء والكفاءة.", icon: "bulb" },
  { title: "السلامة", desc: "نضع سلامة فرقنا والموقع في مقدمة أولوياتنا في كل مشروع.", icon: "shield" },
  { title: "الاستدامة", desc: "نسعى لتنفيذ مشاريع تحترم البيئة وتخدم الأجيال القادمة.", icon: "leaf" },
];

export const services = [
  { icon: "building",  tone: "indigo",  title: "المقاولات المدنية والمعمارية", desc: "تنفيذ مشاريع البناء المدنية والمعمارية تسليم مفتاح." },
  { icon: "factory",   tone: "slate",   title: "الإنشاءات المتخصصة", desc: "المنشآت الصناعية والهياكل الفولاذية." },
  { icon: "fuel",      tone: "amber",   title: "محطات الوقود ومراكز البيانات", desc: "تصميم وتنفيذ محطات الوقود ومراكز البيانات." },
  { icon: "cog",       tone: "violet",  title: "الأعمال الكهروميكانيكية", desc: "تنفيذ كامل لأعمال MEP باستشارات فنية متخصصة." },
  { icon: "fitout",    tone: "teal",    title: "أعمال التشطيبات الداخلية (Fit-out)", desc: "تصميم وتنفيذ مكاتب، عيادات، محلات، ومطاعم." },
  { icon: "door",      tone: "orange",  title: "أعمال النجارة والديكور", desc: "أبواب خشبية، مطابخ، خزائن، وأعمال ديكورية." },
  { icon: "clean",     tone: "cyan",    title: "الغرف النظيفة والعزل والعمليات", desc: "تصميم وتنفيذ Clean Rooms و Isolation و Operation Rooms." },
  { icon: "wind",      tone: "sky",     title: "تصنيع مجاري الهواء والملحقات", desc: "تصنيع Sheet-metal ducts ومكوناتها." },
  { icon: "metal",     tone: "zinc",    title: "التصنيع المعدني والصوامع والخزانات", desc: "خزانات سوائل، صوامع، وأعمال معدنية متنوعة." },
  { icon: "shade",     tone: "yellow",  title: "الأبواب الديكورية والمظلات", desc: "أبواب معدنية، مساند مواسير، Grating، مظلات شمسية." },
  { icon: "water",     tone: "blue",    title: "معالجة وتحلية المياه", desc: "معالجة، تحلية صغيرة، ومعالجة الصرف." },
  { icon: "snow",      tone: "sky",     title: "غرف التبريد و TES", desc: "توريد وتركيب غرف التبريد وأنظمة تخزين الطاقة الحرارية." },
  { icon: "bms",       tone: "green",   title: "أنظمة إدارة المباني (BMS)", desc: "تصميم وتوريد وتطبيق أنظمة BMS." },
  { icon: "radio",     tone: "purple",  title: "أنظمة التيار الخفيف", desc: "الهاتف، الداتا، الإعلان العام، الأمن، CCTV و CATV." },
  { icon: "zap",       tone: "yellow",  title: "إضاءة الطوارئ والاحتياطي", desc: "توريد وتركيب أنظمة الإنارة الاحتياطية والطارئة." },
  { icon: "hvac",      tone: "rose",    title: "اختبار وتوازن HVAC", desc: "Testing, commissioning, flushing, air/water balancing." },
  { icon: "elevator",  tone: "fuchsia", title: "المصاعد", desc: "توريد وتركيب مصاعد بجودة عالية." },
  { icon: "sun",       tone: "amber",   title: "الطاقة الشمسية وترشيد الطاقة", desc: "حلول توفير الطاقة والطاقة الشمسية." },
  { icon: "landscape", tone: "emerald", title: "الري والتنسيق (Landscape)", desc: "تصميم وتنفيذ أنظمة الري والهاردسكيب والسوفتسكيب." },
];


export const applications: { name: string; icon: string; tone: string }[] = [
  { name: "المباني الحكومية",       icon: "landmark",  tone: "indigo" },
  { name: "المباني المكتبية",       icon: "briefcase", tone: "blue" },
  { name: "المكتبات",              icon: "book",      tone: "amber" },
  { name: "مقاسم الاتصالات",       icon: "radio",     tone: "purple" },
  { name: "المستشفيات",            icon: "hospital",  tone: "rose" },
  { name: "المراكز التجارية",      icon: "shop",      tone: "fuchsia" },
  { name: "المجمعات السكنية",      icon: "home",      tone: "teal" },
  { name: "محطات ومحولات الكهرباء", icon: "zap",       tone: "yellow" },
  { name: "القصور والفلل",         icon: "landmark",  tone: "violet" },
  { name: "الفنادق",               icon: "hotel",     tone: "orange" },
  { name: "محطات الوقود",          icon: "fuel",      tone: "amber" },
  { name: "المجمعات العسكرية",     icon: "guard",     tone: "slate" },
  { name: "المرافق التعليمية",     icon: "grad",      tone: "sky" },
  { name: "المطارات",              icon: "plane",     tone: "cyan" },
  { name: "المصانع",               icon: "factory",   tone: "zinc" },
  { name: "المؤسسات المالية",      icon: "bank",      tone: "emerald" },
  { name: "المساجد",               icon: "mosque",    tone: "green" },
  { name: "المرافق الرياضية",      icon: "trophy",    tone: "red" },
  { name: "المرافق الصناعية",      icon: "warehouse", tone: "slate" },
  { name: "الغرف النظيفة والعزل",   icon: "clean",     tone: "cyan" },
];

export const projects = [
  {
    status: "قيد التنفيذ",
    title: "AMAZON – RUH5 & JED3 SSD Warehouse Fit-out",
    image: "warehouse",
    client: "Afaq Q Tech General Trading (Amazon)",
    consultant: "Arab Sustainable Architecture / TTW",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض وجدة",
    duration: "6 أسابيع",
    value: "570,620 ر.س",
    date: "يونيو 2025",
    desc: "أعمال تشطيبات و MEP، تعديلات كهربائية، ترقية أنظمة إلكترونية وأمنية، CCTV، Access Control، أنظمة داتا و Wi-Fi وإنارة.",
  },
  {
    status: "قيد التنفيذ",
    title: "MEDISERV Jeddah Warehouse",
    image: "warehouse",
    client: "Medical Supplies & Service Co. (MEDISERV)",
    consultant: "الجرافي للاستشارات الهندسية",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "جدة",
    duration: "30 أسبوعًا",
    value: "4,760,000 ر.س",
    date: "مارس 2025",
    desc: "أعمال مدنية لمنطقة مكاتب 500م² تشمل الحفر والردم والخرسانات والبلوك والتشطيبات وأعمال MEP والهاردسكيب.",
  },
  {
    status: "منجز",
    title: "Rawodah Fuel Station “TOTAL”",
    image: "fuelstation",
    client: "Tashilat Marketing Co. (TMC)",
    consultant: "دار الهندسة",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض",
    duration: "35 أسبوعًا",
    value: "1,527,000 ر.س",
    date: "ديسمبر 2021",
    desc: "أعمال معمارية ومدنية و MEP، خزانات وقود تحت أرضية، شبكة أنابيب الوقود، أنظمة كشف التسرب، والهاردسكيب.",
  },
  {
    status: "منجز",
    title: "Petro 2000 Fuel Station “ARAMCO”",
    image: "fuelstation",
    client: "Tashilat Marketing Co. (TMC)",
    consultant: "دار الهندسة",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض",
    duration: "35 أسبوعًا",
    value: "2,850,000 ر.س",
    date: "مارس 2022",
    desc: "أعمال معمارية ومدنية و MEP لمحطة أرامكو، خزانات وقود، شبكات، وأنظمة الكشف.",
  },
  {
    status: "منجز",
    title: "IBN HAYTHAM Fuel Station “ARAMCO”",
    image: "fuelstation",
    client: "Tashilat Marketing Co. (TMC)",
    consultant: "Tubaila Team Work (TTW)",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض – حي النهضة",
    duration: "35 أسبوعًا",
    value: "1,850,500 ر.س",
    date: "مارس 2025",
    desc: "أعمال معمارية ومدنية و MEP كاملة لمحطة أرامكو مع خزانات وقود وأنظمة تشغيل.",
  },
  {
    status: "منجز",
    title: "Royal Institute of Traditional Art (RITA)",
    image: "institute",
    client: "وزارة الثقافة (MOC)",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض",
    duration: "26 أسبوعًا",
    value: "6,500,000 ر.س",
    date: "يوليو 2020",
    desc: "تصميم وتنفيذ أعمال معمارية ومدنية و MEP، إطفاء الحريق، الداتا، الصوتيات، الري، والتنسيق.",
  },
  {
    status: "منجز",
    title: "وزارة العمل – برج غرناطة أوسيس A1",
    image: "office",
    client: "وزارة العمل (MOL)",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "الرياض",
    duration: "45 يومًا",
    value: "8,500,000 ر.س",
    date: "يونيو 2019",
    desc: "تصميم وتنفيذ MEP، أنظمة الإطفاء والداتا، نظام الاجتماعات، الإعلان العام، الأمن، وتعديل شبكة المياه المبردة و FCU.",
  },
  {
    status: "منجز",
    title: "معارض STC و TANGO",
    image: "retail",
    client: "STC – Sale Advance Co.",
    contractor: "Al Khateeb United Trading & Contracting",
    location: "على مستوى المملكة",
    duration: "60 أسبوعًا",
    value: "6,340,467 ر.س",
    date: "مارس 2018",
    desc: "تصميم وتنفيذ أعمال Fit-out، قواطع جافة وزجاجية، أسقف، أرضيات مرتفعة، باركيه، سجاد، أبواب، تكسيات خشبية، MEP، إطفاء، داتا، وأثاث.",
  },
];

export const clients = [
  "Al Khateeb United Co.",
  "Wi Connect",
  "Saudi Constructioneers Est. (Saudico)",
  "New Look for Electrical & Electronics",
  "Ehab Hana Contracting Co.",
];

export const designPartners = [
  "Ray Basheer & Associate – Australia",
  "Riyadh Shaaban Associate – Jordan",
  "Pierre Dammous & Partners – Lebanon",
  "AHB – KSA",
  "Shinjin Precision – Korea",
  "Dr. Michael Abdullah Associate – Egypt",
  "AEC Soft – China",
];

export const contractTypes = [
  "Lump Sum",
  "Negotiated (with incentives)",
  "Cost Plus",
  "Reimbursable + Fee",
  "Unit Price",
];

export const staff = [
  { role: "مهندسون", count: 4 },
  { role: "مصممو CAD", count: 2 },
  { role: "مشرفون / مقاولون", count: 2 },
  { role: "Lead Man", count: 2 },
  { role: "فنيون ميكانيك ماهرون", count: 10 },
  { role: "فنيون كهرباء ماهرون", count: 4 },
  { role: "سائقون", count: 2 },
];

export const partnerManpower = [
  { role: "عمالة ماهرة (Skilled)", count: 20 },
  { role: "عمالة نصف ماهرة (Semi-skilled)", count: 10 },
];

export const certifications = [
  {
    name: "ISO 9001:2015",
    subject: "نظام إدارة الجودة",
    scope: "General Contracting, Fit-out & Finishing Services",
    number: "AE250824QM41A",
    issue: "24-08-2025",
    expiry: "23-08-2028",
    body: "Excellence Quality Assurance – UK",
  },
  {
    name: "ISO 45001:2018",
    subject: "نظام إدارة الصحة والسلامة المهنية",
    scope: "General Contracting, Fit-out & Finishing Services",
    number: "AE250824OH41A",
    issue: "24-08-2025",
    expiry: "23-08-2028",
    body: "Excellence Quality Assurance – UK",
  },
  {
    name: "ISO 14001:2015",
    subject: "نظام الإدارة البيئية",
    scope: "General Contracting, Fit-out & Finishing Services",
    number: "AE250824EM41A",
    issue: "24-08-2025",
    expiry: "23-08-2028",
    body: "Excellence Quality Assurance – UK",
  },
  {
    name: "شهادة السجل التجاري",
    subject: "وزارة التجارة",
    scope: "الرقم الوطني 7043707723",
    number: "1009188241",
    issue: "30/01/2025",
    expiry: "—",
    body: "MC.gov.sa",
  },
  {
    name: "شهادة تسجيل ضريبة القيمة المضافة",
    subject: "هيئة الزكاة والضريبة والجمارك",
    scope: "الفترة الضريبية: ربع سنوي",
    number: "312831418100003",
    issue: "19/02/2025",
    expiry: "—",
    body: "ZATCA",
  },
  {
    name: "عضوية غرفة الرياض التجارية",
    subject: "الدرجة السادسة",
    scope: "شركة العماد المتكاملة للمقاولات",
    number: "1094788",
    issue: "30/01/2025",
    expiry: "19/01/2026",
    body: "Riyadh Chamber",
  },
];

export const standards = [
  "STC", "SEC", "Saudi ARAMCO", "Royal Commission (RC)", "MARAFIQ", "SWCC",
  "UBC", "ARI", "AMCA", "ANSI", "ASHRAE", "ASTM", "NFPA", "NEMA", "SMACNA",
  "BSI", "DIN", "IEC", "UL",
];

export const lightingBrands = ["LEDS C4", "Salvi", "B.Lux", "Flossirari", "Mazda"];
