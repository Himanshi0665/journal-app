import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
      const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
    const audioBuffer = await request.arrayBuffer();
    const audioBase64 = Buffer.from(audioBuffer).toString("base64");

  const result = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: "audio/webm",
              data: audioBase64,
            },
          },
          {
            text: "Transcribe this audio. Return only the spoken text.",
          },
        ],
      },
    ],
  });

  return NextResponse.json({
    transcript: result.text,
  });
}
