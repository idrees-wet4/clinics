export interface Service {
  id: number;
  icon: string;
  title: string;
  desc: string;
  image: string;
  badge?: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: "Stethoscope",
    title: "الطب العام",
    desc: "رعاية صحية شاملة واستشارات طبية عامة لكافة أفراد العائلة بأحدث الأساليب التشخيصية والمتابعة الوقائية المستمرة.",
    image: "/images/service-general.webp",
    badge: "شامل",
  },
  {
    id: 2,
    icon: "Baby",
    title: "طب الأطفال",
    desc: "رعاية طبية متكاملة لنمو وصحة أطفالكم من الولادة وحتى المراهقة مع أخصائيين ودودين لتجربة خالية من القلق.",
    image: "/images/service-pediatric.webp",
    badge: "رعاية فائقة",
  },
  {
    id: 3,
    icon: "Tooth",
    title: "طب الأسنان",
    desc: "أحدث علاجات وجراحة الأسنان، الزراعة، التجميل، والتقويم الشفاف باستخدام تقنيات رقمية تضمن أعلى درجات الدقة والراحة.",
    image: "/images/service-dental.webp",
    badge: "متميز",
  },
  {
    id: 4,
    icon: "Heart",
    title: "صحة المرأة",
    desc: "فحوصات دورية واستشارات طبية متخصصة ومتميزة لصحة المرأة في مختلف مراحل حياتها بإشراف أفضل الطبيبات الاستشارية.",
    image: "/images/service-women.webp",
  },
  {
    id: 5,
    icon: "Siren",
    title: "الطوارئ",
    desc: "قسم طوارئ مجهز بالكامل بأحدث الأجهزة للتعامل السريع والدقيق مع الحالات الحرجة والإصابات الطارئة على مدار 24 ساعة.",
    image: "/images/service-emergency.webp",
    badge: "24 ساعة",
  },
];

