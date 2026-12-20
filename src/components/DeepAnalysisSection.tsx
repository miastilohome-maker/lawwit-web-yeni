import { useState } from 'react';
import { DEEP_ANALYSIS_STEPS, DeepStep } from '../data/lawwitData';

function StepThumbnail({ type }: { type: DeepStep['visualType'] }) {
  return (
    <div className="w-full sm:w-44 h-[84px] rounded-[8px] bg-gradient-to-br from-[#07182F] via-[#102846] to-[#1A3F75] flex items-center justify-center shrink-0 p-3">
      {type === 'context' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <rect x="20" y="10" width="52" height="36" rx="6" fill="#2165D5" fillOpacity="0.4" stroke="#77A9F8" strokeWidth="1.8" />
          <text x="46" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700">?</text>
          <line x1="80" y1="20" x2="104" y2="20" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="30" x2="98" y2="30" stroke="#77A9F8" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="40" x2="104" y2="40" stroke="#77A9F8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {type === 'rag' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <ellipse cx="42" cy="16" rx="18" ry="6" fill="#2165D5" fillOpacity="0.45" stroke="#77A9F8" strokeWidth="1.8" />
          <path d="M24 16V42C24 45.5 32 48 42 48C52 48 60 45.5 60 42V16" stroke="#77A9F8" strokeWidth="1.8" />
          <path d="M24 29C24 32.5 32 35 42 35C52 35 60 32.5 60 29" stroke="#77A9F8" strokeWidth="1.5" />
          <rect x="72" y="16" width="32" height="28" rx="5" fill="#07182F" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="78" y1="26" x2="98" y2="26" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="78" y1="34" x2="92" y2="34" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
      {type === 'agents' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <circle cx="34" cy="30" r="14" fill="#2165D5" fillOpacity="0.4" stroke="#77A9F8" strokeWidth="1.8" />
          <circle cx="86" cy="30" r="14" fill="#2165D5" fillOpacity="0.4" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M52 26H68M64 22L68 26L64 30" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M68 34H52M56 30L52 34L56 38" stroke="#77A9F8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {type === 'synthesis' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <rect x="20" y="12" width="22" height="14" rx="3" stroke="#77A9F8" strokeWidth="1.8" />
          <rect x="20" y="34" width="22" height="14" rx="3" stroke="#77A9F8" strokeWidth="1.8" />
          <path d="M42 19L64 30L42 41" stroke="#77A9F8" strokeWidth="1.8" />
          <rect x="64" y="14" width="38" height="32" rx="6" fill="#2165D5" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="72" y1="25" x2="94" y2="25" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="72" y1="34" x2="88" y2="34" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
      {type === 'grounding' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <rect x="34" y="10" width="52" height="40" rx="7" fill="#2165D5" fillOpacity="0.4" stroke="#77A9F8" strokeWidth="1.8" />
          <path d="M50 30L57 37L72 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {type === 'answer' && (
        <svg viewBox="0 0 120 60" className="w-28 h-12" fill="none">
          <circle cx="30" cy="30" r="8" fill="#FFFFFF" />
          <circle cx="84" cy="16" r="6" stroke="#77A9F8" strokeWidth="1.8" />
          <circle cx="84" cy="30" r="6" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="84" cy="44" r="6" stroke="#77A9F8" strokeWidth="1.8" />
          <path d="M38 30L78 16M38 30H78M38 30L78 44" stroke="#77A9F8" strokeWidth="1.6" />
        </svg>
      )}
    </div>
  );
}

export default function DeepAnalysisSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="derin-analiz"
      className="scroll-mt-20 bg-[#F5F7FA] py-16 lg:py-22 border-y border-[#E1E8F0]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#64748B] mb-3">
            SADECE CHATBOT DEĞİL — 6&apos;LI HUKUK BEYNİ
          </p>
          <h2 className="text-[30px] sm:text-[36px] lg:text-[38px] font-bold tracking-tight text-[#142239] leading-[1.18]">
            Derin Analiz nasıl çalışır?
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[#64748B] leading-[1.65]">
            Karmaşık bir hukuki soruda tek bir cevap üretmez; araştırır, tartışır, sentezler ve her
            iddiayı kaynağa bağlar.
          </p>
        </div>

        {/* Standardized 6 Steps with Clear Vertical Step Connector */}
        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-8 bottom-8 w-px bg-[#E1E8F0]"
          />

          <div className="space-y-4">
            {DEEP_ANALYSIS_STEPS.map((step, index) => {
              const isSelected = activeIndex === index;
              return (
                <div key={step.stepLabel} className="relative sm:pl-14">
                  {/* Step Connector Node */}
                  <span
                    aria-hidden="true"
                    className={`hidden sm:flex absolute left-[15px] top-1/2 -translate-y-1/2 w-[19px] h-[19px] rounded-full border-2 items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#2165D5] border-[#2165D5]'
                        : 'bg-white border-[#77A9F8]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-[#2165D5]'
                      }`}
                    />
                  </span>

                  <article
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`min-h-[120px] bg-white border rounded-[10px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#2165D5] shadow-[0_6px_18px_rgba(33,101,213,0.08)]'
                        : 'border-[#E1E8F0] shadow-[0_1px_2px_rgba(7,24,47,0.03)] hover:border-[#77A9F8]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[12px] font-mono font-semibold tracking-wider text-[#2165D5]">
                        {step.stepLabel}
                      </div>
                      <h3 className="mt-1 text-[19px] font-semibold tracking-tight text-[#142239]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-[#64748B] leading-[1.6]">
                        {step.description}
                      </p>
                    </div>
                    <StepThumbnail type={step.visualType} />
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
