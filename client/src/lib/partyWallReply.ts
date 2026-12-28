/**
 * Reply letter for someone who has received a party wall notice. Pure functions only, so the page and the tests share them.
 * Rules follow sections 1, 4, 5, 6 and 10 of the Party Wall etc. Act 1996 (England and Wales) and the GOV.UK booklet.
 * Nothing entered is sent or saved.
 */
import { addDays, addMonths, blank, formatLongDate, parseDateInput, replyDeadline } from "./partyWall";

export type ReplyTypeId = "party-structure" | "adjacent-excavation" | "wall-own-land" | "wall-astride";
export type ReplyAnswer = "consent" | "consent-requests" | "agreed-surveyor" | "own-surveyor";

export type ReplyType = { id: ReplyTypeId; label: string; name: string; hint: string; silence: string };

const disputeSilence = "a dispute is treated as having arisen, and surveyors are appointed to settle how the work is done. If you do not appoint one when asked, your neighbour can appoint one for you.";

export const replyTypes: ReplyType[] = [
  { id: "party-structure", label: "Work to the shared wall", name: "party structure notice (section 3)", hint: "The notice mentions section 2 or 3, or a \"party structure notice\". Often steel beams for a loft, or removing a chimney breast.", silence: disputeSilence },
  { id: "adjacent-excavation", label: "Digging near your building", name: "notice of adjacent excavation (section 6)", hint: "The notice mentions section 6, or digging within 3 or 6 metres. Often foundations for an extension.", silence: disputeSilence },
  { id: "wall-own-land", label: "A new wall up to the boundary, on their land", name: "line of junction notice (section 1)", hint: "The notice mentions section 1 and says the wall will be wholly on their own land.", silence: "they can start once the one month notice has passed. They do not need your consent, but you can object, and a dispute goes to surveyors." },
  { id: "wall-astride", label: "A new wall across the boundary, partly on your land", name: "line of junction notice (section 1)", hint: "The notice mentions section 1 and asks to build a shared wall astride the boundary line.", silence: "they must build the wall wholly on their own land, at their own cost." },
];

export const replyAnswers: Array<{ id: ReplyAnswer; label: string; hint: string }> = [
  { id: "consent", label: "Agree to the work", hint: "No surveyors are needed. Your neighbour must still put right or pay for damage the work causes." },
  { id: "consent-requests", label: "Agree, and make some requests", hint: "For example a photo record before work starts, or agreed working hours." },
  { id: "agreed-surveyor", label: "Do not agree, and share one surveyor", hint: "One independent surveyor acts for both of you and sets the terms." },
  { id: "own-surveyor", label: "Do not agree, and use my own surveyor", hint: "You and your neighbour each appoint a surveyor. Your neighbour normally pays reasonable fees." },
];

export const replyRequests = [
  { id: "condition", label: "Photo record of my property before work starts", text: "Before work starts, please arrange a written and photographic record of the condition of my/our property, and give me/us a copy." },
  { id: "damage", label: "Damage put right", text: "Please confirm in writing that you will put right, or pay for, any damage the work causes to my/our property." },
  { id: "hours", label: "Agreed working hours for noisy work", text: "Please agree the hours for noisy work with me/us before you start." },
  { id: "access", label: "14 days' notice before coming onto my land", text: "Please give me/us at least 14 days' written notice if you or your builder need to come onto my/our land, except in an emergency." },
  { id: "contact", label: "Builder's contact details and insurance", text: "Please send me/us your builder's name, contact details and proof of public liability insurance before work starts." },
] as const;

export type ReplyRequestId = (typeof replyRequests)[number]["id"];

export type ReplyInput = {
  types: ReplyTypeId[];
  answer: ReplyAnswer | "";
  requests: ReplyRequestId[];
  otherRequests: string;
  objection: string;
  surveyor: string;
  yourNames: string;
  yourAddress: string;
  ownerNames: string;
  ownerAddress: string;
  noticeDate: string;
  receivedDate: string;
};

export const emptyReplyInput: ReplyInput = {
  types: [], answer: "", requests: [], otherRequests: "", objection: "", surveyor: "",
  yourNames: "", yourAddress: "", ownerNames: "", ownerAddress: "", noticeDate: "", receivedDate: "",
};

export const isRefusal = (answer: ReplyInput["answer"]) => answer === "agreed-surveyor" || answer === "own-surveyor";
/** Refusing a wall across the boundary does not lead to surveyors: the wall simply moves onto the builder's own land. */
export const mayNeedSurveyor = (types: ReplyTypeId[]) => types.some((id) => id !== "wall-astride");

