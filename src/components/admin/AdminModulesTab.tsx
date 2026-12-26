import React, { useState } from 'react';
import { Plus, Trash2, Check, Layers, BookOpen, X } from 'lucide-react';
import { VocabCategory } from '../../types/vocabulary.types';
import { ModalCategoryId, ModalItem, ModalVerbType } from '../../types/modals.types';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

const MODAL_CATEGORY_OPTIONS: { id: ModalCategoryId; label: string }[] = [
  { id: 'ability', label: 'Ability (Can / Could)' },
  { id: 'permission', label: 'Permission (May / Could)' },
  { id: 'possibility', label: 'Possibility (Might / May)' },
  { id: 'obligation', label: 'Obligation (Must / Have to)' },
  { id: 'advice', label: 'Advice (Should / Ought to)' },
  { id: 'offers_future', label: 'Offers & Future (Will / Would)' },
  { id: 'past_habits', label: 'Past Habits (Used to / Would)' },
];

export const AdminModulesTab: React.FC = () => {
  const {
    allVocabCategories,
    allModals,
    cms,
    saveVocabCategory,
    deleteVocabCategory,
    saveModalLesson,
    deleteModalLesson,
  } = useAdmin();
  const { isDark } = useTheme();

  const [toast, setToast] = useState<string | null>(null);
  const [showCatForm, setShowCatForm] = useState(false);
  const [showModalForm, setShowModalForm] = useState(false);

  // Category Form State
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catColor, setCatColor] = useState('purple');

  // Modal Lesson Form State
  const [modalWord, setModalWord] = useState('');
  const [modalNeg, setModalNeg] = useState('');
  const [modalType, setModalType] = useState<ModalVerbType>('semi');
  const [modalCefr, setModalCefr] = useState<'A1' | 'A2' | 'B1' | 'B2'>('B1');
  const [modalCat, setModalCat] = useState<ModalCategoryId>('advice');
  const [modalMeaning, setModalMeaning] = useState('');
  const [modalHindi, setModalHindi] = useState('');
  const [modalTagline, setModalTagline] = useState('');
  const [formulaPos, setFormulaPos] = useState('Subject + modal + V1 + Object');
  const [formulaNeg, setFormulaNeg] = useState('Subject + modal + not + V1 + Object');
  const [formulaQue, setFormulaQue] = useState('Modal + Subject + V1 + Object?');
  const [useTitle, setUseTitle] = useState('');
  const [useExEn, setUseExEn] = useState('');
  const [useExHi, setUseExHi] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const slug = catName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const cat: VocabCategory = {
      id: `mod-${slug || Date.now()}`,
      name: catName.trim(),
      description: catDesc.trim() || 'Custom vocabulary module added from Admin Studio.',
      iconName: 'BookOpen',
      color: catColor,
      totalWords: 0,
      learnedWords: 0,
      subcategories: [],
    };
    saveVocabCategory(cat);
    setCatName('');
    setCatDesc('');
    setShowCatForm(false);
    notify(`Vocabulary module "${cat.name}" created!`);
  };

  const handleCreateModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalWord.trim() || !modalMeaning.trim()) return;

    const cleanWord = modalWord.trim();
    const id = `adm-m-${cleanWord.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const item: ModalItem = {
      id,
      word: cleanWord,
      pastOrNegativeForm: modalNeg.trim() || `${cleanWord} not`,
      type: modalType,
      cefrLevel: modalCefr,
      categories: [modalCat],
      color: 'violet',
      meaning: modalMeaning.trim(),
      hindiMeaning: modalHindi.trim() || modalMeaning.trim(),
      shortTagline: modalTagline.trim() || modalMeaning.trim(),
      formula: {
        positive: formulaPos.trim(),
        negative: formulaNeg.trim(),
        question: formulaQue.trim(),
      },
      uses: [
        {
          title: useTitle.trim() || `Using "${cleanWord}" in daily English`,
          hindiTitle: modalHindi.trim() || cleanWord,
          explanation: modalMeaning.trim(),
          example: useExEn.trim() || `You ${cleanWord.toLowerCase()} practice English daily.`,
          exampleHindi: useExHi.trim() || 'आपको रोज़ अंग्रेज़ी का अभ्यास करना चाहिए।',
          tone: 'Standard',
        },
      ],
      sentences: [
        {
          id: `${id}-s1`,
          type: 'positive',
          english: useExEn.trim() || `You ${cleanWord.toLowerCase()} speak clearly during meetings.`,
          hindi: useExHi.trim() || 'आपको मीटिंग में स्पष्ट बोलना चाहिए।',
          situation: 'Daily Practice',
        },
      ],
      commonMistakes: [],
      quiz: [],
    };

    saveModalLesson(item);
    setModalWord('');
    setModalNeg('');
    setModalMeaning('');
    setModalHindi('');
    setModalTagline('');
    setUseTitle('');
    setUseExEn('');
    setUseExHi('');
    setShowModalForm(false);
    notify(`Modal lesson "${item.word}" published to Modals Studio!`);
  };

  const customCatIds = new Set(cms.customCategories.map((c) => c.id));
  const customModalIds = new Set(cms.customModals.map((m) => m.id));

  return (
    <div className="space-y-6">
      {toast && (
        <div
          className={cn(
            'px-4 py-3 rounded-xl border text-xs font-bold flex items-center gap-2',
            isDark
              ? 'bg-emerald-500/20 border-emerald-400/35 text-emerald-200'
              : 'bg-emerald-700/12 border-emerald-700/30 text-emerald-900'
          )}
        >
          <Check className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* SECTION 1: Vocabulary Modules / Chapters */}
      <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-orange-400" />
              <span>Vocabulary Modules & Chapters ({allVocabCategories.length})</span>
            </h3>
            <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
              Create new topic modules (e.g. Medical English, Cricket, Travel Phrases) for Vocabulary Hub.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCatForm((v) => !v)}
            className={adminPrimaryBtnClass(isDark)}
          >
            <Plus className="w-4 h-4" />
            <span>New Vocab Module</span>
          </button>
        </div>

        {showCatForm && (
          <form onSubmit={handleCreateCategory} className={adminSubCardClass(isDark, 'p-4 space-y-3 animate-pop-in')}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider">Create Vocabulary Module</span>
              <button type="button" onClick={() => setShowCatForm(false)} className="opacity-70 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={adminLabelClass(isDark)}>Module Name *</label>
                <input
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Startup & Freelancing"
                  className={adminInputClass(isDark)}
                />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Accent Color</label>
                <select
                  value={catColor}
                  onChange={(e) => setCatColor(e.target.value)}
                  className={adminInputClass(isDark)}
                >
                  <option value="purple">Purple</option>
                  <option value="cyan">Cyan</option>
                  <option value="emerald">Emerald</option>
                  <option value="amber">Amber</option>
                  <option value="rose">Rose</option>
                </select>
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Description</label>
                <input
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Short description of this topic..."
                  className={adminInputClass(isDark)}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button type="submit" className={adminPrimaryBtnClass(isDark)}>
                <Check className="w-4 h-4" />
                <span>Create Module</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {allVocabCategories.map((cat) => {
            const isCustom = customCatIds.has(cat.id);
            return (
              <div key={cat.id} className={adminSubCardClass(isDark, 'p-3.5 flex items-start justify-between gap-2')}>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm truncate">{cat.name}</span>
                    {isCustom && (
                      <span
                        className={cn(
                          'text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border shrink-0',
                          isDark
                            ? 'bg-purple-500/20 text-purple-200 border-purple-400/35'
                            : 'bg-purple-700/12 text-purple-800 border-purple-700/25'
                        )}
                      >
                        CUSTOM
                      </span>
                    )}
                  </div>
                  <p className="text-xs opacity-75 line-clamp-2 mt-1">{cat.description}</p>
                </div>
                {isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteVocabCategory(cat.id);
                      notify(`Module "${cat.name}" removed.`);
                    }}
                    className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 shrink-0"
                    title="Delete custom module"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Modals Grammar Studio Lessons */}
      <div className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-4')}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>Modals Studio Lessons ({allModals.length})</span>
            </h3>
            <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
              Add new modal/semi-modal lessons (e.g. Ought to, Need to, Dare, Had better) directly into Modals Studio.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowModalForm((v) => !v)}
            className={adminSecondaryBtnClass(isDark)}
          >
            <Plus className="w-4 h-4" />
            <span>Add Modal Lesson</span>
          </button>
        </div>

        {showModalForm && (
          <form onSubmit={handleCreateModal} className={adminSubCardClass(isDark, 'p-4 space-y-3 animate-pop-in')}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className={adminLabelClass(isDark)}>Modal Word *</label>
                <input
                  required
                  value={modalWord}
                  onChange={(e) => setModalWord(e.target.value)}
                  placeholder="e.g. Had better"
                  className={adminInputClass(isDark)}
                />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Negative Form</label>
                <input
                  value={modalNeg}
                  onChange={(e) => setModalNeg(e.target.value)}
                  placeholder="e.g. had better not"
                  className={adminInputClass(isDark)}
                />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Type / CEFR</label>
                <div className="flex gap-2">
                  <select
                    value={modalType}
                    onChange={(e) => setModalType(e.target.value as ModalVerbType)}
                    className={adminInputClass(isDark)}
                  >
                    <option value="pure">Pure</option>
                    <option value="semi">Semi</option>
                  </select>
                  <select
                    value={modalCefr}
                    onChange={(e) => setModalCefr(e.target.value as 'A1' | 'A2' | 'B1' | 'B2')}
                    className={adminInputClass(isDark)}
                  >
                    <option value="A1">A1</option>
                    <option value="A2">A2</option>
                    <option value="B1">B1</option>
                    <option value="B2">B2</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Category</label>
                <select
                  value={modalCat}
                  onChange={(e) => setModalCat(e.target.value as ModalCategoryId)}
                  className={adminInputClass(isDark)}
                >
                  {MODAL_CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={adminLabelClass(isDark)}>English Meaning *</label>
                <input
                  required
                  value={modalMeaning}
                  onChange={(e) => setModalMeaning(e.target.value)}
                  placeholder="Strong advice or warning"
                  className={adminInputClass(isDark)}
                />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Hindi Meaning</label>
                <input
                  value={modalHindi}
                  onChange={(e) => setModalHindi(e.target.value)}
                  placeholder="बेहतर होगा कि..."
                  className={adminInputClass(isDark, 'font-hindi')}
                />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Tagline</label>
                <input
                  value={modalTagline}
                  onChange={(e) => setModalTagline(e.target.value)}
                  placeholder="Short punchy tagline..."
                  className={adminInputClass(isDark)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={adminLabelClass(isDark)}>Positive Formula</label>
                <input value={formulaPos} onChange={(e) => setFormulaPos(e.target.value)} className={adminInputClass(isDark)} />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Negative Formula</label>
                <input value={formulaNeg} onChange={(e) => setFormulaNeg(e.target.value)} className={adminInputClass(isDark)} />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Question Formula</label>
                <input value={formulaQue} onChange={(e) => setFormulaQue(e.target.value)} className={adminInputClass(isDark)} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={adminLabelClass(isDark)}>Use Case Title</label>
                <input value={useTitle} onChange={(e) => setUseTitle(e.target.value)} placeholder="Urgent Advice" className={adminInputClass(isDark)} />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Example (English)</label>
                <input value={useExEn} onChange={(e) => setUseExEn(e.target.value)} placeholder="You had better leave now." className={adminInputClass(isDark)} />
              </div>
              <div>
                <label className={adminLabelClass(isDark)}>Example (Hindi)</label>
                <input value={useExHi} onChange={(e) => setUseExHi(e.target.value)} placeholder="बेहतर होगा कि आप अभी निकलें।" className={adminInputClass(isDark, 'font-hindi')} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowModalForm(false)} className={adminSecondaryBtnClass(isDark)}>
                Cancel
              </button>
              <button type="submit" className={adminPrimaryBtnClass(isDark)}>
                <Check className="w-4 h-4" />
                <span>Publish Modal Lesson</span>
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {allModals.map((m) => {
            const isCustom = customModalIds.has(m.id);
            return (
              <div key={m.id} className={adminSubCardClass(isDark, 'p-3.5 flex items-start justify-between gap-2')}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm">{m.word}</span>
                    <span className="text-[10px] opacity-70 uppercase">{m.cefrLevel} · {m.type}</span>
                    {isCustom && (
                      <span
                        className={cn(
                          'text-[9px] font-extrabold px-1.5 py-0.5 rounded-full border',
                          isDark
                            ? 'bg-purple-500/20 text-purple-200 border-purple-400/35'
                            : 'bg-purple-700/12 text-purple-800 border-purple-700/25'
                        )}
                      >
                        CUSTOM
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-hindi opacity-80 truncate mt-0.5">{m.hindiMeaning}</p>
                  <p className="text-[11px] opacity-65 truncate mt-0.5">{m.meaning}</p>
                </div>
                {isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteModalLesson(m.id);
                      notify(`Modal "${m.word}" deleted.`);
                    }}
                    className="p-1.5 rounded-lg border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
