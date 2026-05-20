import {
  Stars,
  Smile,
  ScanLine,
  Microscope,
  HeartPulse,
  Crown,
  Stethoscope,
  Star,
  Heart,
  Dna,
  FlaskConical,
  DollarSign,
  Building2,
  ShieldCheck,
  Pill,
  Globe,
  ClipboardList,
  FileText,
  Landmark,
  Folder,
  Phone,
  Smartphone,
  MapPin,
  Clock3,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Mail,
  Car,
  Lock,
  BadgeCheck,
  TrendingUp,
  Menu,
  X,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Syringe,
  Baby,
  Siren,
  UserCircle,
  Accessibility,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Stars,
  Smile,
  ScanLine,
  Microscope,
  HeartPulse,
  Crown,
  Stethoscope,
  Star,
  Heart,
  Dna,
  FlaskConical,
  DollarSign,
  Building2,
  ShieldCheck,
  Pill,
  Globe,
  ClipboardList,
  FileText,
  Landmark,
  Folder,
  Phone,
  Smartphone,
  MapPin,
  Clock3,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Mail,
  Car,
  Lock,
  BadgeCheck,
  TrendingUp,
  Menu,
  X,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Syringe,
  Baby,
  Siren,
  UserCircle,
  Accessibility,
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

function ToothIcon({ className = "", size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4C8 4 6 2 4 2c0 4 1 8 2 10l.5 2c.5 1.5 2 2 3 2 1 0 2-1 2.5-2s.5-2 1-3c.5 1 1.5 2 2.5 2s2.5-.5 3-2l.5-2c1-2 2-6 2-10-2 0-4 2-8 2z" />
      <path d="M9 14c.5 1 1.5 2 2.5 2" />
    </svg>
  );
}

function SparklesIcon({ className = "", size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3c.5 3 2 5.5 4 7-2 1.5-3.5 4-4 7-.5-3-2-5.5-4-7 2-1.5 3.5-4 4-7z" />
      <path d="M19 8c.3 1.5 1 2.5 2 3-1 .5-1.7 1.5-2 3-.3-1.5-1-2.5-2-3 1-.5 1.7-1.5 2-3z" />
      <path d="M5 8c.3 1.5 1 2.5 2 3-1 .5-1.7 1.5-2 3-.3-1.5-1-2.5-2-3 1-.5 1.7-1.5 2-3z" />
    </svg>
  );
}

export default function Icon({ name, className = "", size = 20 }: IconProps) {
  if (name === "Tooth") return <ToothIcon className={className} size={size} />;
  if (name === "Sparkles") return <SparklesIcon className={className} size={size} />;

  const LucideIcon = iconMap[name];
  if (!LucideIcon) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  return <LucideIcon className={className} size={size} aria-hidden="true" />;
}
