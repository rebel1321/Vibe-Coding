import React from "react";
import { KundaliData, SupportedLanguage } from "../types";

interface KundaliChartProps {
  data: KundaliData;
  language: SupportedLanguage;
  translations: any;
}

const PLANET_SHORT_NAMES: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    Asc: "Asc",
    Sun: "Su",
    Moon: "Mo",
    Mars: "Ma",
    Mercury: "Me",
    Jupiter: "Ju",
    Venus: "Ve",
    Saturn: "Sa",
    Rahu: "Ra",
    Ketu: "Ke",
  },
  hi: {
    Asc: "लग्न",
    Sun: "सू",
    Moon: "चं",
    Mars: "मं",
    Mercury: "बु",
    Jupiter: "गु",
    Venus: "शु",
    Saturn: "श",
    Rahu: "रा",
    Ketu: "के",
  },
  kn: {
    Asc: "ಲಗ್ನ",
    Sun: "ಸೂ",
    Moon: "ಚಂ",
    Mars: "ಮಂ",
    Mercury: "ಬು",
    Jupiter: "ಗು",
    Venus: "ಶು",
    Saturn: "ಶ",
    Rahu: "ರಾ",
    Ketu: "ಕೇ",
  },
  ta: {
    Asc: "லக்",
    Sun: "சூ",
    Moon: "சந்",
    Mars: "செ",
    Mercury: "பு",
    Jupiter: "குரு",
    Venus: "சுக்",
    Saturn: "சனி",
    Rahu: "ராகு",
    Ketu: "கேது",
  },
};

// Full planetary names dictionary for the chart legend
const PLANET_FULL_NAMES: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    Asc: "Ascendant (Lagna)",
    Sun: "Sun (Surya)",
    Moon: "Moon (Chandra)",
    Mars: "Mars (Mangal)",
    Mercury: "Mercury (Budha)",
    Jupiter: "Jupiter (Guru)",
    Venus: "Venus (Shukra)",
    Saturn: "Saturn (Shani)",
    Rahu: "Rahu",
    Ketu: "Ketu",
  },
  hi: {
    Asc: "लग्न (Ascendant)",
    Sun: "सूर्य (Surya)",
    Moon: "चन्द्र (Chandra)",
    Mars: "मंगल (Mangal)",
    Mercury: "बुध (Budha)",
    Jupiter: "गुरु (Guru)",
    Venus: "शुक्र (Shukra)",
    Saturn: "शनि (Shani)",
    Rahu: "राहु (Rahu)",
    Ketu: "केतु (Ketu)",
  },
  kn: {
    Asc: "ಲಗ್ನ (Ascendant)",
    Sun: "ಸೂರ್ಯ (Surya)",
    Moon: "ಚಂದ್ರ (Chandra)",
    Mars: "ಮಂಗಳ (Mangal)",
    Mercury: "ಬುಧ (Budha)",
    Jupiter: "ಗುರು (Guru)",
    Venus: "ಶುಕ್ರ (Shukra)",
    Saturn: "ಶನಿ (Shani)",
    Rahu: "ರಾಹು (Rahu)",
    Ketu: "ಕೇತು (Ketu)",
  },
  ta: {
    Asc: "லக்னம் (Ascendant)",
    Sun: "சூரியன் (Surya)",
    Moon: "சந்திரன் (Chandra)",
    Mars: "செவ்வாய் (Mangal)",
    Mercury: "புதன் (Budha)",
    Jupiter: "குரு (Guru)",
    Venus: "சுக்கிரன் (Shukra)",
    Saturn: "சனி (Shani)",
    Rahu: "ராகு (Rahu)",
    Ketu: "கேது (Ketu)",
  },
};

