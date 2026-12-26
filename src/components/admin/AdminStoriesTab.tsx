import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Check,
  X,
  BookOpen,
  HelpCircle,
  Image as ImageIcon,
  Upload,
} from 'lucide-react';
import {
  StoryItem,
  StoryCategory,
  StoryParagraph,
  StoryImageLayout,
  ComprehensionQuestion,
} from '../../types/reading.types';
import { CEFRLevel } from '../../types/user.types';
import { useAdmin } from '../../context/AdminContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';
import { compressImageFileToDataUrl } from '../../utils/imageUpload';
import {
  adminCardClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryBtnClass,
  adminSecondaryBtnClass,
  adminSubCardClass,
} from './adminTheme';

const STORY_CATEGORY_LABELS: { id: StoryCategory; label: string }[] = [
  { id: 'daily_conversations', label: 'Daily Conversations' },
  { id: 'short_stories', label: 'Short Stories' },
  { id: 'inspirational', label: 'Inspirational' },
  { id: 'professional_business', label: 'Work & Business' },
  { id: 'news_articles', label: 'News & Articles' },
];

const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface ParagraphFormItem {
  englishText: string;
  hindiTranslation: string;
  imageUrl: string;
  imageCaption: string;
  imageLayout: StoryImageLayout;
}

interface StoryFormState {
  id?: string;
  title: string;
  hindiTitle: string;
  summary: string;
  coverImageUrl: string;
  coverImageCaption: string;
  category: StoryCategory;
  cefrLevel: CEFRLevel;
  paragraphs: ParagraphFormItem[];
  questions: {
    question: string;
    options: [string, string, string, string];
    correctOptionIndex: number;
    explanation: string;
  }[];
}

function createEmptyStoryForm(): StoryFormState {
  return {
    title: '',
    hindiTitle: '',
    summary: '',
    coverImageUrl: '',
    coverImageCaption: '',
    category: 'short_stories',
    cefrLevel: 'B1',
    paragraphs: [
      { englishText: '', hindiTranslation: '', imageUrl: '', imageCaption: '', imageLayout: 'right' },
      { englishText: '', hindiTranslation: '', imageUrl: '', imageCaption: '', imageLayout: 'right' },
    ],
    questions: [],
  };
}

