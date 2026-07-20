import { useState } from "react";
import { AlertCircle, Leaf, ShieldCheck, Sparkles, Stethoscope, Package, ChevronRight, Info } from "lucide-react";
import { cn } from "../lib/utils";
import { useTranslation } from "../lib/i18n";

export interface DetectionInfo {
  overview: string;
  causes: string[];
  cures: string[];
  prevention: string[];
  products: { name: string; type: string; usage: string }[];
}

export interface Detection {
  disease: string;
  confidence: number;
  severity: string;
  info: DetectionInfo | null;
}

export interface DetectionResult {
  status: string;
  plant: string;
  detections: Detection[];
  // For backwards compatibility
  detection?: any;
  info?: any;
}

const Section = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-card dark:bg-gray-900/80 rounded-[28px] border border-gray-100 dark:border-gray-800 p-6 shadow-sm mb-4 animate-fade-in backdrop-blur-sm">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-[#22c55e] flex items-center justify-center text-white shadow-sm">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-xl font-black text-gray-800 dark:text-gray-100">{title}</h3>
    </div>
    {children}
  </div>
);

export const ResultView = ({
  image,
  plant,
  result,
  onReset,
}: {
  image: string;
  plant: string;
  result: DetectionResult;
  onReset: () => void;
}) => {
  const { t, language } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Backwards compatibility for if the backend hasn't been restarted with the new code
  const detections = result.detections || (
    result.detection ? [
      {
        disease: result.detection.disease,
        confidence: result.detection.confidence,
        severity: result.detection.severity,
        info: result.info
      }
    ] : []
  );

  const activeDetection = detections[selectedIndex] || detections[0];
  
  // Safety check to prevent white screen
  if (!activeDetection) {
    return (
      <div className="bg-card dark:bg-gray-900 rounded-[28px] border border-red-100 dark:border-red-900/30 p-8 text-center shadow-sm">
        <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Invalid Analysis Result</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Please restart your backend server to apply the latest updates.</p>
        <button onClick={onReset} className="mt-6 px-6 py-2 bg-gray-100 dark:bg-gray-800 rounded-full font-bold text-gray-600 dark:text-gray-300">Go Back</button>
      </div>
    );
  }

  const { disease, confidence, severity, info } = activeDetection;
  const isHealthy = disease.toLowerCase() === "healthy";

  const getDiseaseKey = (name: string) => {
    if (name === "Esca (Black Measles)") return "Esca";
    if (name === "Grape Black rot") return "Grape_Black_rot";
    if (name === "Grape Leaf blight") return "Grape_Leaf_blight";
    return name.replace(/\s+/g, '_');
  };
  const diseaseKey = getDiseaseKey(disease);

  const translateDisease = (text: string) => {
    let key = `disease.${getDiseaseKey(text)}`;
    if (text.toLowerCase() === "healthy") {
       key = "disease.Healthy";
    }
    const trans = t(key);
    
    if (trans === key) return text; 
    if (language === 'en') return trans;
    return `${text} (${trans})`;
  };

  return (
    <div className="pb-28">
      {/* Hero image with overlay */}
      <div className="relative rounded-[32px] overflow-hidden mb-6 shadow-xl animate-scale-in" style={{ aspectRatio: "4/3" }}>
        <img src={image} alt="Analyzed leaf" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-sm font-semibold mb-3">
            {plant}
          </span>
          <h2 className="text-3xl font-black leading-tight mb-4">{translateDisease(disease)}</h2>

          <div className="flex items-center justify-between text-sm font-bold mb-1">
            <span>Confidence</span>
            <span>{Math.round(confidence)}%</span>
          </div>
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-400 transition-all duration-1000"
              style={{ width: `${confidence}%` }}
            />
          </div>
          {!isHealthy && (
            <p className="mt-3 text-xs uppercase font-black tracking-widest text-white/75">
              Severity: {severity}
            </p>
          )}
        </div>
      </div>

      {/* Multiple Results Tab (if more than 1) */}
      {detections.length > 1 && (
        <section className="mb-6">
          <p className="mb-3 text-[11px] font-black uppercase tracking-widest text-gray-400 px-1">
            Other Potential Detections
          </p>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
            {detections.map((det, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all shrink-0 whitespace-nowrap",
                  selectedIndex === idx
                    ? "bg-[#22c55e] border-[#22c55e] text-white shadow-md shadow-green-100 dark:shadow-green-900/30"
                    : "bg-card dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-green-200 dark:hover:border-green-800"
                )}
              >
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  selectedIndex === idx ? "bg-white" : "bg-orange-400"
                )} />
                <span className="text-sm font-black italic">{translateDisease(det.disease)}</span>
                <span className={cn(
                  "text-[10px] font-bold px-1.5 py-0.5 rounded-lg",
                  selectedIndex === idx ? "bg-white/20" : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                )}>
                  {Math.round(det.confidence)}%
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Content */}
      {isHealthy ? (
        <div className="bg-card dark:bg-gray-900/80 rounded-[28px] border border-gray-100 dark:border-gray-800 p-8 text-center shadow-sm animate-fade-in mb-4 backdrop-blur-sm">
          <div className="inline-flex p-4 rounded-full bg-green-50 dark:bg-green-900/30 mb-4">
            <Leaf className="w-10 h-10 text-[#22c55e]" />
          </div>
          <h3 className="text-2xl font-black text-gray-800 dark:text-gray-100">{t('result.healthy.title')}</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
            {t('result.healthy.desc')}
          </p>
        </div>
      ) : info ? (
        <>
          <Section icon={Sparkles} title={t('result.overview')}>
            <div className="space-y-4">
              {language !== 'en' && (
                <p className="text-gray-800 dark:text-gray-100 font-bold leading-relaxed text-[16px]">
                  {t(`info.${diseaseKey}.overview`)}
                </p>
              )}
              <p className={cn(
                "leading-relaxed text-[14px]",
                language === 'en' ? "text-gray-600 dark:text-gray-300 text-[15px]" : "text-gray-400 dark:text-gray-500 italic border-l-2 border-gray-200 dark:border-gray-800 pl-4"
              )}>
                {info.overview}
              </p>
            </div>
          </Section>

          <Section icon={AlertCircle} title={t('result.causes')}>
            <div className="space-y-3">
              {language !== 'en' && (
                <div className="text-gray-800 dark:text-gray-100 font-bold leading-relaxed text-[15px] p-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-3">
                  {info.causes.map((c, i) => {
                    const transKey = `info.${diseaseKey}.causes.${i}`;
                    const translated = t(transKey);
                    if (translated === transKey) return null;
                    return <span key={`trans-${i}`}>{translated}{translated.endsWith('.') ? ' ' : '. '}</span>;
                  })}
                </div>
              )}
              <div className={cn("leading-relaxed p-4 rounded-2xl", language === 'en' ? "text-gray-600 dark:text-gray-300 text-[15px] bg-red-50/50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20" : "text-gray-500 dark:text-gray-400 text-[14px]")}>
                {info.causes.map((c, i) => (
                  <span key={i}>{c}{c.endsWith('.') ? ' ' : '. '}</span>
                ))}
              </div>
            </div>
          </Section>

          <Section icon={Stethoscope} title={t('result.cures')}>
            <div className="space-y-3">
              {language !== 'en' && (
                <div className="text-gray-800 dark:text-gray-100 font-bold leading-relaxed text-[15px] p-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-3">
                  {info.cures.map((c, i) => {
                    const transKey = `info.${diseaseKey}.cures.${i}`;
                    const translated = t(transKey);
                    if (translated === transKey) return null;
                    return <span key={`trans-${i}`}>{translated}{translated.endsWith('.') ? ' ' : '. '}</span>;
                  })}
                </div>
              )}
              <div className={cn("leading-relaxed p-4 rounded-2xl", language === 'en' ? "text-gray-600 dark:text-gray-300 text-[15px] bg-green-50/50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/20" : "text-gray-500 dark:text-gray-400 text-[14px]")}>
                {info.cures.map((c, i) => (
                  <span key={i}>{c}{c.endsWith('.') ? ' ' : '. '}</span>
                ))}
              </div>
            </div>
          </Section>

          <Section icon={ShieldCheck} title={t('result.prevention')}>
            <div className="space-y-3">
              {language !== 'en' && (
                <div className="text-gray-800 dark:text-gray-100 font-bold leading-relaxed text-[15px] p-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl mb-3">
                  {info.prevention.map((c, i) => {
                    const transKey = `info.${diseaseKey}.prevention.${i}`;
                    const translated = t(transKey);
                    if (translated === transKey) return null;
                    return <span key={`trans-${i}`}>{translated}{translated.endsWith('.') ? ' ' : '. '}</span>;
                  })}
                </div>
              )}
              <div className={cn("leading-relaxed p-4 rounded-2xl", language === 'en' ? "text-gray-600 dark:text-gray-300 text-[15px] bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20" : "text-gray-500 dark:text-gray-400 text-[14px]")}>
                {info.prevention.map((c, i) => (
                  <span key={i}>{c}{c.endsWith('.') ? ' ' : '. '}</span>
                ))}
              </div>
            </div>
          </Section>

          <Section icon={Package} title={t('result.products')}>
            <div className="space-y-4">
              {info.products.map((p, i) => (
                <div key={i} className="flex gap-4 items-start rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:bg-green-50/40 dark:hover:bg-green-900/10 transition-colors">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-[#22c55e] text-white font-black text-base flex items-center justify-center shadow-sm ring-4 ring-green-50 dark:ring-green-900/30">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div className="flex flex-col">
                        <span className="font-extrabold text-gray-800 dark:text-gray-100 text-base leading-tight">
                          {p.name}
                        </span>
                        {language !== 'en' && t(`info.${diseaseKey}.products.${i}.name`) !== `info.${diseaseKey}.products.${i}.name` && (
                          <span className="text-[14px] font-black text-[#22c55e] mt-0.5">
                            {t(`info.${diseaseKey}.products.${i}.name`)}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] uppercase font-black tracking-wider text-[#22c55e] bg-green-50 dark:bg-green-900/30 border border-green-100 dark:border-green-900/50 px-2 py-0.5 rounded-full whitespace-nowrap">
                        {p.type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-1">
                      {language !== 'en' && t(`info.${diseaseKey}.products.${i}.usage`) !== `info.${diseaseKey}.products.${i}.usage` && (
                        <span className="block italic text-gray-700 dark:text-gray-200 font-bold mb-1">
                          {t(`info.${diseaseKey}.products.${i}.usage`)}
                        </span>
                      )}
                      <span className={cn(language !== 'en' && "opacity-60")}>{p.usage}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </>
      ) : (
        <div className="bg-card dark:bg-gray-900/80 rounded-[28px] border border-gray-100 dark:border-gray-800 p-8 text-center shadow-sm animate-fade-in mb-4 backdrop-blur-sm">
          <div className="inline-flex p-4 rounded-full bg-orange-50 dark:bg-orange-900/30 mb-4">
            <Info className="w-10 h-10 text-orange-400" />
          </div>
          <h3 className="text-2xl font-black text-gray-800 dark:text-gray-100">Limited Info available</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
            We've detected {translateDisease(disease)}, but specific treatment details are being updated.
          </p>
        </div>
      )}

      {/* Sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-background dark:from-gray-950 via-background/95 dark:via-gray-950/95 to-transparent p-5 pb-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={onReset}
            className="w-full py-5 text-lg font-black text-white rounded-2xl bg-[#22c55e] hover:bg-[#14532d] active:scale-[0.98] transition-all shadow-lg shadow-green-200/50 dark:shadow-green-900/30"
          >
            {t('result.retake')}
          </button>
        </div>
      </div>
    </div>
  );
};