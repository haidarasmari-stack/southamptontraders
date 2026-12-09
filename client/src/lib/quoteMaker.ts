/**
 * Quote and invoice maker for tradespeople. Pure functions for totals and formatting; the page keeps
 * everything in memory and prints it. Amounts are worked in pence to avoid rounding drift.
 */

export type DocKind = "quote" | "invoice";
export type VatRate = 0 | 5 | 20;

export type LineItem = { id: number; description: string; quantity: number; unitPrice: number };

export type QuoteInput = {
  kind: DocKind;
  number: string;
  date: string;
  /** Quote: valid until. Invoice: payment due. */
  untilDate: string;
  businessName: string;
  businessDetails: string;
  vatNumber: string;
  customerName: string;
  customerAddress: string;
  jobAddress: string;
  items: LineItem[];
  vatRate: VatRate;
  depositPercent: number;
  notes: string;
  paymentDetails: string;
};

export const vatRates: Array<{ rate: VatRate; label: string }> = [
  { rate: 0, label: "No VAT (not VAT registered)" },
  { rate: 20, label: "20% standard rate" },
  { rate: 5, label: "5% reduced rate" },
];

export function defaultQuoteInput(kind: DocKind = "quote"): QuoteInput {
  return {
    kind,
    number: kind === "quote" ? "Q-001" : "INV-001",
    date: "",
    untilDate: "",
    businessName: "",
    businessDetails: "",
    vatNumber: "",
    customerName: "",
    customerAddress: "",
    jobAddress: "",
    items: [
      { id: 1, description: "Labour", quantity: 1, unitPrice: 0 },
      { id: 2, description: "Materials", quantity: 1, unitPrice: 0 },
    ],
    vatRate: 0,
    depositPercent: 0,
    notes: "",
    paymentDetails: "",
  };
}

const pence = (pounds: number) => Math.round((Number.isFinite(pounds) ? pounds : 0) * 100);

export function lineTotal(item: Pick<LineItem, "quantity" | "unitPrice">) {
  const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
  return Math.round(quantity * pence(item.unitPrice)) / 100;
}

export type Totals = { subtotal: number; vat: number; total: number; deposit: number; balance: number };

export function quoteTotals(input: Pick<QuoteInput, "items" | "vatRate" | "depositPercent">): Totals {
  const subtotalPence = input.items.reduce((sum, item) => sum + pence(lineTotal(item)), 0);
  const vatPence = Math.round((subtotalPence * input.vatRate) / 100);
  const totalPence = subtotalPence + vatPence;
  const depositShare = Math.min(Math.max(Number.isFinite(input.depositPercent) ? input.depositPercent : 0, 0), 100);
  const depositPence = Math.round((totalPence * depositShare) / 100);
  return { subtotal: subtotalPence / 100, vat: vatPence / 100, total: totalPence / 100, deposit: depositPence / 100, balance: (totalPence - depositPence) / 100 };
}

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
export function formatGbp(amount: number) {
  return gbp.format(amount);
}

/** Next document number: "INV-009" becomes "INV-010"; anything without a trailing number gets "-2". */
export function nextNumber(current: string) {
  const match = /^(.*?)(\d+)$/.exec(current.trim());
  if (!match) return current.trim() ? `${current.trim()}-2` : "001";
  const next = String(Number(match[2]) + 1).padStart(match[2].length, "0");
  return `${match[1]}${next}`;
}

/** Plain-text version for pasting into an email or WhatsApp. */
export function quoteAsText(input: QuoteInput) {
  const totals = quoteTotals(input);
  const title = input.kind === "quote" ? "QUOTE" : "INVOICE";
  const lines = [
    `${title} ${input.number}`.trim(),
    input.businessName,
    input.businessDetails,
    input.vatNumber ? `VAT number: ${input.vatNumber}` : "",
    "",
    input.customerName ? `For: ${input.customerName}` : "",
    input.jobAddress ? `Job address: ${input.jobAddress}` : "",
    "",
    ...input.items.filter((item) => item.description.trim() || item.unitPrice).map((item) => `${item.description || "Item"}: ${item.quantity} × ${formatGbp(item.unitPrice)} = ${formatGbp(lineTotal(item))}`),
    "",
    `Subtotal: ${formatGbp(totals.subtotal)}`,
    input.vatRate ? `VAT at ${input.vatRate}%: ${formatGbp(totals.vat)}` : "",
    `Total: ${formatGbp(totals.total)}`,
    totals.deposit ? `Deposit (${input.depositPercent}%): ${formatGbp(totals.deposit)}` : "",
    totals.deposit ? `Balance: ${formatGbp(totals.balance)}` : "",
    input.notes ? `\n${input.notes}` : "",
    input.kind === "invoice" && input.paymentDetails ? `\nPayment details:\n${input.paymentDetails}` : "",
  ];
  return lines.filter((line, index, all) => !(line === "" && (index === 0 || all[index - 1] === ""))).join("\n").trim();
}
