export interface InsuranceProvider {
  id: number;
  name: string;
  icon: string;
}

export const insuranceProviders: InsuranceProvider[] = [
  { id: 1, name: "التأمين الصحية الأردنية", icon: "Building2" },
  { id: 2, name: "الضمان الصحي", icon: "ShieldCheck" },
  { id: 3, name: "ميدغلف", icon: "Pill" },
  { id: 4, name: "بوبا", icon: "Globe" },
  { id: 5, name: "العربية للتأمين", icon: "ClipboardList" },
  { id: 6, name: "الشرق للتأمين", icon: "FileText" },
];

export interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
}

export const clinicTimeline: TimelineEvent[] = [
  { year: "2008", title: "تأسيس العيادة", desc: "انطلقت عيادة سما للاسنان في عمان بطاقم طبي مكون من 3 أطباء" },
  { year: "2012", title: "أول مركز معتمد لزراعة الأسنان", desc: "حصلنا على اعتماد الجمعية الأردنية لزراعة الأسنان" },
  { year: "2015", title: "افتتاح فرع عبدون", desc: "انتقلنا للمقر الحالي في عبدون بطاقة استيعابية أكبر وتقنيات متطورة" },
  { year: "2018", title: "إدخال التقويم الشفاف", desc: "أول عيادة في عمان تدخل تقنية Invisalign كخيار رئيسي للتقويم" },
  { year: "2021", title: "توسيع خدمات التجميل", desc: "إضافة ابتسامة هوليود والتجميل بالعدسات اللاصقة مع ميكروسكوب جراحي" },
  { year: "2024", title: "اعتماد الجودة العالمية", desc: "حصول العيادة على شهادة ISO في الجودة والتعقيم" },
];

export interface BeforeAfter {
  id: number;
  title: string;
  treatment: string;
  duration: string;
  satisfaction: string;
  icon: string;
}

export const beforeAfterData: BeforeAfter[] = [
  { id: 1, title: "تبييض الأسنان بالزوم", treatment: "تبييض", duration: "جلسة واحدة", satisfaction: "98%", icon: "Stars" },
  { id: 2, title: "تقويم شفاف - حالة اعوجاج", treatment: "تقويم", duration: "14 شهراً", satisfaction: "96%", icon: "Smile" },
  { id: 3, title: "زراعة سن كامل", treatment: "زراعة", duration: "3 جلسات", satisfaction: "99%", icon: "Tooth" },
  { id: 4, title: "ابتسامة هوليود", treatment: "تجميل", duration: "10 أيام", satisfaction: "100%", icon: "Crown" },
  { id: 5, title: "علاج عصب ضرس", treatment: "علاج عصب", duration: "جلستان", satisfaction: "95%", icon: "Microscope" },
  { id: 6, title: "حشوات تجميلية أمامية", treatment: "حشوات", duration: "جلسة واحدة", satisfaction: "97%", icon: "Tooth" },
];

export interface WhyChooseItem {
  icon: string;
  title: string;
  desc: string;
}

export const whyChooseUs: WhyChooseItem[] = [
  { icon: "Stethoscope", title: "فريق استشاري معتمد", desc: "نخبة من الأطباء الاستشاريين الحاصلين على البورد الأردني والدولي" },
  { icon: "Dna", title: "أحدث التقنيات", desc: "ميكروسكوب جراحي، تصوير ثلاثي الأبعاد CBCT، تقنية الليزر" },
  { icon: "FlaskConical", title: "تعقيم متكامل", desc: "غرفة تعقيم مركزية بأعلى معايير ISO العالمية" },
  { icon: "Heart", title: "ضمان على الزراعة", desc: "ضمان يصل إلى 10 سنوات على الغرسات السويسرية والألمانية" },
  { icon: "DollarSign", title: "أسعار تنافسية", desc: "أفضل أسعار علاج الأسنان في الأردن مع تقسيط بدون فوائد" },
  { icon: "Star", title: "تقييم 4.9 نجوم", desc: "أكثر من 127 تقييماً إيجابياً من مرضانا على Google" },
];

export interface FeaturedIn {
  name: string;
  icon: string;
}

export const featuredIn: FeaturedIn[] = [
  { name: "Google Reviews", icon: "Star" },
  { name: "وزارة الصحة الأردنية", icon: "Landmark" },
  { name: "الملف الطبي الموحد", icon: "Folder" },
  { name: "نقابة أطباء الأسنان", icon: "Stethoscope" },
  { name: "جمعية الزراعة الأردنية", icon: "Tooth" },
];

export const clinicInfo = {
  name: "عيادة سما للاسنان",
  nameEn: "Sma Dental Clinic",
  address: "عبدون - شارع وصفي التل - مجمع سما الطبي",
  addressShort: "عمان - عبدون",
  phone: "0790000000",
  phoneDisplay: "079 0000 000",
  phoneFormatted: "+962 79 0000 000",
  whatsapp: "962790000000",
  email: "info@smadental.jo",
  hoursWeekdays: "السبت - الخميس: 9:00 صباحاً - 8:00 مساءً",
  hoursFriday: "الجمعة: مغلق",
  emergencyPhone: "0791111111",
  nearbyLandmarks: "قريب من دوار عبدون، مجمع بنك الإسكان، مطعم جذور",
  parkingAvailable: true,
  accessibilityFeatures: "مصعد لكبار السن، مدخل كراسي متحركة، مواقف خاصة",
  ratingValue: "4.9",
  reviewCount: "127",
  yearEstablished: "2008",
  licenseNumber: "SMA-2008-JO-001",
};
