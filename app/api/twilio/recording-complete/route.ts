import { NextResponse } from "next/server";
import twilio from "twilio";

export async function POST(req: Request) {
  const formData = await req.formData();

  const recordingUrl = formData.get("RecordingUrl");
  const from = formData.get("From");

  console.log("録音URL:", recordingUrl);
  console.log("発信者:", from);

  const VoiceResponse = twilio.twiml.VoiceResponse;
  const response = new VoiceResponse();

  response.say(
    { language: "ja-JP", voice: "alice" },
    "録音を受け付けました。ありがとうございました。"
  );

  response.hangup();

  return new NextResponse(response.toString(), {
    headers: { "Content-Type": "text/xml" },
  });
}