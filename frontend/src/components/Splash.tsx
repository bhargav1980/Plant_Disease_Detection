import { useEffect, useState } from "react";
import { useTranslation } from "../lib/i18n";
import logo from "../assets/logo.png";

export const Splash = ({ onDone }: { onDone: () => void }) => {
  const { t } = useTranslation();
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 1800);
    const t2 = setTimeout(onDone, 2300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#22c55e] transition-all duration-500 ${leaving ? "opacity-0 scale-105" : "opacity-100 scale-100"}`}
    >
      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700">
        <div className="w-32 h-32 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-6 bg-white rounded-full mb-8 relative">
          <div className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping opacity-20" />
          <img src={logo} alt="PlantNetra" className="w-full h-full object-contain relative z-10" />
        </div>
        <div className="text-center text-white">
          <h1 className="text-5xl font-black tracking-tight drop-shadow-sm">PlantNetra</h1>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <div className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
          </div>
          <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-white/70">{t('splash.loading')}</p>
        </div>
      </div>
    </div>
  );
};