export default function KundaliChart({ data, language, translations }: KundaliChartProps) {
  const { ascendantRashiNum, housePlacements } = data;

  // Compute rashi number for a given house (1-12)
  const getRashiForHouse = (houseNum: number): number => {
    return ((ascendantRashiNum - 1 + (houseNum - 1)) % 12) + 1;
  };

  // Group planets by house (1-12)
  const planetsInHouses: Record<number, string[]> = {};
  for (let h = 1; h <= 12; h++) {
    planetsInHouses[h] = [];
  }

  housePlacements.forEach((placement) => {
    const localizedShort = PLANET_SHORT_NAMES[language][placement.planet] || placement.planet;
    planetsInHouses[placement.house].push(localizedShort);
  });

  // House Coordinates & Configs for North Indian Chart (400x400 viewbox)
  // Centers for Rashi Label & Planets List to avoid overlapping
  const houseConfigs: Record<
    number,
    {
      rashiX: number;
      rashiY: number;
      planetsX: number;
      planetsY: number;
      align: "start" | "middle" | "end";
    }
  > = {
    1: { rashiX: 200, rashiY: 135, planetsX: 200, planetsY: 90, align: "middle" }, // Top center diamond
    2: { rashiX: 120, rashiY: 55, planetsX: 100, planetsY: 33, align: "middle" },  // Upper left triangle
    3: { rashiX: 55, rashiY: 120, planetsX: 33, planetsY: 100, align: "middle" },  // Far left upper triangle
    4: { rashiX: 135, rashiY: 200, planetsX: 85, planetsY: 200, align: "middle" }, // Left center diamond
    5: { rashiX: 55, rashiY: 280, planetsX: 33, planetsY: 300, align: "middle" },  // Far left lower triangle
    6: { rashiX: 120, rashiY: 345, planetsX: 100, planetsY: 372, align: "middle" }, // Lower left triangle
    7: { rashiX: 200, rashiY: 265, planetsX: 200, planetsY: 310, align: "middle" }, // Bottom center diamond
    8: { rashiX: 280, rashiY: 345, planetsX: 300, planetsY: 372, align: "middle" }, // Lower right triangle
    9: { rashiX: 345, rashiY: 280, planetsX: 367, planetsY: 300, align: "middle" }, // Far right lower triangle
    10: { rashiX: 265, rashiY: 200, planetsX: 315, planetsY: 200, align: "middle" }, // Right center diamond
    11: { rashiX: 345, rashiY: 120, planetsX: 367, planetsY: 100, align: "middle" }, // Far right upper triangle
    12: { rashiX: 280, rashiY: 55, planetsX: 300, planetsY: 33, align: "middle" },  // Upper right triangle
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-3xl border border-white/10 shadow-2xl max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold font-serif text-[#D4AF37] mb-2 flex items-center justify-center gap-2 uppercase tracking-widest">
          <span className="text-[#FFD700]">✦</span>
          {translations.chartHeading}
          <span className="text-[#FFD700]">✦</span>
        </h3>
        <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
          {translations.chartSubheading}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
        {/* SVG Drawing of North Indian Kundali */}
        <div className="md:col-span-7 flex justify-center">
          <svg
            viewBox="0 0 400 400"
            className="w-full max-w-[340px] sm:max-w-[380px] h-auto drop-shadow-2xl bg-[#0F111A] border border-white/10 rounded-xl"
            id="kundali_svg_chart"
          >
            {/* Background Texture / Elegant lines */}
            <rect width="400" height="400" fill="#0F111A" />

            {/* Outer Boundary */}
            <rect
              x="10"
              y="10"
              width="380"
              height="380"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              className="opacity-70"
            />
            <rect
              x="14"
              y="14"
              width="372"
              height="372"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.75"
              strokeDasharray="4,2"
              className="opacity-40"
            />

            {/* Diagonals */}
            <line x1="10" y1="10" x2="390" y2="390" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />
            <line x1="390" y1="10" x2="10" y2="390" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />

            {/* Inner Midpoint Diamond */}
            <line x1="200" y1="10" x2="10" y2="200" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />
            <line x1="10" y1="200" x2="200" y2="390" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />
            <line x1="200" y1="390" x2="390" y2="200" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />
            <line x1="390" y1="200" x2="200" y2="10" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />

            {/* Center Decorative Mandala Point */}
            <circle cx="200" cy="200" r="4" fill="#D4AF37" className="opacity-80" />
            <circle cx="200" cy="200" r="8" fill="none" stroke="#D4AF37" strokeWidth="0.5" className="opacity-50" />

            {/* Render Houses Labels & Placements */}
            {Array.from({ length: 12 }, (_, i) => i + 1).map((houseNum) => {
              const config = houseConfigs[houseNum];
              const rashiNum = getRashiForHouse(houseNum);
              const planets = planetsInHouses[houseNum];

              return (
                <g key={houseNum}>
                  {/* House Number / Rashi Number identifier (subtle color) */}
                  <text
                    x={config.rashiX}
                    y={config.rashiY}
                    fill="#D4AF37"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                    textAnchor="middle"
                    className="select-none opacity-60"
                  >
                    {rashiNum}
                  </text>

                  {/* Planets inside the House */}
                  {planets.length > 0 && (
                    <g>
                      {planets.map((planet, idx) => {
                        // Calculate small offset if there are multiple planets in the same house
                        const offsetMultiplier = planets.length > 1 ? idx - (planets.length - 1) / 2 : 0;
                        const isHorizontal = houseNum === 1 || houseNum === 4 || houseNum === 7 || houseNum === 10;
                        
                        const pX = isHorizontal 
                          ? config.planetsX + (offsetMultiplier * 26) 
                          : config.planetsX;
                        const pY = isHorizontal 
                          ? config.planetsY 
                          : config.planetsY + (offsetMultiplier * 14);

                        return (
                          <text
                            key={idx}
                            x={pX}
                            y={pY}
                            fill="#FFFFFF"
                            fontSize="11"
                            fontWeight="800"
                            fontFamily="sans-serif"
                            textAnchor="middle"
                            className="transition-colors hover:fill-[#FFD700] cursor-default"
                          >
                            {planet}
                          </text>
                        );
                      })}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend Panel & Key Description */}
        <div className="md:col-span-5 flex flex-col justify-between h-full bg-white/5 p-5 rounded-2xl border border-white/10">
          <div>
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-4 block">
              ✦ Planetary Legend
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-200 font-medium">
              {Object.keys(PLANET_FULL_NAMES[language]).map((pKey) => {
                const short = PLANET_SHORT_NAMES[language][pKey];
                const full = PLANET_FULL_NAMES[language][pKey];
                return (
                  <div key={pKey} className="flex items-center gap-2 py-0.5 border-b border-white/5">
                    <span className="w-8 font-bold text-[#0A0B10] bg-[#D4AF37] rounded px-1.5 text-center py-0.5 scale-90">
                      {short}
                    </span>
                    <span className="truncate">{full}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-white/10 text-[10px] text-gray-500 leading-relaxed italic">
            {translations.chartDisclaimer}
          </div>
        </div>
      </div>
    </div>
  );
}
