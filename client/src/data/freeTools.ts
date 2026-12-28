/** Every free tool, in the order shown on the hub page. Used by the hub, navigation and tests. */
export type FreeTool = { path: string; name: string; summary: string; audience: "homeowners" | "trades"; source: string };

export const freeTools: FreeTool[] = [
  { path: "/extension-cost-calculator/", name: "Extension cost calculator", summary: "Rough 2026 price ranges for extensions and garage conversions in Southampton and Hampshire.", audience: "homeowners", source: "client/src/pages/ExtensionCostCalculator.tsx" },
  { path: "/loft-conversion-cost-calculator/", name: "Loft conversion cost calculator", summary: "What a roof-window or dormer loft conversion is likely to cost, with fees, VAT and contingency.", audience: "homeowners", source: "client/src/pages/ExtensionCostCalculator.tsx" },
  { path: "/planning-permission-checker/", name: "Planning permission checker", summary: "Answer a few questions to see whether your project is likely to need planning permission.", audience: "homeowners", source: "client/src/pages/PlanningPermissionChecker.tsx" },
  { path: "/party-wall-notice-generator/", name: "Party wall notice generator", summary: "Create a party wall notice and reply slip for your neighbour, with the right dates, ready to print.", audience: "homeowners", source: "client/src/pages/PartyWallNoticeGenerator.tsx" },
  { path: "/party-wall-notice-reply/", name: "Party wall notice reply letter", summary: "Received a party wall notice? Write your reply to agree or object, and see your deadline.", audience: "homeowners", source: "client/src/pages/PartyWallNoticeReply.tsx" },
  { path: "/project-brief/", name: "Project brief builder", summary: "Write one clear brief to send every builder, so their quotes are easy to compare.", audience: "homeowners", source: "client/src/pages/ProjectBrief.tsx" },
  { path: "/quote-and-invoice-maker/", name: "Quote and invoice maker", summary: "Make a professional quote or invoice with VAT and deposit, then print it or save it as a PDF.", audience: "trades", source: "client/src/pages/QuoteInvoiceMaker.tsx" },
  { path: "/google-search-preview-tool/", name: "Google search preview tool", summary: "Preview and score how your business looks in Google, with fixes to win more clicks.", audience: "trades", source: "client/src/pages/GoogleSearchPreviewTool.tsx" },
  { path: "/review-request-message-maker/", name: "Review request message maker", summary: "Write a text, WhatsApp or email asking customers for a Google review, and send it in one tap.", audience: "trades", source: "client/src/pages/ReviewRequestMaker.tsx" },
];
