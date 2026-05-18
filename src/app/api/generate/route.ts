import OpenAI from "openai";
import { NextResponse } from "next/server";
const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
  });

export async function POST(req: Request) {
  const body = await req.json();

  const { destination, days, travelers, budget, travelStyle } = body;
  
  const prompt = `
Create a personalized travel itinerary.

Destination: ${destination}
Number of Days: ${days}
Budget: ${budget}
Travel Style: ${travelStyle}
Number of Travelers: ${travelers}

Adjust accommodations, transportation, pacing, and activities appropriately for the group size.

Rules:
- Create exactly ${days} days.
- Keep descriptions concise and readable.
- Focus on practical travel planning.
- Avoid markdown symbols like ** or bullet points.
- Do not include introductions or conclusions.
- Each day should contain 1 short title and 1 short description.

First provide a short travel summary.

Then provide itinerary days.

Format EXACTLY like this:

SUMMARY|your summary here

Day X: Title|Description
`;

  const completion = await openai.chat.completions.create({
    model: "llama-3.1-8b-instant",
  
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });
  
  const text =
    completion.choices[0].message.content || "";
    const cleanedText = text
    .replace(/\*\*/g, "")
    .replace(/^\-\s/gm, "");


    const lines = cleanedText
    .split("\n")
    .filter((line) => line.trim() !== "");
  
  const summaryLine =
    lines.find((line) => line.startsWith("SUMMARY|")) || "";
  
  const summary = summaryLine.replace("SUMMARY|", "");
  
  const itinerary = lines.filter(
    (line) => !line.startsWith("SUMMARY|")
  );

  return NextResponse.json({
    summary,
    itinerary,
  });
}