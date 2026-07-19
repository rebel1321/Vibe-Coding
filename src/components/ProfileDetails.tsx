import React from "react";
import { motion } from "motion/react";
import { Sun, Moon, Sparkles, Compass, Milestone, Palette, Hash } from "lucide-react";
import { AstrologyProfile, SupportedLanguage } from "../types";
import { AppTranslations } from "../localization";

interface ProfileDetailsProps {
  profile: AstrologyProfile;
  language: SupportedLanguage;
  translations: AppTranslations;
}

export default function ProfileDetails({ profile, translations }: ProfileDetailsProps) {
  const items = [
    {
      title: translations.cardLagna,
      value: profile.ascendant,
      desc: "First house indicator of body, personality, and physical path.",
      icon: Compass,
      bgColor: "bg-white/5 border-white/10 text-white hover:border-[#D4AF37]/30",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      title: translations.cardMoonSign,
      value: profile.moonSign,
      desc: "Chandra Rashi governs mind, emotions, and emotional stability.",
      icon: Moon,
      bgColor: "bg-white/5 border-white/10 text-white hover:border-[#D4AF37]/30",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      title: translations.cardSunSign,
      value: profile.sunSign,
      desc: "Surya Rashi governs soul identity, career, and inner authority.",
      icon: Sun,
      bgColor: "bg-white/5 border-white/10 text-white hover:border-[#D4AF37]/30",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      title: translations.cardNakshatra,
      value: `${profile.nakshatra} (Pada ${profile.nakshatraPada})`,
      desc: "Your birth star, indicating psychological traits and destiny patterns.",
      icon: Sparkles,
      bgColor: "bg-white/5 border-white/10 text-white hover:border-[#D4AF37]/30",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      title: translations.cardRulingPlanet,
      value: profile.rulingPlanet,
      desc: "The planet ruling your Ascendant, directing major life themes.",
      icon: Milestone,
      bgColor: "bg-white/5 border-white/10 text-white hover:border-[#D4AF37]/30",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className={`p-5 rounded-3xl border shadow-sm transition-all hover:shadow-md ${item.bgColor}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-xl ${item.iconColor}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest opacity-85 text-gray-400">
                  {item.title}
                </span>
              </div>
              <div className="text-lg font-bold mb-1 font-serif text-[#D4AF37]">
                {item.value}
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Lucky Elements Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Lucky Color */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="bg-white/5 rounded-3xl border border-white/10 p-6 flex flex-col sm:flex-row items-start gap-4"
        >
          <div className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-[#D4AF37] self-start">
            <Palette className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 flex-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {translations.cardLuckyColor}
            </span>
            <div className="text-xl font-bold font-serif text-white flex items-center gap-2">
              {profile.luckyColor}
              <div
                className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                style={{ backgroundColor: profile.luckyColor.split("/")[0].trim().toLowerCase() || "transparent" }}
              />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-medium">
              {profile.luckyColorReason}
            </p>
          </div>
        </motion.div>

        {/* Lucky Number */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.45, duration: 0.4 }}
          className="bg-white/5 rounded-3xl border border-white/10 p-6 flex flex-col sm:flex-row items-start gap-4"
        >
          <div className="p-3.5 bg-white/5 border border-white/10 rounded-2xl text-[#D4AF37] self-start">
            <Hash className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 flex-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {translations.cardLuckyNumber}
            </span>
            <div className="text-2xl font-bold font-serif text-white">
              {profile.luckyNumber}
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-medium">
              {profile.luckyNumberReason}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
