import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const RASHI_NAMES: Record<string, Record<number, string>> = {
  en: {
    1: "Mesha (Aries)",
    2: "Vrishabha (Taurus)",
    3: "Mithuna (Gemini)",
    4: "Karka (Cancer)",
    5: "Simha (Leo)",
    6: "Kanya (Virgo)",
    7: "Tula (Libra)",
    8: "Vrischika (Scorpio)",
    9: "Dhanu (Sagittarius)",
    10: "Makara (Capricorn)",
    11: "Kumbha (Aquarius)",
    12: "Meena (Pisces)"
  },
  hi: {
    1: "मेष (Aries)",
    2: "वृषभ (Taurus)",
    3: "मिथुन (Gemini)",
    4: "कर्क (Cancer)",
    5: "सिंह (Leo)",
    6: "कन्या (Virgo)",
    7: "तुला (Libra)",
    8: "वृश्चिक (Scorpio)",
    9: "धनु (Sagittarius)",
    10: "मकर (Capricorn)",
    11: "कुंभ (Aquarius)",
    12: "मीन (Pisces)"
  },
  kn: {
    1: "ಮೇಷ (Aries)",
    2: "ವೃಷಭ (Taurus)",
    3: "ಮಿಥುನ (Gemini)",
    4: "ಕರ್ಕಾಟಕ (Cancer)",
    5: "ಸಿಂಹ (Leo)",
    6: "ಕನ್ಯಾ (Virgo)",
    7: "ತುಲಾ (Libra)",
    8: "ವೃಶ್ಚಿಕ (Scorpio)",
    9: "ಧನುಸ್ಸು (Sagittarius)",
    10: "ಮಕರ (Capricorn)",
    11: "ಕುಂಭ (Aquarius)",
    12: "ಮೀನ (Pisces)"
  },
  ta: {
    1: "மேஷம் (Aries)",
    2: "ரிஷபம் (Taurus)",
    3: "மிதுனம் (Gemini)",
    4: "கடகம் (Cancer)",
    5: "சிம்மம் (Leo)",
    6: "கன்னி (Virgo)",
    7: "துலாம் (Libra)",
    8: "விருச்சிகம் (Scorpio)",
    9: "தனுசு (Sagittarius)",
    10: "மகரம் (Capricorn)",
    11: "கும்பம் (Aquarius)",
    12: "மீனம் (Pisces)"
  }
};

function normalizeAndValidateKundali(kundali: any, lang: string): any {
  let ascRashi = parseInt(kundali.ascendantRashiNum);
  if (isNaN(ascRashi) || ascRashi < 1 || ascRashi > 12) {
    ascRashi = 1;
  }
  kundali.ascendantRashiNum = ascRashi;

  if (!Array.isArray(kundali.housePlacements)) {
    kundali.housePlacements = [];
  }

  // Ensure Rahu and Ketu exist and are 180 degrees apart
  let rahu = kundali.housePlacements.find((p: any) => p.planet && p.planet.toLowerCase() === "rahu");
  let ketu = kundali.housePlacements.find((p: any) => p.planet && p.planet.toLowerCase() === "ketu");

  if (!rahu) {
    const rashiNum = ((ascRashi - 1 + 3) % 12) + 1;
    rahu = { planet: "Rahu", rashiNum, rashi: "", house: 4 };
    kundali.housePlacements.push(rahu);
  }

  let rahuRashi = parseInt(rahu.rashiNum);
  if (isNaN(rahuRashi) || rahuRashi < 1 || rahuRashi > 12) {
    rahuRashi = ((ascRashi - 1 + 3) % 12) + 1;
    rahu.rashiNum = rahuRashi;
  }

  const correctKetuRashi = ((rahuRashi + 5) % 12) + 1;
  if (!ketu) {
    ketu = { planet: "Ketu", rashiNum: correctKetuRashi, rashi: "", house: 10 };
    kundali.housePlacements.push(ketu);
  } else {
    ketu.rashiNum = correctKetuRashi;
  }

  // Ensure Asc is always present in house 1
  let asc = kundali.housePlacements.find((p: any) => p.planet && p.planet.toLowerCase() === "asc");
  if (!asc) {
    asc = { planet: "Asc", rashiNum: ascRashi, rashi: "", house: 1 };
    kundali.housePlacements.push(asc);
  } else {
    asc.rashiNum = ascRashi;
  }

  // Recalculate houses and format rashi names for ALL placements to ensure 100% mathematical consistency
  kundali.housePlacements = kundali.housePlacements.map((p: any) => {
    let planetKey = p.planet;
    const lower = planetKey.toLowerCase();
    if (lower === "asc" || lower === "lagna") planetKey = "Asc";
    else if (lower === "sun" || lower === "surya") planetKey = "Sun";
    else if (lower === "moon" || lower === "chandra") planetKey = "Moon";
    else if (lower === "mars" || lower === "mangal") planetKey = "Mars";
    else if (lower === "mercury" || lower === "budha") planetKey = "Mercury";
    else if (lower === "jupiter" || lower === "guru") planetKey = "Jupiter";
    else if (lower === "venus" || lower === "shukra") planetKey = "Venus";
    else if (lower === "saturn" || lower === "shani") planetKey = "Saturn";
    else if (lower === "rahu") planetKey = "Rahu";
    else if (lower === "ketu") planetKey = "Ketu";

    let rNum = parseInt(p.rashiNum);
    if (isNaN(rNum) || rNum < 1 || rNum > 12) {
      const hNum = parseInt(p.house) || 1;
      rNum = ((ascRashi - 1 + (hNum - 1)) % 12) + 1;
    }

    const langKey = RASHI_NAMES[lang] ? lang : "en";
    const rashiName = RASHI_NAMES[langKey][rNum];

    // Under Equal House, house = ((planetRashi - ascendantRashi + 12) % 12) + 1
    const computedHouse = ((rNum - ascRashi + 12) % 12) + 1;

    return {
      planet: planetKey,
      rashiNum: rNum,
      rashi: rashiName,
      house: computedHouse
    };
  });

  return kundali;
}