export const AdminStoriesTab: React.FC = () => {
  const { stories, saveStory, deleteStory } = useAdmin();
  const { isDark } = useTheme();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<StoryFormState>(createEmptyStoryForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const openCreate = () => {
    setForm(createEmptyStoryForm());
    setShowForm(true);
  };

  const openEdit = (s: StoryItem) => {
    setForm({
      id: s.id,
      title: s.title,
      hindiTitle: s.hindiTitle,
      summary: s.summary,
      coverImageUrl: s.coverImageUrl ?? '',
      coverImageCaption: s.coverImageCaption ?? '',
      category: s.category,
      cefrLevel: s.cefrLevel,
      paragraphs: s.paragraphs.map((p) => ({
        englishText: p.englishText,
        hindiTranslation: p.hindiTranslation,
        imageUrl: p.imageUrl ?? '',
        imageCaption: p.imageCaption ?? '',
        imageLayout: p.imageLayout ?? 'right',
      })),
      questions: s.comprehensionQuestions.map((q) => ({
        question: q.question,
        options: [
          q.options[0] ?? '',
          q.options[1] ?? '',
          q.options[2] ?? '',
          q.options[3] ?? '',
        ],
        correctOptionIndex: q.correctOptionIndex,
        explanation: q.explanation,
      })),
    });
    setShowForm(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file);
      setForm((prev) => ({ ...prev, coverImageUrl: dataUrl }));
    } catch {
      notify('Could not process image file.');
    }
  };

  const handleParagraphImageUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 800, 0.8);
      setForm((prev) => {
        const next = [...prev.paragraphs];
        next[idx] = { ...next[idx], imageUrl: dataUrl };
        return { ...prev, paragraphs: next };
      });
    } catch {
      notify('Could not process paragraph image.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || saving) return;

    const validParagraphs = form.paragraphs.filter((p) => p.englishText.trim());
    if (validParagraphs.length === 0) return;

    setSaving(true);
    try {
      const storyId = form.id ?? `adm-st-${Date.now()}`;
      const paragraphs: StoryParagraph[] = validParagraphs.map((p, idx) => ({
        id: `${storyId}-p${idx + 1}`,
        paragraphIndex: idx + 1,
        englishText: p.englishText.trim(),
        hindiTranslation: p.hindiTranslation.trim() || 'हिंदी अनुवाद उपलब्ध नहीं है।',
        imageUrl: p.imageUrl.trim() || undefined,
        imageCaption: p.imageCaption.trim() || undefined,
        imageLayout: p.imageUrl.trim() ? p.imageLayout : undefined,
      }));

      const wordCount = paragraphs.reduce(
        (acc, p) => acc + p.englishText.split(/\s+/).filter(Boolean).length,
        0
      );

      const comprehensionQuestions: ComprehensionQuestion[] = form.questions
        .filter((q) => q.question.trim() && q.options.some((o) => o.trim()))
        .map((q, idx) => ({
          id: `${storyId}-q${idx + 1}`,
          question: q.question.trim(),
          options: q.options.map((o) => o.trim() || 'Option'),
          correctOptionIndex: q.correctOptionIndex,
          explanation: q.explanation.trim() || 'Review the story paragraph for details.',
        }));

      const payload: StoryItem = {
        id: storyId,
        title: form.title.trim(),
        hindiTitle: form.hindiTitle.trim() || form.title.trim(),
        summary: form.summary.trim() || paragraphs[0].englishText.slice(0, 120),
        coverImageUrl: form.coverImageUrl.trim(),
        coverImageCaption: form.coverImageCaption.trim() || undefined,
        category: form.category,
        cefrLevel: form.cefrLevel,
        estimatedReadTimeMinutes: Math.max(1, Math.ceil(wordCount / 110)),
        wordCount,
        paragraphs,
        comprehensionQuestions,
      };

      await saveStory(payload, Boolean(form.id));
      setShowForm(false);
      notify(form.id ? `Story "${payload.title}" updated!` : `Story "${payload.title}" published!`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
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

      {/* Header Bar */}
      <div className={adminCardClass(isDark, 'p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3')}>
        <div>
          <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Reading Storybook CMS ({stories.length} Stories)</span>
          </h3>
          <p className={cn('text-xs mt-0.5', isDark ? 'text-slate-400' : 'text-[#5c4e3d]')}>
            Write bilingual stories with interactive Smart Word support and comprehension quizzes.
          </p>
        </div>

        <button type="button" onClick={openCreate} className={adminPrimaryBtnClass(isDark)}>
          <Plus className="w-4 h-4" />
          <span>Add New Story</span>
        </button>
      </div>

      {/* Story Builder Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className={adminCardClass(isDark, 'p-5 sm:p-6 space-y-5 animate-pop-in')}>
          <div className="flex items-center justify-between pb-3 border-b border-[var(--app-border)]">
            <h4 className="text-base font-extrabold">
              {form.id ? `Edit Story: ${form.title}` : 'Create New Story'}
            </h4>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label className={adminLabelClass(isDark)}>Story Title (English) *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. A Rainy Day Coffee Shop Chat"
                className={adminInputClass(isDark)}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as StoryCategory })}
                className={adminInputClass(isDark)}
              >
                {STORY_CATEGORY_LABELS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>CEFR Level</label>
              <select
                value={form.cefrLevel}
                onChange={(e) => setForm({ ...form, cefrLevel: e.target.value as CEFRLevel })}
                className={adminInputClass(isDark)}
              >
                {CEFR_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={adminLabelClass(isDark)}>Hindi Title</label>
              <input
                value={form.hindiTitle}
                onChange={(e) => setForm({ ...form, hindiTitle: e.target.value })}
                placeholder="e.g. बारिश के दिन कॉफ़ी शॉप की बातचीत"
                className={adminInputClass(isDark, 'font-hindi')}
              />
            </div>
            <div>
              <label className={adminLabelClass(isDark)}>Short Summary</label>
              <input
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="1-2 line overview shown in the storybook index..."
                className={adminInputClass(isDark)}
              />
            </div>
          </div>

          {/* Chapter Cover Illustration */}
          <div className={adminSubCardClass(isDark, 'p-4 space-y-3')}>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <label className={cn(adminLabelClass(isDark), 'mb-0 flex items-center gap-1.5')}>
                <ImageIcon className="w-3.5 h-3.5 text-[#9a3412]" />
                <span>Chapter Opening Illustration (Book Frontispiece)</span>
              </label>

              <div className="flex items-center gap-2">
                <label className={adminSecondaryBtnClass(isDark, 'py-1 px-2.5 text-[11px] cursor-pointer')}>
                  <Upload className="w-3 h-3" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverUpload}
                    className="hidden"
                  />
                </label>
                {form.coverImageUrl && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, coverImageUrl: '', coverImageCaption: '' })}
                    className="text-rose-600 hover:underline text-[11px] font-bold"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={form.coverImageUrl}
                onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })}
                placeholder="Paste image URL or upload a file (e.g. /images/stories/cafe-morning.jpg)"
                className={adminInputClass(isDark)}
              />
              <input
                value={form.coverImageCaption}
                onChange={(e) => setForm({ ...form, coverImageCaption: e.target.value })}
                placeholder="Printed caption below image (optional)"
                className={adminInputClass(isDark)}
              />
            </div>

            {form.coverImageUrl && (
              <div className="flex items-center gap-3 pt-1">
                <img
                  src={form.coverImageUrl}
                  alt="Cover preview"
                  className="w-28 h-20 object-cover rounded-lg border border-[#c5b08a] bg-[#f3ead3]"
                />
                <span className="text-[11px] text-[#5c4e3d]">
                  Shown at the top of Page 1 like an illustrated chapter plate &amp; in the Table of Contents.
                </span>
              </div>
            )}
          </div>

          {/* Paragraphs Builder */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className={adminLabelClass(isDark)}>Story Paragraphs (English + Hindi + Optional Picture) *</label>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    paragraphs: [
                      ...form.paragraphs,
                      { englishText: '', hindiTranslation: '', imageUrl: '', imageCaption: '', imageLayout: 'right' },
                    ],
                  })
                }
                className={adminSecondaryBtnClass(isDark, 'py-1 px-2.5 text-[11px]')}
              >
                <Plus className="w-3 h-3" />
                Add Paragraph
              </button>
            </div>

            {form.paragraphs.map((p, idx) => (
              <div key={idx} className={adminSubCardClass(isDark, 'p-4 space-y-2.5')}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Paragraph {idx + 1}</span>
                  {form.paragraphs.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          paragraphs: form.paragraphs.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-rose-400 hover:underline text-[11px]"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <textarea
                  required={idx === 0}
                  rows={2}
                  value={p.englishText}
                  onChange={(e) => {
                    const next = [...form.paragraphs];
                    next[idx] = { ...next[idx], englishText: e.target.value };
                    setForm({ ...form, paragraphs: next });
                  }}
                  placeholder="English paragraph text..."
                  className={adminInputClass(isDark)}
                />
                <textarea
                  rows={2}
                  value={p.hindiTranslation}
                  onChange={(e) => {
                    const next = [...form.paragraphs];
                    next[idx] = { ...next[idx], hindiTranslation: e.target.value };
                    setForm({ ...form, paragraphs: next });
                  }}
                  placeholder="Hindi translation..."
                  className={adminInputClass(isDark, 'font-hindi')}
                />

                {/* Optional Inline Book Illustration for this Paragraph */}
                <div className="pt-2 border-t border-[#705634]/15 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-[#5c4e3d] inline-flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-[#9a3412]" />
                      Page Illustration (Optional)
                    </span>
                    <div className="flex items-center gap-2">
                      <label className={adminSecondaryBtnClass(isDark, 'py-1 px-2 text-[11px] cursor-pointer')}>
                        <Upload className="w-3 h-3" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleParagraphImageUpload(idx, e)}
                          className="hidden"
                        />
                      </label>
                      {p.imageUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...form.paragraphs];
                            next[idx] = { ...next[idx], imageUrl: '', imageCaption: '' };
                            setForm({ ...form, paragraphs: next });
                          }}
                          className="text-rose-600 hover:underline text-[11px] font-bold"
                        >
                          Remove Picture
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      value={p.imageUrl}
                      onChange={(e) => {
                        const next = [...form.paragraphs];
                        next[idx] = { ...next[idx], imageUrl: e.target.value };
                        setForm({ ...form, paragraphs: next });
                      }}
                      placeholder="Image URL or upload..."
                      className={adminInputClass(isDark)}
                    />
                    <input
                      value={p.imageCaption}
                      onChange={(e) => {
                        const next = [...form.paragraphs];
                        next[idx] = { ...next[idx], imageCaption: e.target.value };
                        setForm({ ...form, paragraphs: next });
                      }}
                      placeholder="Caption (e.g. Arjun presenting)"
                      className={adminInputClass(isDark)}
                    />
                    <select
                      value={p.imageLayout}
                      onChange={(e) => {
                        const next = [...form.paragraphs];
                        next[idx] = {
                          ...next[idx],
                          imageLayout: e.target.value as StoryImageLayout,
                        };
                        setForm({ ...form, paragraphs: next });
                      }}
                      className={adminInputClass(isDark)}
                    >
                      <option value="right">Float Right (Text Wrap)</option>
                      <option value="left">Float Left (Text Wrap)</option>
                      <option value="full">Full Width Plate</option>
                    </select>
                  </div>

                  {p.imageUrl && (
                    <img
                      src={p.imageUrl}
                      alt={`Paragraph ${idx + 1} preview`}
                      className="w-24 h-16 object-cover rounded-md border border-[#c5b08a] bg-[#f3ead3]"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Comprehension Quiz Builder */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className={adminLabelClass(isDark)}>
                Comprehension Quiz Questions ({form.questions.length})
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    questions: [
                      ...form.questions,
                      {
                        question: '',
                        options: ['', '', '', ''],
                        correctOptionIndex: 0,
                        explanation: '',
                      },
                    ],
                  })
                }
                className={adminSecondaryBtnClass(isDark, 'py-1 px-2.5 text-[11px]')}
              >
                <HelpCircle className="w-3 h-3" />
                Add Quiz Question
              </button>
            </div>

            {form.questions.map((q, qIdx) => (
              <div key={qIdx} className={adminSubCardClass(isDark, 'p-4 space-y-3')}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Question {qIdx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        questions: form.questions.filter((_, i) => i !== qIdx),
                      })
                    }
                    className="text-rose-400 hover:underline text-[11px]"
                  >
                    Remove Question
                  </button>
                </div>
                <input
                  value={q.question}
                  onChange={(e) => {
                    const next = [...form.questions];
                    next[qIdx] = { ...next[qIdx], question: e.target.value };
                    setForm({ ...form, questions: next });
                  }}
                  placeholder="Question prompt..."
                  className={adminInputClass(isDark)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => (
                    <div key={optIdx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${qIdx}`}
                        checked={q.correctOptionIndex === optIdx}
                        onChange={() => {
                          const next = [...form.questions];
                          next[qIdx] = { ...next[qIdx], correctOptionIndex: optIdx };
                          setForm({ ...form, questions: next });
                        }}
                        title="Mark as correct answer"
                      />
                      <input
                        value={opt}
                        onChange={(e) => {
                          const next = [...form.questions];
                          const opts = [...next[qIdx].options] as [string, string, string, string];
                          opts[optIdx] = e.target.value;
                          next[qIdx] = { ...next[qIdx], options: opts };
                          setForm({ ...form, questions: next });
                        }}
                        placeholder={`Option ${optIdx + 1}`}
                        className={adminInputClass(isDark)}
                      />
                    </div>
                  ))}
                </div>
                <input
                  value={q.explanation}
                  onChange={(e) => {
                    const next = [...form.questions];
                    next[qIdx] = { ...next[qIdx], explanation: e.target.value };
                    setForm({ ...form, questions: next });
                  }}
                  placeholder="Answer explanation..."
                  className={adminInputClass(isDark)}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2.5">
            <button type="button" onClick={() => setShowForm(false)} className={adminSecondaryBtnClass(isDark)}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className={adminPrimaryBtnClass(isDark)}>
              <Check className="w-4 h-4" />
              <span>{saving ? 'Saving...' : form.id ? 'Update Story' : 'Publish Story'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Stories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stories.map((st) => {
          const thumbUrl = st.coverImageUrl || st.paragraphs.find((p) => p.imageUrl)?.imageUrl;
          const pictureCount = (st.coverImageUrl ? 1 : 0) + st.paragraphs.filter((p) => p.imageUrl).length;
          return (
          <div key={st.id} className={adminCardClass(isDark, 'p-4 sm:p-5 flex flex-col justify-between gap-4')}>
            <div className="flex items-start gap-3.5">
              {thumbUrl && (
                <img
                  src={thumbUrl}
                  alt={st.title}
                  className="w-20 h-16 rounded-lg object-cover border border-[#c5b08a] bg-[#f3ead3] shrink-0"
                />
              )}
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={cn(
                      'text-[10px] font-extrabold px-2 py-0.5 rounded-full border',
                      isDark
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                        : 'bg-emerald-700/12 text-emerald-800 border-emerald-700/25'
                    )}
                  >
                    {st.cefrLevel}
                  </span>
                  <span className="text-[11px] opacity-70 capitalize">
                    {st.category.replace('_', ' ')} · {st.paragraphs.length} paragraphs · {st.estimatedReadTimeMinutes} min
                    {pictureCount > 0 ? ` · ${pictureCount} pic${pictureCount > 1 ? 's' : ''}` : ''}
                  </span>
                </div>
                <h4 className="font-extrabold text-base">{st.title}</h4>
                <p className={cn('text-xs font-hindi font-semibold', isDark ? 'text-orange-300' : 'text-[#9a3412]')}>
                  {st.hindiTitle}
                </p>
                <p className="text-xs opacity-75 line-clamp-2">{st.summary}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--app-border)]">
              <Link
                to={`/reading/${st.id}`}
                className={adminSecondaryBtnClass(isDark, 'py-1.5 px-3 text-[11px]')}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Reader</span>
              </Link>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(st)}
                  className={adminSecondaryBtnClass(isDark, 'px-2.5 py-2')}
                  title="Edit story"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteStory(st.id);
                    notify(`Story "${st.title}" deleted.`);
                  }}
                  className="p-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/15 transition-colors"
                  title="Delete story"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
};
