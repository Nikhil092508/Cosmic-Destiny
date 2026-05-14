import { NextRequest, NextResponse } from "next/server";
import { buildPrompt } from "@/lib/promptEngine";
import { generateFallbackAnalysis } from "@/lib/fallbackAnalysis";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.fullName || !body.gender || !body.birthDate || !body.birthCity || !body.birthCountry) {
      return NextResponse.json(
        { error: "Missing required fields: fullName, gender, birthDate, birthCity, birthCountry" },
        { status: 400 }
      );
    }

    if (!body.birthTime && !body.noExactTime) {
      return NextResponse.json(
        { error: "Either birthTime must be provided or noExactTime must be true" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // If OpenAI API key is available, use it
    if (apiKey && apiKey !== "your-api-key-here") {
      try {
        const prompt = buildPrompt(body);

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: `You are a master Vedic astrologer. Always respond with valid JSON only, no markdown formatting or code fences. You MUST generate all descriptive text and analysis strictly in ${body.language || 'English'}.`,
              },
              { role: "user", content: prompt },
            ],
            temperature: 0.8,
            max_tokens: 4000,
          }),
        });

        if (!response.ok) {
          throw new Error(`OpenAI API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;

        // Parse the JSON response
        let analysis;
        try {
          // Remove potential markdown code fences
          const cleaned = content
            .replace(/```json\n?/g, "")
            .replace(/```\n?/g, "")
            .trim();
          analysis = JSON.parse(cleaned);
        } catch {
          // If parsing fails, use fallback
          console.error("Failed to parse OpenAI response, using fallback");
          analysis = generateFallbackAnalysis(body);
        }

        return NextResponse.json(analysis);
      } catch (err) {
        console.error("OpenAI API call failed, using fallback:", err);
        // Fall through to fallback
      }
    }

    // Use fallback analysis (works without API key)
    const analysis = generateFallbackAnalysis(body);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
