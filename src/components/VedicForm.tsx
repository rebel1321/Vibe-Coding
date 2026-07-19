import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, Calendar, Clock, MapPin, Sparkles, Languages, Check, ArrowRight } from "lucide-react";
import { UserInput, SupportedLanguage } from "../types";
import { AppTranslations } from "../localization";

interface VedicFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
  translations: AppTranslations;
  currentLanguage: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
}

const LANGUAGES: { code: SupportedLanguage; label: string; chars: string }[] = [
  { code: "en", label: "English", chars: "A" },
  { code: "hi", label: "हिन्दी", chars: "अ" },
  { code: "kn", label: "ಕನ್ನಡ", chars: "ಅ" },
  { code: "ta", label: "தமிழ்", chars: "அ" },
];

export default function VedicForm({
  onSubmit,
  isLoading,
  translations,
  currentLanguage,
  setLanguage,
}: VedicFormProps) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [tob, setTob] = useState("");
  const [pob, setPob] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [errorMessage, setErrorMessage] = useState("");
  
  // For loading text cycling
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % translations.btnLoading.length);
      }, 3500);
    } else {
      setLoadingTextIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading, translations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !dob || !tob || !pob || !gender) {
      setErrorMessage(translations.requiredError);
      return;
    }
    setErrorMessage("");
    onSubmit({
      name,
      dob,
      tob,
      pob,
      gender,
      language: currentLanguage,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#0F111A]/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl p-6 sm:p-8 max-w-2xl mx-auto"
    >
      {/* Language Quick-Selector Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center pb-6 mb-6 border-b border-white/10 gap-4">
        <div className="flex items-center gap-2 text-white">
          <Languages className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-xs font-semibold uppercase tracking-wider">{translations.labelLanguage}</span>
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                currentLanguage === lang.code
                  ? "bg-[#D4AF37] text-[#0A0B10] font-bold shadow-lg shadow-[#D4AF37]/20"
                  : "bg-white/5 text-[#E0E0E0] hover:bg-white/10 border border-white/10"
              }`}
            >
              <span className="opacity-80 font-semibold">{lang.chars}</span>
              <span>{lang.label}</span>
              {currentLanguage === lang.code && <Check className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold font-serif text-[#D4AF37] mb-2 flex items-center justify-center gap-2 uppercase tracking-wide">
          <Sparkles className="w-6 h-6 text-[#FFD700] fill-[#D4AF37]/20 animate-pulse" />
          {translations.formTitle}
        </h2>
        <p className="text-sm text-gray-400 max-w-md mx-auto">
          {translations.formSubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#D4AF37]" />
            {translations.labelName}
          </label>
          <input
            id="user_fullname"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={translations.placeholderName}
            disabled={isLoading}
            className="w-full px-4 py-3 rounded-2xl border border-white/10 focus:border-[#D4AF37]/60 focus:ring-1 focus:ring-[#D4AF37]/20 focus:outline-none transition-all text-sm font-medium text-white placeholder:text-gray-600 bg-white/5"
          />
        </div>

        {/* DOB & TOB Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              {translations.labelDob}
            </label>
            <input
              id="user_dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-2xl border border-white/10 focus:border-[#D4AF37]/60 focus:ring-1 focus:ring-[#D4AF37]/20 focus:outline-none transition-all text-sm font-medium text-white bg-white/5"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              {translations.labelTob}
            </label>
            <input
              id="user_tob"
              type="time"
              value={tob}
              onChange={(e) => setTob(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-2xl border border-white/10 focus:border-[#D4AF37]/60 focus:ring-1 focus:ring-[#D4AF37]/20 focus:outline-none transition-all text-sm font-medium text-white bg-white/5"
            />
          </div>
        </div>

        {/* POB & Gender Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              {translations.labelPob}
            </label>
            <input
              id="user_pob"
              type="text"
              value={pob}
              onChange={(e) => setPob(e.target.value)}
              placeholder={translations.placeholderPob}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-2xl border border-white/10 focus:border-[#D4AF37]/60 focus:ring-1 focus:ring-[#D4AF37]/20 focus:outline-none transition-all text-sm font-medium text-white placeholder:text-gray-600 bg-white/5"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-2">
              {translations.labelGender}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Male", "Female", "Other"] as const).map((g) => {
                const label = g === "Male" ? translations.genderMale : g === "Female" ? translations.genderFemale : translations.genderOther;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    disabled={isLoading}
                    className={`px-3 py-3 rounded-2xl text-xs font-semibold cursor-pointer transition-all border ${
                      gender === g
                        ? "bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/50 shadow-sm font-bold"
                        : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Error message */}
        {errorMessage && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold text-red-300 bg-red-950/30 p-3 rounded-xl border border-red-900/40 text-center"
          >
            {errorMessage}
          </motion.p>
        )}

        {/* Submit button */}
        <button
          id="submit_astrology_btn"
          type="submit"
          disabled={isLoading}
          className="w-full relative flex items-center justify-center gap-2 cursor-pointer bg-[#D4AF37] text-[#0A0B10] font-bold py-4 px-6 rounded-2xl shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/30 hover:brightness-110 focus:outline-none transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-1">
              <svg className="animate-spin h-5 w-5 text-[#0A0B10] mb-2" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <AnimatePresence mode="wait">
                <motion.span
                  key={loadingTextIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs font-bold text-[#0A0B10]/80"
                >
                  {translations.btnLoading[loadingTextIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          ) : (
            <>
              <span>{translations.btnSubmit}</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