// Simple health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Vedic Astrology prediction endpoint
app.post("/api/astrology/predict", async (req, res) => {
  try {
    const { name, dob, tob, pob, gender, language } = req.body;

    if (!name || !dob || !tob || !pob || !gender || !language) {
      return res.status(400).json({ error: "Missing required fields: name, dob, tob, pob, gender, language" });
    }

    const ai = getGemini();

    const prompt = `You are a professional, highly experienced Indian Vedic Astrologer (Jyotishi) who has mastered the Sidereal solar/lunar calendars, nakshatras, and planetary alignments.
Your task is to analyze the user's birth data and provide a highly personalized, authentic Vedic Astrology prediction, auspicious timings (Shubh Muhurats), recommended colors, and a complete Lagna Kundali (D1 chart) house placement of planets.

User birth details:
Name: ${name}
Date of Birth: ${dob} (YYYY-MM-DD)
Time of Birth: ${tob} (HH:MM format)
Place of Birth: ${pob}
Gender: ${gender}
Target Language for response: ${language} (Provide all text and strings in this language. E.g., if language is 'hi', write in Hindi script; if 'kn', write in Kannada script; if 'ta', write in Tamil script; if 'en', write in English. Use English translation in parentheses for planetary names or signs if useful, e.g. "मेष (Aries)").

Instructions for Kundali house placement calculations:
Vedic Astrology uses the Sidereal Zodiac (Lahiri Ayanamsa). Calculate/approximate the positions of the Ascendant (Lagna) and the 9 key Vedic planets: Sun (Surya), Moon (Chandra), Mars (Mangal), Mercury (Budha), Jupiter (Guru), Venus (Shukra), Saturn (Shani), Rahu, and Ketu.
- Map them to their correct house numbers (1 to 12) in the Lagna chart (D1), where the Ascendant (Lagna) is ALWAYS in House 1.
- Provide the Rashi (sign) name and the corresponding number (1 = Mesha/Aries, 2 = Vrishabha/Taurus, 3 = Mithuna/Gemini, 4 = Karka/Cancer, 5 = Simha/Leo, 6 = Kanya/Virgo, 7 = Tula/Libra, 8 = Vrishchika/Scorpio, 9 = Dhanu/Sagittarius, 10 = Makara/Capricorn, 11 = Kumbha/Aquarius, 12 = Meena/Pisces).
- Ensure Rahu and Ketu are exactly 180 degrees apart (7 houses apart, e.g. if Rahu is in house 4, Ketu must be in house 10).
- The Ascendant's rashi determines the rashi numbers of all 12 houses (e.g. if Ascendant is Leo (5), then House 1 is sign 5, House 2 is sign 6, House 3 is sign 7, ..., House 12 is sign 4).
- Ensure each planet is assigned to a logical house (1 to 12) and has a valid rashi name in the requested language (with English translation in parenthesis, e.g., 'Mesha (Aries)' or 'मेष (Aries)' or 'ಮೇಷ (Aries)' or 'ಮೇಷ (Aries)' or 'மேஷம் (Aries)').

Ensure that predictions are comforting, insightful, and detailed. Translate astrological terms naturally and elegantly to the selected language.`;

    const astrologyResponseSchema = {
      type: Type.OBJECT,
      properties: {
        profile: {
          type: Type.OBJECT,
          properties: {
            sunSign: { type: Type.STRING, description: "Sun sign (Surya Rashi) e.g., 'Mesha / Aries' or translated" },
            moonSign: { type: Type.STRING, description: "Moon sign (Chandra Rashi) e.g., 'Vrishabha / Taurus' or translated" },
            nakshatra: { type: Type.STRING, description: "Birth star name (Nakshatra) e.g., 'Ashwini' or translated" },
            nakshatraPada: { type: Type.INTEGER, description: "Pada of the Nakshatra (1, 2, 3, or 4)" },
            ascendant: { type: Type.STRING, description: "Lagna / Ascendant sign e.g., 'Karka / Cancer' or translated" },
            rulingPlanet: { type: Type.STRING, description: "Ruling planet of the Lagna e.g., 'Mars / Mangal' or translated" },
            luckyColor: { type: Type.STRING, description: "Recommended lucky color for the user" },
            luckyColorReason: { type: Type.STRING, description: "Vedic reason why this color is auspicious" },
            luckyNumber: { type: Type.INTEGER, description: "Lucky number" },
            luckyNumberReason: { type: Type.STRING, description: "Vedic reason why this number is auspicious" },
          },
          required: [
            "sunSign", "moonSign", "nakshatra", "nakshatraPada", "ascendant", 
            "rulingPlanet", "luckyColor", "luckyColorReason", "luckyNumber", "luckyNumberReason"
          ],
        },
        kundali: {
          type: Type.OBJECT,
          properties: {
            ascendantRashiNum: { type: Type.INTEGER, description: "The sign number (1-12) of the Ascendant" },
            housePlacements: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  planet: { type: Type.STRING, description: "One of: Asc, Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu" },
                  rashi: { type: Type.STRING, description: "Rashi name, translated" },
                  rashiNum: { type: Type.INTEGER, description: "Rashi number (1 to 12)" },
                  house: { type: Type.INTEGER, description: "House number (1 to 12) where this planet resides" },
                },
                required: ["planet", "rashi", "rashiNum", "house"],
              }
            }
          },
          required: ["ascendantRashiNum", "housePlacements"],
        },
        predictions: {
          type: Type.OBJECT,
          properties: {
            general: { type: Type.STRING, description: "Daily general fortune overview" },
            career: { type: Type.STRING, description: "Career, business, and wealth forecast" },
            health: { type: Type.STRING, description: "Health and wellness forecast and advice" },
            relationships: { type: Type.STRING, description: "Love, relationship, and family dynamics" },
            remedy: { type: Type.STRING, description: "Vedic remedy (mantra, donation, or simple action) to align with favorable energies" },
          },
          required: ["general", "career", "health", "relationships", "remedy"],
        },
        muhurat: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the Muhurat (e.g. Abhijit Muhurta, Brahma Muhurta, Rahu Kaal)" },
              time: { type: Type.STRING, description: "Time range (e.g. 11:45 AM - 12:35 PM)" },
              status: { type: Type.STRING, description: "Auspicious, Inauspicious, Neutral, or translated equivalent" },
              activity: { type: Type.STRING, description: "Recommended or discouraged activities during this period" },
            },
            required: ["name", "time", "status", "activity"],
          }
        }
      },
      required: ["profile", "kundali", "predictions", "muhurat"],
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: astrologyResponseSchema,
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response received from Gemini model.");
    }

    const data = JSON.parse(text.trim());
    
    // Perform robust post-processing & validation
    if (data.kundali) {
      data.kundali = normalizeAndValidateKundali(data.kundali, language);
    }
    
    if (data.profile && data.kundali) {
      const langKey = RASHI_NAMES[language] ? language : "en";
      
      // Sync ascendant sign label
      data.profile.ascendant = RASHI_NAMES[langKey][data.kundali.ascendantRashiNum];

      // Sync Sun and Moon sign labels
      const sunPlacement = data.kundali.housePlacements.find((p: any) => p.planet === "Sun");
      if (sunPlacement) {
        data.profile.sunSign = RASHI_NAMES[langKey][sunPlacement.rashiNum];
      }

      const moonPlacement = data.kundali.housePlacements.find((p: any) => p.planet === "Moon");
      if (moonPlacement) {
        data.profile.moonSign = RASHI_NAMES[langKey][moonPlacement.rashiNum];
      }
    }

    res.json(data);
  } catch (error: any) {
    console.error("Astrology API error:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Vite middleware and static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

setupServer();
