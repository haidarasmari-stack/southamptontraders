/**
 * Party wall notice generator. Pure functions only, so the page and the tests share them.
 * Notice periods and contents follow the Party Wall etc. Act 1996 (England and Wales) and the
 * GOV.UK explanatory booklet. Nothing entered is sent or saved.
 */

export type NoticeTypeId = "party-structure" | "line-of-junction" | "adjacent-excavation";

export type NoticeType = {
  id: NoticeTypeId;
  label: string;
  section: string;
  months: 1 | 2;
  hint: string;
  heading: string;
};

export const noticeTypes: NoticeType[] = [
  {
    id: "party-structure",
    label: "Work to a shared (party) wall",
    section: "section 3",
    months: 2,
    hint: "Cutting in steel beams for a loft conversion, removing a chimney breast on the shared wall, raising or underpinning it.",
    heading: "Party structure notice",
  },
  {
    id: "line-of-junction",
    label: "A new wall on or up to the boundary",
    section: "section 1",
    months: 1,
    hint: "For example the side wall of a rear or side-return extension built right up to the boundary line.",
    heading: "Line of junction notice",
  },
  {
    id: "adjacent-excavation",
    label: "Digging foundations near a neighbour's building",
    section: "section 6",
    months: 1,
    hint: "Within 3 m of their building and deeper than its foundations, or within 6 m in some cases. Most extensions next to a house.",
    heading: "Notice of adjacent excavation",
  },
];

export function getNoticeType(id: string) {
  return noticeTypes.find((type) => type.id === id);
}

/** Parse a yyyy-mm-dd date from an <input type="date"> as a local date, or undefined if invalid. */
export function parseDateInput(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.getMonth() === Number(match[2]) - 1 ? date : undefined;
}

