import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ArrowLeft, 
  CalendarDays, 
  Clock, 
  MapPin, 
  User, 
  Orbit, 
  Check, 
  Compass, 
  FileText, 
  Activity, 
  Languages 
} from "lucide-react";
import { UserInput, AstrologyResponse, SupportedLanguage } from "./types";
import { translations } from "./localization";
import VedicForm from "./components/VedicForm";
import KundaliChart from "./components/KundaliChart";
import ProfileDetails from "./components/ProfileDetails";
import FortunePredictions from "./components/FortunePredictions";
import AuspiciousTimes from "./components/AuspiciousTimes";

export default function App() {
  const [currentLanguage, setLanguage] = useState<SupportedLanguage>("en");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [predictionResult, setPredictionResult] = useState<AstrologyResponse | null>(null);
  
  // Store the last inputs so we can auto-regenerate on language changes
  const [lastInputs, setLastInputs] = useState<UserInput | null>(null);
  
  // Control results view active tab
  const [activeTab, setActiveTab] = useState<"profile" | "predictions" | "kundali" | "muhurat">("profile");

  const t = translations[currentLanguage];

  // If user changes the language on the results page, auto-regenerate the prediction
  useEffect(() => {
    if (lastInputs && lastInputs.language !== currentLanguage) {
      const updatedInputs = { ...lastInputs, language: currentLanguage };
      setLastInputs(updatedInputs);
      fetchPrediction(updatedInputs);
    }
  }, [currentLanguage]);

  const fetchPrediction = async (inputs: UserInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/astrology/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error("Failed to load predictions from server.");
      }

      const data: AstrologyResponse = await response.json();
      setPredictionResult(data);
    } catch (err: any) {
      console.error(err);
      setError(t.fetchError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (inputs: UserInput) => {
    setLastInputs(inputs);
    fetchPrediction(inputs);
  };

  const handleBackToForm = () => {
    setPredictionResult(null);
    setLastInputs(null);
    setError(null);
    setActiveTab("profile");
  };

  return (
    <div className="min-h-screen bg-[#0A0B10] text-[#E0E0E0] font-sans selection:bg-[#D4AF37]/30 selection:text-white">
      {/* Decorative Top Sun / Mandala Header Vector */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#0F111A] to-transparent pointer-events-none overflow-hidden">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[500px] h-[500px] border border-white/5 rounded-full flex items-center justify-center opacity-40">
          <div className="w-[400px] h-[400px] border border-dashed border-white/10 rounded-full flex items-center justify-center">
            <div className="w-80 h-80 border border-[#D4AF37]/10 rounded-full flex items-center justify-center">
              <div className="w-64 h-64 border border-[#D4AF37]/20 rounded-full flex items-center justify-center">
                <Orbit className="w-12 h-12 text-[#D4AF37] opacity-60 animate-spin-slow" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Top Branding Section */}
        <header className="text-center mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-4 shadow-[0_0_15px_rgba(212,175,55,0.08)]"
          >
            <Compass className="w-3.5 h-3.5 text-[#D4AF37] animate-spin-slow" />
            <span>Indian Vedic Astrology System</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif tracking-widest text-[#D4AF37] mb-3 uppercase"
          >
            {t.appTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            {t.appSubtitle}
          </motion.p>
        </header>

        {/* Content Area */}
        <main>
          <AnimatePresence mode="wait">
            {!predictionResult ? (
              // Form Input View
              <motion.div
                key="input-form"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3 }}
              >
                <VedicForm
                  onSubmit={handleFormSubmit}
                  isLoading={isLoading}
                  translations={t}
                  currentLanguage={currentLanguage}
                  setLanguage={setLanguage}
                />
              </motion.div>
            ) : (
              // Prediction Results View
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Result Page Top Bar / User Card Summary */}
                <div className="bg-[#0F111A]/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <button
                      onClick={handleBackToForm}
                      className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-[#D4AF37] border border-white/10 transition-colors cursor-pointer shrink-0"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="p-1 bg-white/5 rounded text-[#D4AF37]">
                          <User className="w-4 h-4" />
                        </span>
                        <h2 className="text-xl font-extrabold text-white font-sans tracking-wide">
                          {lastInputs?.name}
                        </h2>
                        <span className="text-[10px] bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                          {lastInputs?.gender === "Male" ? t.genderMale : lastInputs?.gender === "Female" ? t.genderFemale : t.genderOther}
                        </span>
                      </div>
                      
                      {/* Birth Details summary subtitle */}
                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-semibold text-gray-400">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="w-3.5 h-3.5 text-[#D4AF37]" />
                          {lastInputs?.dob}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                          {lastInputs?.tob}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                          {lastInputs?.pob}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Inline Language Selector for Results Page */}
                  <div className="flex items-center gap-2 self-stretch md:self-auto justify-end border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
                    <span className="p-1.5 bg-white/5 rounded text-[#D4AF37]">
                      <Languages className="w-4 h-4" />
                    </span>
                    <select
                      value={currentLanguage}
                      onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
                      className="text-xs font-bold text-white border border-white/10 bg-[#0F111A] rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#D4AF37]/50 cursor-pointer"
                    >
                      <option value="en" className="bg-[#0F111A]">English</option>
                      <option value="hi" className="bg-[#0F111A]">हिन्दी</option>
                      <option value="kn" className="bg-[#0F111A]">ಕನ್ನಡ</option>
                      <option value="ta" className="bg-[#0F111A]">தமிழ்</option>
                    </select>
                  </div>
                </div>

                {/* Tab Navigation Menu for predictions details */}
                <div className="flex border-b border-white/10 overflow-x-auto pb-px gap-2 sm:gap-6 no-scrollbar">
                  {[
                    { id: "profile" as const, label: t.tabProfile, icon: Compass },
                    { id: "predictions" as const, label: t.tabPredictions, icon: FileText },
                    { id: "kundali" as const, label: t.tabKundali, icon: Orbit },
                    { id: "muhurat" as const, label: t.tabMuhurat, icon: Activity },
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2.5 px-4 py-3.5 border-b-2 font-bold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#D4AF37] text-[#D4AF37] scale-[1.01]"
                            : "border-transparent text-gray-400 hover:text-white hover:border-white/20"
                        }`}
                      >
                        <TabIcon className={`w-4 h-4 ${isSelected ? "text-[#D4AF37]" : "text-gray-500"}`} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Results Pane rendering */}
                <div className="bg-[#0F111A]/80 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl p-6 sm:p-8 min-h-[350px]">
                  <AnimatePresence mode="wait">
                    {activeTab === "profile" && (
                      <motion.div
                        key="profile-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                      >
                        <ProfileDetails
                          profile={predictionResult.profile}
                          language={currentLanguage}
                          translations={t}
                        />
                      </motion.div>
                    )}

                    {activeTab === "predictions" && (
                      <motion.div
                        key="predictions-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                      >
                        <FortunePredictions
                          predictions={predictionResult.predictions}
                          translations={t}
                        />
                      </motion.div>
                    )}

                    {activeTab === "kundali" && (
                      <motion.div
                        key="kundali-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                      >
                        <KundaliChart
                          data={predictionResult.kundali}
                          language={currentLanguage}
                          translations={t}
                        />
                      </motion.div>
                    )}

                    {activeTab === "muhurat" && (
                      <motion.div
                        key="muhurat-tab"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                      >
                        <AuspiciousTimes
                          muhurat={predictionResult.muhurat}
                          translations={t}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom navigation CTA */}
                <div className="flex justify-center pt-4">
                  <button
                    onClick={handleBackToForm}
                    className="flex items-center gap-2 cursor-pointer bg-white/5 hover:bg-white/10 text-[#D4AF37] font-bold py-3 px-6 rounded-2xl transition-all border border-[#D4AF37]/30"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.reConsultBtn}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Callout Overlay */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:w-96 bg-red-950/90 backdrop-blur-md border border-red-800/40 shadow-2xl p-4 rounded-2xl z-50 flex gap-3"
              >
                <div className="text-red-400 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-red-300 uppercase tracking-widest">Cosmic Connection Interrupted</h4>
                  <p className="text-xs text-red-200/80 leading-relaxed font-semibold">{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
