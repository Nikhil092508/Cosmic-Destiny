// Generates realistic demo analysis data when OpenAI API is unavailable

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

const SIGNS = [
  "Aries (Mesha)", "Taurus (Vrishabha)", "Gemini (Mithuna)", "Cancer (Karka)",
  "Leo (Simha)", "Virgo (Kanya)", "Libra (Tula)", "Scorpio (Vrishchika)",
  "Sagittarius (Dhanu)", "Capricorn (Makara)", "Aquarius (Kumbha)", "Pisces (Meena)",
];

const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
  "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta",
  "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

const DEITIES = [
  "Ashwini Kumaras", "Yama", "Agni", "Brahma", "Soma", "Rudra",
  "Aditi", "Brihaspati", "Serpents", "Pitris", "Bhaga", "Aryaman",
  "Savitar", "Vishwakarma", "Vayu", "Indragni", "Mitra", "Indra",
  "Nirrti", "Apas", "Vishvedevas", "Vishnu", "Vasu", "Varuna",
  "Ajaikapada", "Ahirbudhnya", "Pushan",
];

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function generateFallbackAnalysis(data: BirthData) {
  const seed = hashStr(data.fullName + data.birthDate + data.birthCity);
  const pick = <T>(arr: T[], offset = 0): T => arr[(seed + offset) % arr.length];
  const ascIdx = seed % 12;
  const moonIdx = (seed + 4) % 12;
  const nakIdx = seed % 27;

  // Distribute planets across houses deterministically
  const planets: Record<string, string[]> = {};
  for (let i = 1; i <= 12; i++) planets[String(i)] = [];
  planets["1"].push("As");

  const planetList = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"];
  planetList.forEach((p, i) => {
    const house = ((seed + i * 3 + 7) % 12) + 1;
    planets[String(house)].push(p);
  });

  const name = data.fullName || "Seeker";
  const pronoun = data.gender === "Female" ? "she" : data.gender === "Male" ? "he" : "they";
  const possessive = data.gender === "Female" ? "her" : data.gender === "Male" ? "his" : "their";

  const birthYear = data.birthDate ? parseInt(data.birthDate.split("-")[0]) : 1995;
  const currentYear = new Date().getFullYear();

  return {
    ascendant: {
      sign: SIGNS[ascIdx],
      signIndex: ascIdx,
      description: `${name} has ${SIGNS[ascIdx]} rising, giving ${pronoun} a dynamic and purposeful approach to life. This ascendant bestows natural magnetism and a deep drive to create meaningful impact. The Lagna lord's placement suggests a life path centered around transformation and growth.`,
    },
    moonSign: {
      sign: SIGNS[moonIdx],
      description: `The Moon in ${SIGNS[moonIdx]} reveals a rich emotional landscape with deep intuitive abilities. ${name}'s inner world is characterized by ${moonIdx < 6 ? "intensity and passionate convictions" : "wisdom and reflective depth"}. This placement supports strong emotional intelligence and the ability to connect deeply with others.`,
    },
    nakshatra: {
      name: NAKSHATRAS[nakIdx],
      pada: (seed % 4) + 1,
      deity: DEITIES[nakIdx],
      description: `Born under ${NAKSHATRAS[nakIdx]} Nakshatra (Pada ${(seed % 4) + 1}), ruled by ${DEITIES[nakIdx]}, ${name} carries the cosmic imprint of ${nakIdx < 14 ? "creation and leadership" : "wisdom and spiritual evolution"}. This Nakshatra blesses ${pronoun} with ${nakIdx < 9 ? "pioneering energy and courage" : nakIdx < 18 ? "intellectual brilliance and social grace" : "spiritual depth and transformative power"}.`,
    },
    soulPurpose: `${name}'s soul has incarnated to master the balance between material achievement and spiritual evolution. ${possessive.charAt(0).toUpperCase() + possessive.slice(1)} dharmic path involves using ${possessive} unique gifts to serve humanity while navigating karmic lessons around ${seed % 2 === 0 ? "trust, authority, and personal power" : "relationships, surrender, and emotional wisdom"}.`,
    karmicBlueprint: `The karmic blueprint reveals past-life connections to ${seed % 3 === 0 ? "leadership and governance" : seed % 3 === 1 ? "healing and spiritual service" : "creative arts and communication"}. Key karmic lessons in this lifetime center around ${seed % 2 === 0 ? "learning to balance personal ambition with compassion" : "releasing attachment and embracing transformative change"}. The nodal axis suggests significant karmic acceleration during ${possessive} current life phase.`,
    planets,
    career: {
      tenthHouse: `The 10th house configuration indicates strong potential for ${seed % 3 === 0 ? "leadership roles in technology and innovation" : seed % 3 === 1 ? "creative and entrepreneurial ventures" : "advisory and consulting positions"}. ${name}'s career is marked by phases of intense growth followed by consolidation. The planetary influences suggest peak career advancement between ages ${30 + (seed % 8)} and ${40 + (seed % 6)}, with opportunities for significant professional recognition.`,
      saturnPlacement: `Saturn's placement in ${possessive} chart brings disciplined energy to ${possessive} professional life. This configuration demands patience and persistent effort but rewards ${pronoun} with lasting achievements and structural stability. Saturn's aspects suggest important career lessons around authority and responsibility.`,
      leadership: `${name} possesses natural leadership qualities amplified by ${possessive} planetary configuration. ${possessive.charAt(0).toUpperCase() + possessive.slice(1)} leadership style is ${seed % 2 === 0 ? "visionary and strategic, inspiring others through bold ideas" : "compassionate and collaborative, building strong teams through trust"}. Executive or entrepreneurial roles are highly favored.`,
      entrepreneurship: `The entrepreneurial potential is ${seed % 3 === 0 ? "exceptionally strong" : "significant"}, with favorable planetary support for independent ventures. ${name} is likely to find success in ${data.profession ? `fields related to ${data.profession}` : "innovative industries"}, particularly when aligning business goals with ${possessive} deeper purpose.`,
      techAlignment: `The chart shows ${seed % 2 === 0 ? "strong" : "moderate"} alignment with technology and digital innovation sectors. ${name}'s analytical abilities and forward-thinking nature make ${pronoun} well-suited for roles involving ${seed % 2 === 0 ? "AI, data science, or software architecture" : "digital strategy, product management, or tech-enabled services"}.`,
      turningPoints: `Major career turning points are indicated around ages ${28 + (seed % 5)}, ${35 + (seed % 4)}, and ${43 + (seed % 3)}. The current planetary transit suggests ${currentYear}-${currentYear + 2} is a critical period for ${seed % 2 === 0 ? "launching new initiatives and taking calculated risks" : "consolidating gains and building long-term stability"}. Watch for significant opportunities during Jupiter's transit through ${possessive} career houses.`,
    },
    love: {
      seventhHouse: `The 7th house analysis reveals that ${name}'s partnerships are deeply transformative. ${possessive.charAt(0).toUpperCase() + possessive.slice(1)} ideal partner brings ${seed % 2 === 0 ? "intellectual stimulation and emotional depth" : "stability, warmth, and shared spiritual values"}. The planetary influences suggest that ${possessive} most significant relationship begins or deepens ${seed % 2 === 0 ? "through professional or intellectual circles" : "through spiritual or community connections"}.`,
      venusAnalysis: `Venus in ${possessive} chart creates a ${seed % 2 === 0 ? "passionate and aesthetically refined" : "devoted and emotionally nurturing"} approach to love. ${name} values ${seed % 2 === 0 ? "beauty, harmony, and mutual growth" : "loyalty, depth, and emotional authenticity"} in relationships. Venus aspects indicate strong artistic sensibilities that enhance ${possessive} romantic connections.`,
      relationshipKarma: `Past-life relationship karma brings both ${seed % 2 === 0 ? "intense soul connections and lessons in healthy boundaries" : "deep devotion patterns and lessons in maintaining independence"}. Key karmic relationships are likely to appear during major Dasha transitions, serving as catalysts for personal growth.`,
      emotionalPatterns: `${name}'s emotional patterns show a tendency toward ${seed % 2 === 0 ? "intense, all-or-nothing emotional investment with periods of introspection" : "steady emotional commitment with occasional need for solitude and recharging"}. Developing emotional awareness is key to ${possessive} relational happiness.`,
      marriageTendencies: `Marriage timing is most favorable during ${seed % 2 === 0 ? "Jupiter's transit through the 7th house" : "Venus Dasha or Antardasha periods"}. The chart suggests a ${seed % 2 === 0 ? "deeply passionate and growth-oriented" : "stable, spiritually aligned and supportive"} marriage dynamic. ${data.relationshipStatus ? `Given ${possessive} current ${data.relationshipStatus.toLowerCase()} status, ` : ""}the next 2-3 years bring significant developments in ${possessive} love life.`,
    },
    health: {
      mentalEnergy: `${name}'s mental energy is ${seed % 2 === 0 ? "sharp and intense, with a natural capacity for deep concentration and analytical thinking" : "creative and expansive, with strong visualization and intuitive abilities"}. Maintain mental vitality through ${seed % 2 === 0 ? "meditation and structured rest periods" : "creative expression and nature immersion"}.`,
      stressIndicators: `Stress vulnerabilities are centered around the ${seed % 2 === 0 ? "nervous system and digestive region" : "respiratory system and energy levels"}. High-pressure periods during Saturn and Rahu transits require extra attention to self-care. ${name} should be especially mindful during planetary return periods.`,
      lifestyleAdvice: `Optimal lifestyle choices include ${seed % 2 === 0 ? "regular yoga practice, anti-inflammatory diet, and establishing consistent sleep patterns" : "cardiovascular exercise, warm nourishing foods, and time in natural settings"}. The chart favors ${seed % 2 === 0 ? "morning routines beginning before sunrise" : "evening wind-down practices and restorative activities"}.`,
      emotionalBalance: `Emotional equilibrium is best maintained through ${seed % 2 === 0 ? "mindfulness meditation, journaling, and maintaining creative outlets" : "spiritual practices, community connection, and regular physical movement"}. The Moon's placement suggests that ${name}'s emotional cycles are closely tied to ${seed % 2 === 0 ? "lunar phases — tracking these can improve self-understanding" : "seasonal changes — adapting routines accordingly enhances wellbeing"}.`,
    },
    wealth: {
      secondHouse: `The 2nd house configuration indicates ${seed % 3 === 0 ? "strong earning potential through expertise and specialized knowledge" : seed % 3 === 1 ? "wealth accumulation through multiple income streams" : "financial growth through creative or artistic ventures"}. ${name}'s relationship with money is ${seed % 2 === 0 ? "practical and growth-oriented" : "intuitive and value-driven"}.`,
      eleventhHouse: `The 11th house of gains shows ${seed % 2 === 0 ? "significant potential for wealth through networks, community, and large organizations" : "promising returns from long-term investments and passive income structures"}. Social capital and professional relationships play a key role in ${possessive} financial growth.`,
      financialPatterns: `Financial patterns reveal ${seed % 2 === 0 ? "cycles of rapid growth followed by periods of consolidation — patience during slower phases leads to greater long-term returns" : "steady, gradual wealth building with occasional windfall opportunities during favorable Dasha periods"}. The most prosperous period begins around age ${35 + (seed % 8)}.`,
      wealthStyle: `${name}'s optimal wealth accumulation strategy involves ${seed % 2 === 0 ? "investing in technology, real estate, and skill development" : "diversified portfolios with emphasis on ethical/sustainable investments"}. Avoid major financial decisions during ${seed % 2 === 0 ? "Rahu-influenced periods" : "Saturn retrograde phases"}. Financial discipline during ${possessive} ${currentYear}-${currentYear + 3} period sets the foundation for lasting prosperity.`,
    },
    mahadasha: {
      currentDasha: `${pick(["Jupiter", "Saturn", "Mercury", "Venus", "Moon"], 0)} Mahadasha (${currentYear - (seed % 5)}-${currentYear + (7 - (seed % 5))})`,
      currentAntardasha: `${pick(["Mercury", "Venus", "Mars", "Rahu", "Jupiter"], 3)} Antardasha (${currentYear}-${currentYear + 2})`,
      timeline: [
        {
          planet: "Moon",
          period: `${birthYear + 10}-${birthYear + 20}`,
          theme: "Foundation years — emotional development and family influences shaped core personality.",
          status: "past" as const,
        },
        {
          planet: "Mars",
          period: `${birthYear + 20}-${birthYear + 27}`,
          theme: "Action and ambition phase — career initiation, competitive drive, and physical vitality.",
          status: "past" as const,
        },
        {
          planet: pick(["Jupiter", "Saturn", "Mercury", "Venus", "Moon"], 0),
          period: `${currentYear - (seed % 5)}-${currentYear + (7 - (seed % 5))}`,
          theme: `Current period — ${seed % 2 === 0 ? "expansion, wisdom, and spiritual growth driving major life decisions" : "discipline, structure, and karmic lessons building lasting foundations"}.`,
          status: "current" as const,
        },
        {
          planet: pick(["Saturn", "Mercury", "Ketu", "Venus", "Sun"], 2),
          period: `${currentYear + (7 - (seed % 5))}-${currentYear + 14}`,
          theme: `Upcoming phase — ${seed % 2 === 0 ? "structural transformation, authority, and mastery of chosen field" : "communication, travel, and intellectual expansion"}.`,
          status: "future" as const,
        },
        {
          planet: pick(["Mercury", "Ketu", "Venus", "Sun", "Moon"], 5),
          period: `${currentYear + 14}-${currentYear + 22}`,
          theme: `Future period — ${seed % 2 === 0 ? "spiritual deepening, detachment from material concerns, and inner wisdom" : "artistic expression, love, luxury, and creative fulfillment"}.`,
          status: "future" as const,
        },
      ],
      forecast24Months: `The next 24 months are cosmically significant for ${name}. ${currentYear}-${currentYear + 1} brings ${seed % 2 === 0 ? "opportunities for career advancement and financial growth, particularly in Q2 and Q4" : "transformative personal experiences and deepening of spiritual awareness"}. Expect ${seed % 2 === 0 ? "important professional decisions around mid-${currentYear + 1}" : "significant relationship developments and emotional breakthroughs"}. Jupiter's favorable transit supports ${seed % 2 === 0 ? "expansion in learning and travel" : "health improvements and creative projects"}. The period from late ${currentYear + 1} onward marks the beginning of a new growth cycle.`,
      karmicTransitions: `A major karmic transition is approaching within ${seed % 3 + 1}-${seed % 3 + 3} years, involving ${seed % 2 === 0 ? "a shift from material focus to spiritual purpose" : "resolution of long-standing relational patterns"}. This transition is supported by the nodal axis shift and will bring ${seed % 2 === 0 ? "profound clarity about life direction" : "liberation from limiting beliefs and habits"}.`,
    },
    remedies: {
      mantras: [
        {
          mantra: seed % 2 === 0 ? "Om Namah Shivaya" : "Om Namo Bhagavate Vasudevaya",
          purpose: "Overall spiritual protection and karmic balance",
          frequency: "108 times daily, preferably at sunrise",
        },
        {
          mantra: pick(["Om Shri Ganeshaya Namah", "Om Graam Greem Graum Sah Gurave Namah", "Om Shukraya Namah"], 1),
          purpose: seed % 2 === 0 ? "Removing obstacles and enhancing success" : "Strengthening beneficial planetary energies",
          frequency: "21 times, every Thursday morning",
        },
        {
          mantra: pick(["Om Aim Hreem Kleem Chamundaye Vichche", "Om Pram Preem Praum Sah Shanaischaraya Namah", "Om Bhraam Bhreem Bhraum Sah Rahave Namah"], 2),
          purpose: "Balancing challenging planetary influences",
          frequency: "11 times on the associated planet's day",
        },
      ],
      gemstones: [
        {
          stone: pick(["Yellow Sapphire (Pukhraj)", "Blue Sapphire (Neelam)", "Emerald (Panna)", "Ruby (Manikya)"], 0),
          planet: pick(["Jupiter", "Saturn", "Mercury", "Sun"], 0),
          benefit: `Enhances ${seed % 2 === 0 ? "wisdom, prosperity, and spiritual growth" : "discipline, focus, and career advancement"}`,
        },
        {
          stone: pick(["Pearl (Moti)", "Red Coral (Moonga)", "Diamond (Heera)", "Hessonite (Gomed)"], 1),
          planet: pick(["Moon", "Mars", "Venus", "Rahu"], 1),
          benefit: `Supports ${seed % 2 === 0 ? "emotional balance and mental peace" : "vitality, courage, and decisive action"}`,
        },
        {
          stone: pick(["Cat's Eye (Lehsuniya)", "White Sapphire", "Moonstone"], 3),
          planet: pick(["Ketu", "Venus", "Moon"], 3),
          benefit: `Promotes ${seed % 2 === 0 ? "spiritual insight and intuition" : "harmony in relationships and inner peace"}`,
        },
      ],
      behavioral: [
        `Practice ${seed % 2 === 0 ? "mindful silence for 15 minutes daily to strengthen Mercury's positive influence" : "gratitude journaling each morning to align with Jupiter's blessings"}`,
        `${seed % 2 === 0 ? "Cultivate patience in professional dealings — Saturn rewards sustained effort" : "Express creativity regularly — Venus thrives when artistic talents are nurtured"}`,
        `${seed % 2 === 0 ? "Establish firm boundaries in relationships to balance Rahu's expansive energy" : "Practice forgiveness meditations to release karmic emotional patterns"}`,
        `Maintain a regular ${seed % 2 === 0 ? "morning routine starting before 6 AM" : "evening wind-down ritual for better sleep quality"}`,
      ],
      donations: [
        `Donate ${seed % 2 === 0 ? "yellow items (turmeric, yellow cloth, gold) on Thursdays" : "black sesame seeds and oil on Saturdays"} to strengthen beneficial planetary influences`,
        `Feed ${seed % 2 === 0 ? "cows with green grass and jaggery" : "birds with grains, especially on Wednesdays"} for karmic merit`,
        `Support ${seed % 2 === 0 ? "educational institutions or children's causes" : "elderly care or environmental conservation"} for spiritual growth`,
      ],
      spiritual: [
        `${seed % 2 === 0 ? "Begin a daily meditation practice, starting with 10 minutes and building to 30" : "Practice Surya Namaskar (Sun Salutations) at sunrise for vitality"}`,
        `${seed % 2 === 0 ? "Visit a sacred temple or spiritual place during every new moon" : "Light a ghee lamp every evening at your home altar"}`,
        `${seed % 2 === 0 ? "Study the Bhagavad Gita or spiritual texts aligned with your path" : "Practice Pranayama (breathing exercises) for energy alignment"}`,
        `Observe ${seed % 2 === 0 ? "a fast on Ekadashi (11th lunar day) for spiritual purification" : "silence (Mauna) for one hour daily for mental clarity"}`,
      ],
    },
    overview: `${name}'s Vedic birth chart reveals a soul on a powerful journey of ${seed % 2 === 0 ? "leadership, innovation, and spiritual awakening" : "creative mastery, deep connections, and karmic resolution"}. With ${SIGNS[ascIdx]} rising and Moon in ${SIGNS[moonIdx]}, ${pronoun} possesses a unique combination of ${seed % 2 === 0 ? "intellectual brilliance and emotional depth" : "creative vision and practical wisdom"}. The current ${pick(["Jupiter", "Saturn", "Mercury", "Venus", "Moon"], 0)} Mahadasha marks a period of ${seed % 2 === 0 ? "significant expansion and opportunity" : "foundational building and disciplined growth"}. ${possessive.charAt(0).toUpperCase() + possessive.slice(1)} greatest potential lies in ${seed % 2 === 0 ? "uniting visionary thinking with grounded action" : "channeling deep intuitive wisdom into practical service"}, with the coming years promising ${seed % 2 === 0 ? "breakthrough achievements and spiritual deepening" : "harmonious relationships and material prosperity"}.${data.language && data.language !== "English" ? " (Note: Offline fallback analysis is only available in English. Please configure an OpenAI API key for translation.)" : ""}`,
    ui: {
      tabOverview: "Overview",
      tabCareer: "Career & Karma",
      tabLove: "Love & Union",
      tabHealth: "Health & Vitality",
      tabWealth: "Wealth / Artha",
      tabMahadasha: "Mahadasha",
      tabRemedies: "Remedies",
      lblAscendant: "Ascendant",
      lblMoonSign: "Moon Sign",
      lblNakshatra: "Nakshatra"
    }
  };
}
