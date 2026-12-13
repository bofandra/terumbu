import { convertDisplayAmount } from "@/lib/currency-display";
import { formatCurrency } from "@/lib/utils";
import type { DisplayCurrency } from "@/lib/user-preferences";
export function money(amount: number, unit: string, currency: DisplayCurrency) {
  const converted = convertDisplayAmount(amount, unit, currency);
  return converted === null ? formatCurrency(amount, unit) : formatCurrency(converted, currency);
}
