"use client";

import Icon from "@/components/Icon";
import { clinicInfo } from "@/data/clinic";

const quickLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "خدماتنا", href: "#services" },
  { label: "قبل وبعد", href: "#gallery" },
  { label: "الأطباء", href: "#doctors" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "المقالات", href: "#blog" },
  { label: "احجز موعد", href: "#appointment" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 text-gray-400">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 md:grid-cols-4 md:text-right">
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
              <Icon name="Tooth" size={28} className="text-primary" />
              <span className="text-xl font-bold text-white">{clinicInfo.name}</span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-400">
              عيادة متخصصة في طب وتجميل الأسنان في عمان منذ عام 2008. نقدم أحدث الخدمات بأيدي نخبة من الاستشاريين.
            </p>
            <div className="flex justify-center gap-2 md:justify-start">
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-800 px-2.5 py-1 text-xs text-gray-400">
                <Icon name="BadgeCheck" size={10} className="text-primary" />
                ISO معتمدون
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-800 px-2.5 py-1 text-xs text-gray-400">
                <Icon name="BadgeCheck" size={10} className="text-primary" />
                مرخصة
              </span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">ساعات العمل</h4>
            <ul className="space-y-2 text-sm">
              <li className="inline-flex items-center gap-1">
                <Icon name="Clock3" size={14} className="text-primary" />
                {clinicInfo.hoursWeekdays}
              </li>
              <li className="text-red-400">
                <Icon name="Clock3" size={14} className="ml-1 inline" />
                {clinicInfo.hoursFriday}
              </li>
              <li className="mt-3">
                <span className="inline-flex items-center gap-1 text-amber-400">
                  <Icon name="Siren" size={14} />
                  طوارئ:
                </span>{" "}
                <a href={`tel:${clinicInfo.emergencyPhone}`} className="text-white transition hover:text-primary">
                  {clinicInfo.emergencyPhone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">معلومات الاتصال</h4>
            <ul className="space-y-3 text-sm">
              <li className="inline-flex items-center gap-1">
                <Icon name="MapPin" size={14} className="text-primary" />
                {clinicInfo.address}
              </li>
              <li className="inline-flex items-center gap-1">
                <Icon name="Phone" size={14} className="text-primary" />
                <a href={`tel:${clinicInfo.phone}`} className="transition hover:text-primary">
                  {clinicInfo.phoneDisplay}
                </a>
              </li>
              <li className="inline-flex items-center gap-1">
                <Icon name="Mail" size={14} className="text-primary" />
                <a href={`mailto:${clinicInfo.email}`} className="transition hover:text-primary">
                  {clinicInfo.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-1 text-gray-500">
                <Icon name="Car" size={14} />
                مواقف خاصة متوفرة
              </li>
              <li className="inline-flex items-center gap-1 text-gray-500">
                <Icon name="Heart" size={14} />
                مدخل لذوي الاحتياجات الخاصة
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
          <p className="mb-1">
            <Icon name="MapPin" size={12} className="ml-1 inline" />
            {clinicInfo.nearbyLandmarks}
          </p>
          <p className="text-gray-500">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} {clinicInfo.name} | رخصة رقم: {clinicInfo.licenseNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
