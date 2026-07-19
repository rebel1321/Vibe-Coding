import React from "react";
import { motion } from "motion/react";
import { Clock, ShieldCheck, ShieldAlert, AlertTriangle, ArrowUpRight } from "lucide-react";
import { MuhuratItem } from "../types";
import { AppTranslations } from "../localization";

interface AuspiciousTimesProps {
  muhurat: MuhuratItem[];
  translations: AppTranslations;
}

export default function AuspiciousTimes({ muhurat, translations }: AuspiciousTimesProps) {
  // Helper to get color theme based on Muhurat status
  const getStatusStyle = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes("highly") || s.includes("शुभ") || s.includes("excellent") || s.includes("auspicious") || s.includes("ಉತ್ತಮ") || s.includes("நல்ல")) {
      return {
        badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
        card: "border-emerald-500/20 bg-emerald-950/10 text-white",
        icon: ShieldCheck,
        iconColor: "text-emerald-400 bg-emerald-500/15",
      };
    } else if (s.includes("inauspicious") || s.includes("राहु") || s.includes("अशुभ") || s.includes("avoid") || s.includes("ಅಶುಭ") || s.includes("கெட்ட")) {
      return {
        badge: "bg-red-500/10 text-red-300 border-red-500/30",
        card: "border-red-500/20 bg-red-950/10 text-white",
        icon: ShieldAlert,
        iconColor: "text-red-400 bg-red-500/15",
      };
    } else {
      return {
        badge: "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30",
        card: "border-[#D4AF37]/20 bg-[#0F111A]/80 text-white",
        icon: AlertTriangle,
        iconColor: "text-[#D4AF37] bg-[#D4AF37]/15",
      };
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {muhurat.map((item, idx) => {
          const style = getStatusStyle(item.status);
          const StatusIcon = style.icon;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className={`p-5 rounded-3xl border shadow-sm flex flex-col justify-between transition-all hover:scale-[1.01] hover:shadow-md ${style.card}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${style.iconColor}`}>
                      <StatusIcon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-white font-serif truncate max-w-[140px] sm:max-w-none">
                      {item.name}
                    </h4>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${style.badge}`}>
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-300 bg-white/5 border border-white/10 px-3 py-2 rounded-xl mb-4 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{item.time}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]/80 mb-1 block">
                  {translations.muhuratActivity}
                </span>
                <p className="text-xs text-gray-300 font-medium leading-relaxed flex items-start gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{item.activity}</span>
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
