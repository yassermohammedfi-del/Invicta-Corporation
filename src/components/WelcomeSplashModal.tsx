import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext.tsx';

export const WelcomeSplashModal: React.FC = () => {
  const { lang, siteConfig, introSplashOpen, closeIntroSplash } = useApp();

  if (!introSplashOpen) return null;

  const members = siteConfig.members;
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A0F]/95 backdrop-blur-2xl p-4 overflow-y-auto">
      <div className="relative mx-auto max-w-6xl w-full rounded-2xl border border-[#2B3748] bg-[#0E141C] shadow-2xl overflow-hidden my-auto text-[#E6EDF3]">
        
        {/* Background ambient glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#008080]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#B8783A]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] relative z-10">
          
          {/* Left Side: 5 Tilted Student Cards Collage (matching reference image layout) */}
          <div className="lg:col-span-5 relative bg-[#111821]/85 p-6 flex flex-col justify-center border-e border-[#212A36] overflow-hidden">
            <div className="relative w-full h-[520px] flex items-center justify-center">
              {members.map((member, idx) => {
                const offsets = [
                  'top-2 left-4 rotate-[-4deg] scale-95 z-20',
                  'top-16 right-2 rotate-[3deg] scale-95 z-30',
                  'top-44 left-8 rotate-[2deg] scale-95 z-25',
                  'top-64 right-6 rotate-[-3deg] scale-95 z-35',
                  'top-92 left-12 rotate-[4deg] scale-90 z-15',
                ];
                return (
                  <div
                    key={member.id}
                    className={`absolute w-36 sm:w-44 rounded-xl overflow-hidden border-2 border-[#008080] bg-[#0B1016] shadow-2xl transition-transform hover:scale-105 hover:rotate-0 hover:z-50 ${offsets[idx] || ''}`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#0B1016]">
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.nameAr}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-mono text-xl font-bold text-[#E2B978]">
                          {member.numberLabel}
                        </div>
                      )}
                    </div>
                    <div className="bg-[#131B24] px-2 py-1.5 text-center border-t border-[#212A36]">
                      <p className="text-[10px] font-bold text-white truncate">{member.nameAr}</p>
                      <p className="text-[9px] font-mono text-[#008080]">{member.catalogCode}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Project Details, Title, Student List & Enter Arrow Button */}
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B8783A]/50 bg-[#B8783A]/15 px-3.5 py-1 text-xs font-mono font-semibold text-[#E2B978]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'المشروع الأول · البرمجة والذكاء الاصطناعي 2026–2027' : 'Programming & AI Project 2026–2027'}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-mono">
                  COMPUTING & BEYOND
                </h1>

                <h2 className="text-base sm:text-xl font-bold text-[#E2B978] leading-snug">
                  {lang === 'ar'
                    ? 'قانون مور وطاقة الخوادم: بين كفاءة المعالجات والطلب المتزايد على الحوسبة'
                    : "Moore's Law and Server Energy: Between Processor Efficiency and Rising Demand"}
                </h2>
              </div>

              {/* Student Names & Tasks list */}
              <div className="space-y-2.5 rounded-xl border border-[#212A36] bg-[#131B24] p-4">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#008080]">
                  {lang === 'ar' ? 'فريق العمل والباحثون المشاركون:' : 'Research Team Participants:'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {members.map((m) => (
                    <div key={m.id} className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-[#B8783A]">{m.numberLabel}.</span>
                      <span className="text-[#C5D1DE] truncate" title={m.nameAr}>{m.nameAr}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Enter Button with Arrow */}
            <div className="flex items-center justify-between border-t border-[#212A36] pt-6">
              <span className="text-xs font-mono text-[#8B98A8]">
                {lang === 'ar' ? 'وزارة التربية والتعليم المصرية · الصف الثاني بكالوريا' : 'Ministry of Education · Grade 11'}
              </span>

              <button
                type="button"
                onClick={closeIntroSplash}
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#008080] to-[#00A8A8] px-8 py-4 text-sm font-bold text-white shadow-xl hover:opacity-95 transition-all cursor-pointer transform hover:scale-105"
              >
                <span>{lang === 'ar' ? 'دخول الموقع' : 'Enter Website'}</span>
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
