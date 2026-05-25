import { NextResponse } from "next/server";

import { shopPhoneDisplay, whatsappLink } from "@/components/phone-shop/content";

type QuotePayload = {
  issue?: string;
  message?: string;
  model?: string;
  name?: string;
  phone?: string;
};

const trimField = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export async function POST(request: Request) {
  let payload: QuotePayload;

  try {
    payload = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { message: "The quote request payload could not be read." },
      { status: 400 },
    );
  }

  const name = trimField(payload.name);
  const phone = trimField(payload.phone);
  const model = trimField(payload.model);
  const issue = trimField(payload.issue);
  const message = trimField(payload.message);

  if (!name || !phone || !model || !issue) {
    return NextResponse.json(
      { message: "Please fill in your name, phone number, device model, and repair issue." },
      { status: 400 },
    );
  }

  const repairSummary = [
    "Hi The Phoneshop Lisburn, I'd like a repair quote.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Device model: ${model}`,
    `Issue: ${issue}`,
    `Extra details: ${message || "None provided"}`,
  ].join("\n");

  const whatsappUrl = `${whatsappLink}?text=${encodeURIComponent(repairSummary)}`;

  return NextResponse.json({
    message: `Thanks ${name}, your quote request is ready to send to ${shopPhoneDisplay} on WhatsApp.`,
    whatsappUrl,
  });
}
