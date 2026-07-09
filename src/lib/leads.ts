import { promises as fs } from "fs";
import path from "path";
import {
  OCCUPANCY_OPTIONS,
  PROPERTY_CONDITIONS,
  REASONS_FOR_SELLING,
  TIMELINE_OPTIONS,
} from "./constants";

export type LeadSubmission = {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  city: string;
  propertyCondition: string;
  occupied: string;
  estimatedMortgageBalance: string;
  reasonForSelling: string;
  timeline: string;
  notes: string;
  sourcePage?: string;
};

export type LeadFormInput = Omit<LeadSubmission, "id" | "createdAt">;

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

function isOneOf(value: string, options: readonly string[]) {
  return options.includes(value);
}

export function validateLeadInput(body: unknown): {
  data?: LeadFormInput;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request body." };
  }

  const input = body as Record<string, unknown>;

  const requiredStringFields = [
    "fullName",
    "phone",
    "email",
    "propertyAddress",
    "city",
    "propertyCondition",
    "occupied",
    "reasonForSelling",
    "timeline",
  ] as const;

  for (const field of requiredStringFields) {
    const value = input[field];
    if (typeof value !== "string" || value.trim().length === 0) {
      return { error: `Please provide a valid ${field}.` };
    }
  }

  const email = String(input.email).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please provide a valid email address." };
  }

  const phone = String(input.phone).trim();
  if (phone.replace(/\D/g, "").length < 10) {
    return { error: "Please provide a valid phone number." };
  }

  const propertyCondition = String(input.propertyCondition).trim();
  if (!isOneOf(propertyCondition, PROPERTY_CONDITIONS)) {
    return { error: "Please select a valid property condition." };
  }

  const occupied = String(input.occupied).trim();
  if (!isOneOf(occupied, OCCUPANCY_OPTIONS)) {
    return { error: "Please select a valid occupancy option." };
  }

  const reasonForSelling = String(input.reasonForSelling).trim();
  if (!isOneOf(reasonForSelling, REASONS_FOR_SELLING)) {
    return { error: "Please select a valid reason for selling." };
  }

  const timeline = String(input.timeline).trim();
  if (!isOneOf(timeline, TIMELINE_OPTIONS)) {
    return { error: "Please select a valid timeline." };
  }

  return {
    data: {
      fullName: String(input.fullName).trim(),
      phone,
      email,
      propertyAddress: String(input.propertyAddress).trim(),
      city: String(input.city).trim(),
      propertyCondition,
      occupied,
      estimatedMortgageBalance:
        typeof input.estimatedMortgageBalance === "string"
          ? input.estimatedMortgageBalance.trim()
          : "",
      reasonForSelling,
      timeline,
      notes: typeof input.notes === "string" ? input.notes.trim() : "",
      sourcePage:
        typeof input.sourcePage === "string" ? input.sourcePage.trim() : "",
    },
  };
}

async function ensureLeadsFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LEADS_FILE);
  } catch {
    await fs.writeFile(LEADS_FILE, "[]", "utf8");
  }
}

export async function saveLead(input: LeadFormInput): Promise<LeadSubmission> {
  await ensureLeadsFile();

  const raw = await fs.readFile(LEADS_FILE, "utf8");
  let leads: LeadSubmission[] = [];

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      leads = parsed;
    }
  } catch {
    leads = [];
  }

  const lead: LeadSubmission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };

  leads.push(lead);
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf8");

  // Placeholder for future email delivery integration.
  console.info(
    `[lead] Saved submission ${lead.id}. Email placeholder: notify ${process.env.LEAD_NOTIFY_EMAIL ?? "hello@floridahomepath.com"}`,
  );

  return lead;
}
