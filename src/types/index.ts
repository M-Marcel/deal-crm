import type { LucideIcon } from "lucide-react";

export type StageId =
  | "prospect"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export interface Deal {
  id: number;
  title: string;
  company: string;
  value: number;
  stage: StageId;
  date: string;
  contact: string;
}

export interface Stage {
  id: StageId;
  name: string;
  color: string;
  icon: LucideIcon;
}

export interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
}

export interface FormData {
  title: string;
  company: string;
  value: string;
  contact: string;
}

export interface DealFormData extends Omit<Deal, "id" | "stage" | "date"> {}

export interface Statistics {
  totalValue: number;
  wonValue: number;
  lostValue: number;
  totalDeals: number;
  conversionRate: number;
}
