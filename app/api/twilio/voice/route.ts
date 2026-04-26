import { NextResponse } from "next/server";
import twilio from "twilio";

export async function POST(req: Request) {
  const VoiceResponse = twilio.twiml.VoiceResponse;
  const response = new VoiceResponse();

  response.say(
    { language: "ja-JP", voice: "alice" },
    "この番号は防犯確認サービスです。お名前とご用件をお話しください。"
  );

  response.record({
    maxLength: 30,
    playBeep: true,
    action: "/api/twilio/recording-complete",
    method: "POST",
  });

  response.hangup();

  return new NextResponse(response.toString(), {
    headers: { "Content-Type": "text/xml" },
  });
}

export async function GET() {
  return new Response("Twilio voice route is alive");
}