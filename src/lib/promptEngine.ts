interface BirthData {
  fullName: string;
  gender: string;
  language: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  birthState: string;
  birthCountry: string;
  noExactTime: boolean;
  profession: string;
  relationshipStatus: string;
  mainConcern: string;
  spiritualGoals: string;
  careerGoals: string;
}

export function buildPrompt(data: BirthData): string {
  const timeInfo = data.noExactTime
    ? "Birth time unknown — provide broader Moon sign / Nakshatra-based analysis."
    : `Birth Time: ${data.birthTime}`;

  const optionalContext = [
    data.profession && `Profession: ${data.profession}`,
    data.relationshipStatus && `Relationship Status: ${data.relationshipStatus}`,
    data.mainConcern && `Main Life Concern: ${data.mainConcern}`,
    data.spiritualGoals && `Spiritual Goals: ${data.spiritualGoals}`,
    data.careerGoals && `Career Goals: ${data.careerGoals}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `You are an expert Vedic astrologer (Jyotishi) with deep knowledge of ancient Jyotish Shastra, Parashari and Jaimini systems, Nakshatras, Dashas, and Yogas.

Analyze the following birth details and provide a comprehensive Vedic Kundali analysis.

BIRTH DETAILS:
Full Name: ${data.fullName}
Gender: ${data.gender}
Birth Date: ${data.birthDate}
${timeInfo}
Birth Place: ${data.birthCity}${data.birthState ? `, ${data.birthState}` : ""}, ${data.birthCountry}

${optionalContext ? `ADDITIONAL CONTEXT:\n${optionalContext}\n` : ""}

LANGUAGE INSTRUCTION: You MUST generate all descriptive text, analysis, advice, and string values STRICTLY in ${data.language}. However, you MUST keep all JSON keys exactly as requested in English. The planet abbreviations (Su, Mo, Ma, etc), house numbers, and "past", "current", "future" statuses MUST also stay in English.

You MUST respond with a valid JSON object (no markdown, no code fences, just pure JSON) with this exact structure:

{
  "ascendant": {
    "sign": "the ascendant/rising sign name",
    "signIndex": 0,
    "description": "2-3 sentences about the ascendant"
  },
  "moonSign": {
    "sign": "the moon sign name",
    "description": "2-3 sentences about the moon sign"
  },
  "nakshatra": {
    "name": "the birth nakshatra",
    "pada": 1,
    "deity": "ruling deity",
    "description": "2-3 sentences about the nakshatra"
  },
  "soulPurpose": "2-3 sentences about their soul's purpose in this lifetime",
  "karmicBlueprint": "2-3 sentences about karmic patterns",
  "planets": {
    "1": ["list of planet abbreviations in house 1, e.g. 'As', 'Ju'"],
    "2": [],
    "3": [],
    "4": [],
    "5": [],
    "6": [],
    "7": [],
    "8": [],
    "9": [],
    "10": [],
    "11": [],
    "12": []
  },
  "career": {
    "tenthHouse": "Analysis of 10th house and career potential (3-4 sentences)",
    "saturnPlacement": "Saturn's position and its impact on discipline/career (2-3 sentences)",
    "leadership": "Leadership potential analysis (2-3 sentences)",
    "entrepreneurship": "Entrepreneurial capacity (2-3 sentences)",
    "techAlignment": "Alignment with technology/innovation fields (2-3 sentences)",
    "turningPoints": "Key career turning points and timing (3-4 sentences)"
  },
  "love": {
    "seventhHouse": "7th house analysis for relationships (3-4 sentences)",
    "venusAnalysis": "Venus placement and love patterns (2-3 sentences)",
    "relationshipKarma": "Karmic patterns in relationships (2-3 sentences)",
    "emotionalPatterns": "Emotional patterns and tendencies (2-3 sentences)",
    "marriageTendencies": "Marriage timing and compatibility patterns (2-3 sentences)"
  },
  "health": {
    "mentalEnergy": "Mental energy and cognitive patterns (2-3 sentences)",
    "stressIndicators": "Stress indicators and vulnerabilities (2-3 sentences)",
    "lifestyleAdvice": "Lifestyle recommendations (2-3 sentences)",
    "emotionalBalance": "Emotional balance guidance (2-3 sentences)"
  },
  "wealth": {
    "secondHouse": "2nd house analysis for accumulated wealth (2-3 sentences)",
    "eleventhHouse": "11th house analysis for gains (2-3 sentences)",
    "financialPatterns": "Overall financial patterns (2-3 sentences)",
    "wealthStyle": "Wealth accumulation style and advice (2-3 sentences)"
  },
  "mahadasha": {
    "currentDasha": "Current Mahadasha planet and period",
    "currentAntardasha": "Current Antardasha planet and period",
    "timeline": [
      {
        "planet": "Planet name",
        "period": "Start year - End year",
        "theme": "1-2 sentence theme of this period",
        "status": "past | current | future"
      }
    ],
    "forecast24Months": "Detailed 24-month forecast (4-5 sentences)",
    "karmicTransitions": "Key karmic transitions ahead (2-3 sentences)"
  },
  "remedies": {
    "mantras": [
      { "mantra": "The mantra text", "purpose": "What it addresses", "frequency": "How often" }
    ],
    "gemstones": [
      { "stone": "Gemstone name", "planet": "Associated planet", "benefit": "Expected benefit" }
    ],
    "behavioral": ["Behavioral correction 1", "Behavioral correction 2", "Behavioral correction 3"],
    "donations": ["Donation suggestion 1", "Donation suggestion 2"],
    "spiritual": ["Spiritual practice 1", "Spiritual practice 2"]
  },
  "overview": "A compelling 4-5 sentence overview summarizing the entire reading, touching on the most important themes for this individual.",
  "ui": {
    "tabOverview": "Translation of 'Overview'",
    "tabCareer": "Translation of 'Career & Karma'",
    "tabLove": "Translation of 'Love & Union'",
    "tabHealth": "Translation of 'Health & Vitality'",
    "tabWealth": "Translation of 'Wealth / Artha'",
    "tabMahadasha": "Translation of 'Mahadasha'",
    "tabRemedies": "Translation of 'Remedies'",
    "lblAscendant": "Translation of 'Ascendant'",
    "lblMoonSign": "Translation of 'Moon Sign'",
    "lblNakshatra": "Translation of 'Nakshatra'"
  }
}

Use realistic Vedic astrology calculations based on the birth date, time, and location. Place planets in houses that would be astronomically reasonable for the given date. Create a meaningful and insightful analysis. Include at least 3-5 items in timeline, 2-3 mantras, 2-3 gemstones, and 3+ items in each remedy category. Planet abbreviations to use: Su (Sun), Mo (Moon), Ma (Mars), Me (Mercury), Ju (Jupiter), Ve (Venus), Sa (Saturn), Ra (Rahu), Ke (Ketu), As (Ascendant/Lagna). Always place "As" in house 1.`;
}
