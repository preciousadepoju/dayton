import {
  Wrench,
  ShieldCheck,
  Shield,
  FileText,
  Truck,
  Clock,
  Wallet,
  Search,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  wrench: Wrench,
  shield: Shield,
  "shield-check": ShieldCheck,
  file: FileText,
  truck: Truck,
  clock: Clock,
  wallet: Wallet,
  search: Search,
  clipboard: ClipboardCheck,
};

export default function Icon({
  name,
  className = "",
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = MAP[name] ?? Shield;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