export function toDateInput(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Add calendar months, keeping to the last day of a shorter month (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(date: Date, months: number) {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
}

export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** The longest notice period among the chosen notices (2 months if any work is to a shared wall). */
export function noticeMonths(types: NoticeTypeId[]) {
  return types.reduce((longest, id) => Math.max(longest, getNoticeType(id)?.months ?? 0), 0);
}

/**
 * Notices where silence for 14 days counts as a dispute (sections 5 and 6(7) of the Act). A section 1 notice for a wall
 * built wholly on the owner's own land needs no consent, so silence does not stop it or start a dispute.
 */
export function needsConsent(id: NoticeTypeId) {
  return id !== "line-of-junction";
}

export type Timeline = { serve: Date; replyBy: Date; earliestStart: Date; lapses: Date };

/** Last day of the 14-day reply period, which begins with the day the notice is served. */
export function replyDeadline(served: Date) {
  return addDays(served, 13);
}

/**
 * Key dates once notice is served: the 14-day reply window, the end of the notice period, and when the notice lapses if work has not started (one year).
 */
export function noticeTimeline(serve: Date, types: NoticeTypeId[]): Timeline | undefined {
  const months = noticeMonths(types);
  if (!months) return undefined;
  return { serve, replyBy: replyDeadline(serve), earliestStart: addMonths(serve, months), lapses: addMonths(serve, 12) };
}

export function formatLongDate(date: Date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export type NoticeInput = {
  types: NoticeTypeId[];
  ownerNames: string;
  ownerAddress: string;
  ownerContact: string;
  worksAddress: string;
  neighbourNames: string;
  neighbourAddress: string;
  workDescription: string;
  serveDate: string;
  startDate: string;
  excavationDepth: string;
  underpin: boolean;
  drawingsEnclosed: boolean;
};

export const emptyNoticeInput: NoticeInput = {
  types: [],
  ownerNames: "",
  ownerAddress: "",
  ownerContact: "",
  worksAddress: "",
  neighbourNames: "",
  neighbourAddress: "",
  workDescription: "",
  serveDate: "",
  startDate: "",
  excavationDepth: "",
  underpin: false,
  drawingsEnclosed: true,
};

export const blank = (value: string, placeholder: string) => value.trim() || `[${placeholder}]`;

/** Problems a user should fix before serving the notice. An empty list means the notice is complete. */
export function noticeProblems(input: NoticeInput) {
  const problems: string[] = [];
  if (!input.types.length) problems.push("Choose at least one type of work.");
  if (!input.ownerNames.trim()) problems.push("Add your name (every owner of your property).");
  if (!input.ownerAddress.trim()) problems.push("Add your address.");
  if (!input.neighbourNames.trim()) problems.push("Add the neighbour's name (every owner, including leaseholders with over a year left).");
  if (!input.neighbourAddress.trim()) problems.push("Add the neighbour's address.");
  if (!input.workDescription.trim()) problems.push("Describe the work.");
  const serve = parseDateInput(input.serveDate);
  const start = parseDateInput(input.startDate);
  if (!serve) problems.push("Add the date you will serve the notice.");
  if (!start) problems.push("Add the date work will start.");
  if (serve && start) {
    const timeline = noticeTimeline(serve, input.types);
    if (timeline && start < timeline.earliestStart) {
      problems.push(`The start date is too early. Without your neighbour's written agreement, work cannot start before ${formatLongDate(timeline.earliestStart)}.`);
    }
  }
  if (input.types.includes("adjacent-excavation") && !input.excavationDepth.trim()) problems.push("Give the planned depth of the foundations for the excavation notice.");
  if (input.types.includes("adjacent-excavation") && !input.drawingsEnclosed) problems.push("Enclose plans and sections. The Act requires them with an excavation notice.");
  return problems;
}

/** One notice letter per chosen type, in plain text ready to print, sign and serve. */
export function buildNotices(input: NoticeInput): Array<{ id: NoticeTypeId; title: string; text: string }> {
  const serve = parseDateInput(input.serveDate);
  const start = parseDateInput(input.startDate);
  const serveText = serve ? formatLongDate(serve) : "[date served]";
  const startText = start ? formatLongDate(start) : "[start date]";
  const works = input.worksAddress.trim() || input.ownerAddress.trim();
  const contact = input.ownerContact.trim() ? `You can contact me on ${input.ownerContact.trim()}.` : "";

  return noticeTypes.filter((type) => input.types.includes(type.id)).map((type) => {
    let particulars = "";
    const drawings = !input.drawingsEnclosed ? "" : type.id === "adjacent-excavation"
      ? "Plans and sections showing the site and depth of the excavation, and the site of the proposed building, are enclosed."
      : "Drawings showing the proposed work are enclosed.";
    const reply = needsConsent(type.id)
      ? "Please reply in writing within 14 days, counting the day this notice is served as day one. You can use the acknowledgement enclosed. If you do not reply in that time, a dispute is treated as having arisen, and surveyors will need to be appointed under section 10 of the Act. If that happens, I/we would propose to appoint [surveyor's name and address, or \"an agreed surveyor acceptable to us both\"]."
      : "I/we do not need your consent to build a wall wholly on my/our own land, but I/we would like to settle any concerns before work begins. If you object to the wall, please tell me/us in writing, within 14 days if you can. You can use the acknowledgement enclosed. Any dispute about the wall is settled by surveyors under section 10 of the Act.";
    if (type.id === "party-structure") {
      particulars = [
        `I/we intend to carry out the following work to the party wall or party structure between our properties: ${blank(input.workDescription, "description of the work")}.`,
        "This work falls under section 2 of the Act.",
      ].join(" ");
    } else if (type.id === "line-of-junction") {
      particulars = [
        `I/we intend to build a new wall on my/our land, up to the line of junction (the boundary) between our properties, as part of the following work: ${blank(input.workDescription, "description of the work")}.`,
        "The wall will be built wholly on my/our land.",
      ].join(" ");
    } else {
      particulars = [
        `I/we intend to excavate for foundations within 3 metres (or within 6 metres, as described in section 6 of the Act) of your building or structure, as part of the following work: ${blank(input.workDescription, "description of the work")}.`,
        `The excavation is planned to reach a depth of about ${blank(input.excavationDepth, "depth")} below ground level.`,
        input.underpin ? "I/we propose to underpin or otherwise strengthen or safeguard the foundations of your building as part of this work." : "I/we do not currently propose to underpin your building's foundations.",
      ].join(" ");
    }

    const text = [
      type.heading.toUpperCase(),
      `Party Wall etc. Act 1996, ${type.section}`,
      "",
      `To: ${blank(input.neighbourNames, "neighbour's full name(s)")}`,
      `Of: ${blank(input.neighbourAddress, "neighbour's address")}`,
      "",
      `I/we, ${blank(input.ownerNames, "your full name(s)")}, of ${blank(input.ownerAddress, "your address")}, as owner(s) of ${blank(works, "the property where the work is done")}, which adjoins your premises, give you notice under ${type.section} of the Party Wall etc. Act 1996.`,
      "",
      particulars,
      drawings,
      "",
      `It is intended that work will begin on or after ${startText}, which is at least ${type.months === 2 ? "two months" : "one month"} after this notice is served, unless you agree in writing to an earlier start.`,
      "",
      reply,
      contact,
      "",
      `Signed: ____________________________`,
      `Name(s): ${blank(input.ownerNames, "your full name(s)")}`,
      `Date served: ${serveText}`,
    ].filter((line, index, lines) => !(line === "" && lines[index - 1] === "")).join("\n");

    return { id: type.id, title: type.heading, text };
  });
}

/** Reply slip the neighbour signs and returns, with separate choices where a notice does not need consent. */
export function buildAcknowledgement(input: NoticeInput) {
  const serve = parseDateInput(input.serveDate);
  const chosen = noticeTypes.filter((type) => input.types.includes(type.id));
  const name = (type: NoticeType) => `${type.heading.toLowerCase()} (${type.section})`;
  const consentNotices = chosen.filter((type) => needsConsent(type.id)).map(name);
  const wallNotices = chosen.filter((type) => !needsConsent(type.id)).map(name);
  const consentChoices = [
    wallNotices.length ? `For the ${consentNotices.join(" and the ")}, tick one:` : "Tick one:",
    "[ ] I/we consent to the work described in the notice.",
    "[ ] I/we do not consent, and I/we agree to the appointment of the agreed surveyor named in the notice.",
    "[ ] I/we do not consent, and appoint our own surveyor: ______________________________",
    "",
  ];
  const wallChoices = [
    consentNotices.length ? `For the ${wallNotices.join(" and the ")}, tick one:` : "Tick one:",
    "[ ] I/we have no objection to the wall described in the notice.",
    "[ ] I/we object to the wall described in the notice, because: ______________________________",
    "",
  ];
  return [
    "ACKNOWLEDGEMENT OF NOTICE",
    "Party Wall etc. Act 1996",
    "",
    `To: ${blank(input.ownerNames, "your full name(s)")}, ${blank(input.ownerAddress, "your address")}`,
    "",
    `I/we, ${blank(input.neighbourNames, "neighbour's full name(s)")}, of ${blank(input.neighbourAddress, "neighbour's address")}, acknowledge receipt of your ${chosen.length ? chosen.map(name).join(" and ") : "notice"} dated ${serve ? formatLongDate(serve) : "[date served]"}.`,
    "",
    ...(consentNotices.length || !wallNotices.length ? consentChoices : []),
    ...(wallNotices.length ? wallChoices : []),
    "Signed: ____________________________",
    "Date: ______________",
  ].join("\n");
}

export type FollowUpInput = { date: string; surveyor: string; surveyorRole: "own" | "agreed" };

export const emptyFollowUp: FollowUpInput = { date: "", surveyor: "", surveyorRole: "agreed" };

/** Dates for the follow-up: the first day it can be sent, and the last of the 10 days, which begin with the day it is served. */
export function followUpDates(input: NoticeInput, followUp: FollowUpInput) {
  const served = parseDateInput(input.serveDate);
  const sent = parseDateInput(followUp.date);
  return {
    earliest: served && addDays(replyDeadline(served), 1),
    appointBy: sent && addDays(sent, 9),
  };
}

export function followUpProblems(input: NoticeInput, followUp: FollowUpInput) {
  const problems: string[] = [];
  if (!input.ownerNames.trim() || !input.ownerAddress.trim()) problems.push("Add your name and address in step 3.");
  if (!input.neighbourNames.trim() || !input.neighbourAddress.trim()) problems.push("Add your neighbour's name and address in step 4.");
  if (!parseDateInput(input.serveDate)) problems.push("Add the date you served the notice in step 5.");
  const sent = parseDateInput(followUp.date);
  const { earliest } = followUpDates(input, followUp);
  if (!sent) problems.push("Add the date you will send this letter.");
  else if (earliest && sent < earliest) problems.push(`Wait until the 14 days have passed. The first day you can send this letter is ${formatLongDate(earliest)}.`);
  if (!followUp.surveyor.trim()) problems.push("Add the surveyor's name and address. You cannot act as the surveyor yourself.");
  return problems;
}

/** Request under section 10(4) asking a neighbour who has not replied to appoint a surveyor. Empty when no notice needs consent. */
export function buildFollowUp(input: NoticeInput, followUp: FollowUpInput) {
  const chosen = noticeTypes.filter((type) => input.types.includes(type.id) && needsConsent(type.id));
  if (!chosen.length) return "";
  const served = parseDateInput(input.serveDate);
  const sent = parseDateInput(followUp.date);
  const { appointBy } = followUpDates(input, followUp);
  const works = input.worksAddress.trim() || input.ownerAddress.trim();
  const surveyor = blank(followUp.surveyor, "surveyor's name and address");
  return [
    "REQUEST TO APPOINT A SURVEYOR",
    "Party Wall etc. Act 1996, section 10(4)",
    "",
    `To: ${blank(input.neighbourNames, "neighbour's full name(s)")}`,
    `Of: ${blank(input.neighbourAddress, "neighbour's address")}`,
    "",
    `On ${served ? formatLongDate(served) : "[date served]"} I/we served you with a ${chosen.map((type) => `${type.heading.toLowerCase()} (${type.section})`).join(" and a ")} about work at ${blank(works, "the property where the work is done")}.`,
    "",
    "I/we have not received your written consent within 14 days, so under the Act a dispute is treated as having arisen between us. This does not mean we have fallen out. It means that surveyors must settle how the work is done.",
    "",
    followUp.surveyorRole === "agreed"
      ? `I/we propose that ${surveyor} acts as the agreed surveyor for both of us. If you agree, please confirm this in writing. If you prefer, you can appoint your own surveyor instead.`
      : `I/we have appointed ${surveyor} as my/our surveyor. Please appoint a surveyor to act for you and send me/us their name and address in writing.`,
    "",
    `Please do this within 10 days, counting the day this letter is served as day one. That means by ${appointBy ? formatLongDate(appointBy) : "[date]"} if it is served on the date below. If you do not, I/we may appoint a surveyor on your behalf under section 10(4) of the Act.`,
    ...(input.ownerContact.trim() ? ["", `You can contact me on ${input.ownerContact.trim()}.`] : []),
    "",
    "Signed: ____________________________",
    `Name(s): ${blank(input.ownerNames, "your full name(s)")}`,
    `Date served: ${sent ? formatLongDate(sent) : "[date]"}`,
  ].join("\n");
}
