import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Briefcase, Heart, Users, Flame, BookOpen } from "lucide-react";
import { AstrologyPredictions } from "../types";
import { AppTranslations } from "../localization";

interface FortunePredictionsProps {
  predictions: AstrologyPredictions;
  translations: AppTranslations;
}

export default function FortunePredictions({ predictions, translations }: FortunePredictionsProps) {
  const [activeTab, setActiveTab] = useState<"general" | "career" | "health" | "relationships">("general");

  const tabConfigs = [
    {
      id: "general" as const,
      label: translations.predictionGeneral,
      icon: Sparkles,
      content: predictions.general,
      colorClass: "border-[#D4AF37]/40 text-white bg-white/5",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      id: "career" as const,
      label: translations.predictionCareer,
      icon: Briefcase,
      content: predictions.career,
      colorClass: "border-[#D4AF37]/40 text-white bg-white/5",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      id: "health" as const,
      label: translations.predictionHealth,
      icon: Heart,
      content: predictions.health,
      colorClass: "border-[#D4AF37]/40 text-white bg-white/5",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
    {
      id: "relationships" as const,
      label: translations.predictionRelationships,
      icon: Users,
      content: predictions.relationships,
      colorClass: "border-[#D4AF37]/40 text-white bg-white/5",
      iconColor: "text-[#D4AF37] bg-[#D4AF37]/10",
    },
  ];

  const currentTab = tabConfigs.find((t) => t.id === activeTab)!;
  const ActiveIcon = currentTab.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Tab Navigation and Remedy Panel */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {/* Quick Tabs Menu */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-3 flex flex-col gap-2">
          {tabConfigs.map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all text-left cursor-pointer ${
                  isSelected
                    ? "bg-[#D4AF37] text-[#0A0B10] shadow-lg shadow-[#D4AF37]/15 scale-[1.02]"
                    : "text-[#E0E0E0] hover:bg-white/5"
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isSelected ? "text-[#0A0B10]" : "text-[#D4AF37]"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sacred Vedic Remedy Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-[#12131C] to-[#0A0B10] text-gray-200 rounded-3xl p-6 border border-[#D4AF37]/30 shadow-lg relative overflow-hidden animate-pulse-slow"
        >
          {/* Background decorative flame element */}
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none scale-150">
            <Flame className="w-40 h-40" />
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-xl text-[#D4AF37]">
              <Flame className="w-5 h-5 fill-[#D4AF37]/10" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {translations.predictionRemedy}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-gray-300 font-medium">
            {predictions.remedy}
          </p>
        </motion.div>
      </div>

      {/* Dynamic Tab Content Display Panel */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3.5 pb-4 mb-6 border-b border-white/10">
                <div className="p-2.5 rounded-xl text-[#D4AF37] bg-[#D4AF37]/10 border border-white/10">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white font-serif tracking-wide uppercase">
                  {currentTab.label}
                </h4>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-normal whitespace-pre-wrap">
                {currentTab.content}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] text-gray-500 font-medium">
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Sourced from ancient Sidereal horoscope alignments</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
