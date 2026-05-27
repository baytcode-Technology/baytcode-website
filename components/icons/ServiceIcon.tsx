import {
  Globe,
  Smartphone,
  Code2,
  Palette,
  Cloud,
  Plug,
  ShoppingCart,
  Briefcase,
  Users,
  Cpu,
  Zap,
  Layers,
  Sparkles,
  Headphones,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Code2,
  Palette,
  Cloud,
  Plug,
  ShoppingCart,
  Briefcase,
  Users,
  Cpu,
  Zap,
  Layers,
  Sparkles,
  HeadphonesIcon: Headphones,
};

type ServiceIconProps = {
  name: string;
  className?: string;
};

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  const Icon = iconMap[name] ?? Globe;
  return <Icon className={className} aria-hidden />;
}
