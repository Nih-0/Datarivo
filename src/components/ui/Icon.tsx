import {
  Database, Target, BrainCircuit, TrendingUp, Sparkles, LineChart, Car, Landmark, HardHat, GraduationCap,
  UtensilsCrossed, HeartPulse, Factory, Fuel, Pill, Building2, ShoppingBag, Plane, MailCheck, Calculator, Shuffle, Server, ShieldCheck, Circle, type LucideProps,
} from "lucide-react";

const MAP = {
  Database, Target, BrainCircuit, TrendingUp, Sparkles, LineChart, Car, Landmark, HardHat, GraduationCap,
  UtensilsCrossed, HeartPulse, Factory, Fuel, Pill, Building2, ShoppingBag, Plane, MailCheck, Calculator, Shuffle, Server, ShieldCheck,
} as const;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = (MAP as Record<string, typeof Circle>)[name] ?? Circle;
  return <C {...props} />;
}
