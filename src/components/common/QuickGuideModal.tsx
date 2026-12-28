import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Library,
  Sparkles,
  X,
} from 'lucide-react';

interface QuickGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const GUIDE_STEPS = [
  {
    step: 'Step 1',
    title: 'Daily Words & Verb Forms Seekhein',
    subtitle: 'Roz sirf 5–10 words aur V1–V2–V3 forms dekhein aur Listen par tap karke pronunciation sunein.',
    actionLabel: 'Open Vocabulary',
    path: '/vocabulary',
    icon: Library,
    time: '3 min',
  },
  {
    step: 'Step 2',
    title: 'Tenses & Modals se Sentences Banayein',
    subtitle: 'Kisi bhi Tense me "1. Introduction → 2. Formula → 4. Make Sentences" follow karein. Quick revision ke liye Cheat Sheet kholein.',
    actionLabel: 'Open Tenses',
    path: '/tenses',
    icon: GraduationCap,
    time: '5 min',
  },
  {
    step: 'Step 3',
    title: 'Stories Padhein aur Daily Baat-Cheet Bolein',
    subtitle: 'Story padhte waqt kisi bhi word par click karein — turant Hindi meaning milega. Conversations me Office, Friends aur Interview dialogues practice karein.',
    actionLabel: 'Open Stories',
    path: '/reading',
    icon: BookOpen,
    time: '5 min',
  },
  {
    step: 'Step 4',
    title: 'Translator & Weekly Test se Check Karein',
    subtitle: 'Apna likha hua English sentence Translator me verify karein, aur haftey me ek baar chhota Weekly Test dein.',
    actionLabel: 'Open Weekly Test',
    path: '/weekly-test',
    icon: ClipboardCheck,
    time: '5 min',
  },
];

export const QuickGuideModal: React.FC<QuickGuideModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();

  if (!open) return null;

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Englify Start Guide"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-3xl max-h-[88vh] overflow-hidden maplitho-book-sheet flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#705634]/20 bg-[#f2e8d0]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#9a3412] text-[#fbf5e6] flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1f1912]">
                Shuru Kaise Karein? · Quick Guide
              </h2>
              <p className="text-xs text-[#5c4e3d] font-hindi">
                Roz sirf 15 minute in 4 simple steps me English practice karein
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close guide"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#fbf5e6] hover:bg-[#e8dac0] border border-[#cbb793] text-[#1f1912] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 space-y-3.5">
          {GUIDE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-xl bg-[#f3ead3] border border-[#cbb793] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-lg bg-[#fbf5e6] border border-[#cbb793] text-[#9a3412] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#9a3412] text-[#fbf5e6]">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-bold text-[#0f5257]">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#1f1912]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4e4234] leading-relaxed font-hindi">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => goTo(item.path)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9a3412] hover:bg-[#7c2d12] text-[#fbf5e6] text-xs font-bold shrink-0 self-start sm:self-center transition-colors shadow-sm"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}

          <div className="rounded-xl bg-[#fbf5e6] border border-[#cbb793] p-3.5 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs text-[#4e4234]">
              <Sparkles className="w-4 h-4 text-[#0f5257] shrink-0" />
              <span className="font-hindi">
                <strong>Pro Tip:</strong> Kisi bhi page par kisi bhi English word par click karein ya upar <strong>Smart Word</strong> search use karein — turant Hindi meaning milega!
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#0f5257] hover:bg-[#0b3e42] text-[#fbf5e6] text-xs font-bold transition-colors shrink-0"
            >
              Samajh Gaya, Shuru Karein!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