/** The 14 days begin with the day of service. Only a party structure notice can be answered with a counter-notice, within one month. */
export function replyDates(input: ReplyInput) {
  const received = parseDateInput(input.receivedDate);
  if (!received || !input.types.length) return undefined;
  return {
    received,
    replyBy: replyDeadline(received),
    counterNoticeBy: input.types.includes("party-structure") ? addDays(addMonths(received, 1), -1) : undefined,
  };
}

export function replyProblems(input: ReplyInput) {
  const problems: string[] = [];
  if (!input.types.length) problems.push("Choose what the notice is about.");
  if (!input.answer) problems.push("Choose your answer.");
  if (!input.yourNames.trim() || !input.yourAddress.trim()) problems.push("Add your name and address.");
  if (!input.ownerNames.trim() || !input.ownerAddress.trim()) problems.push("Add the name and address of the neighbour doing the work.");
  if (!parseDateInput(input.noticeDate)) problems.push("Add the date written on the notice.");
  if (!parseDateInput(input.receivedDate)) problems.push("Add the date the notice reached you.");
  if (input.answer === "consent-requests" && !input.requests.length && !input.otherRequests.trim()) problems.push("Choose or write at least one request.");
  if (isRefusal(input.answer) && mayNeedSurveyor(input.types) && !input.surveyor.trim()) problems.push("Add the surveyor's name and address. You cannot act as the surveyor yourself.");
  return problems;
}

function answerFor(id: ReplyTypeId, refused: boolean, objection: string) {
  const because = objection.trim() ? ` My/our reason is: ${objection.trim().replace(/[.\s]+$/, "")}.` : "";
  if (id === "wall-own-land") return refused ? `I/we object to the wall described in the notice, and a dispute has arisen under section 1 of the Act.${because}` : "I/we have no objection to the wall described in the notice.";
  if (id === "wall-astride") return refused ? `I/we do not consent to a wall across the boundary. Under section 1(4) of the Act, any wall must be built at your own expense and wholly on your own land.${because}` : "I/we consent to the wall described in the notice being built across the boundary.";
  return refused ? `I/we do not consent to the work described in the notice.${because}` : "I/we consent to the work described in the notice.";
}

/** The reply letter in plain text, or an empty string until a notice and an answer are chosen. */
export function buildReply(input: ReplyInput) {
  if (!input.types.length || !input.answer) return "";
  const chosen = replyTypes.filter((type) => input.types.includes(type.id));
  const refused = isRefusal(input.answer);
  const noticeDate = parseDateInput(input.noticeDate);
  const received = parseDateInput(input.receivedDate);
  const answers = chosen.map((type) => (chosen.length > 1 ? `${type.label}, ${type.name}: ` : "") + answerFor(type.id, refused, input.objection));
  const surveyor = blank(input.surveyor, "surveyor's name and address");
  const requests = input.answer === "consent-requests"
    ? [...replyRequests.filter((request) => input.requests.includes(request.id)).map((request) => request.text), ...input.otherRequests.split("\n").map((line) => line.trim()).filter(Boolean)]
    : [];

  return [
    "REPLY TO PARTY WALL NOTICE",
    "Party Wall etc. Act 1996",
    "",
    `To: ${blank(input.ownerNames, "name(s) of the neighbour doing the work")}`,
    `Of: ${blank(input.ownerAddress, "their address")}`,
    "",
    `I/we, ${blank(input.yourNames, "your full name(s)")}, of ${blank(input.yourAddress, "your address")}, received your ${Array.from(new Set(chosen.map((type) => type.name))).join(" and ")} dated ${noticeDate ? formatLongDate(noticeDate) : "[date on the notice]"} on ${received ? formatLongDate(received) : "[date received]"}.`,
    "",
    ...answers.flatMap((answer) => [answer, ""]),
    ...(refused && mayNeedSurveyor(input.types) ? [
      input.answer === "agreed-surveyor"
        ? `I/we agree to one surveyor acting for both of us under section 10 of the Act, and propose ${surveyor}. Please confirm in writing that you agree.`
        : `I/we appoint ${surveyor} as my/our surveyor under section 10 of the Act. Please send me/us the name and address of your surveyor.`,
      "",
    ] : []),
    ...(requests.length ? ["I/we also ask for the following:", ...requests.map((request, index) => `${index + 1}. ${request}`), ""] : []),
    ...(refused ? [] : ["This reply does not affect my/our right to compensation for loss or damage caused by the work.", ""]),
    "Signed: ____________________________",
    `Name(s): ${blank(input.yourNames, "your full name(s)")}`,
    "Date: ______________",
  ].join("\n");
}
