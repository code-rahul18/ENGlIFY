import React from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { WordFilterOptions, PartOfSpeech } from '../../types/vocabulary.types';

interface SearchFilterBarProps {
  filters: WordFilterOptions;
  onFiltersChange: (filters: Partial<WordFilterOptions>) => void;
  resultCount: number;
}

const CEFR_LEVELS = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
const POS_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'noun', label: 'Noun' },
  { value: 'verb', label: 'Verb' },
  { value: 'adjective', label: 'Adjective' },
  { value: 'adverb', label: 'Adverb' },
  { value: 'phrasal_verb', label: 'Phrasal Verb' },
  { value: 'idiom', label: 'Idiom' },
];
const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'saved', label: 'Saved' },
  { value: 'difficult', label: 'Difficult' },
  { value: 'mastered', label: 'Mastered' },
  { value: 'today_target', label: "Today's" },
];

interface SelectProps {
  value: string;
  options: { value: string; label: string }[];
  onChange: (val: string) => void;
}

const FilterSelect: React.FC<SelectProps> = ({ value, options, onChange }) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="appearance-none bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs
                 px-3 py-2 pr-7 rounded-xl cursor-pointer transition-colors outline-none focus:border-indigo-500/50"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-[#1a1f2e] text-white">
          {opt.label}
        </option>
      ))}
    </select>
    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
  </div>
);

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({ filters, onFiltersChange, resultCount }) => {
  const hasActiveFilters =
    (filters.searchQuery && filters.searchQuery.length > 0) ||
    (filters.cefrLevel && filters.cefrLevel !== 'all') ||
    (filters.partOfSpeech && filters.partOfSpeech !== 'all') ||
    (filters.status && filters.status !== 'all');

  return (
    <div className="space-y-3">
      {/* Search bar */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          value={filters.searchQuery || ''}
          onChange={(e) => onFiltersChange({ searchQuery: e.target.value })}
          placeholder="Search words, meanings, or categories..."
          className="w-full pl-11 pr-10 py-3 bg-white/5 border border-white/10 focus:border-indigo-500/50
                     rounded-2xl text-white placeholder-white/30 text-sm outline-none transition-colors"
        />
        {filters.searchQuery && (
          <button
            onClick={() => onFiltersChange({ searchQuery: '' })}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          value={filters.status as string || 'all'}
          options={STATUS_OPTIONS}
          onChange={(val) => onFiltersChange({ status: val as WordFilterOptions['status'] })}
        />
        <FilterSelect
          value={filters.cefrLevel as string || 'all'}
          options={CEFR_LEVELS.map((l) => ({ value: l, label: l === 'all' ? 'All Levels' : l }))}
          onChange={(val) => onFiltersChange({ cefrLevel: val as WordFilterOptions['cefrLevel'] })}
        />
        <FilterSelect
          value={filters.partOfSpeech as string || 'all'}
          options={POS_OPTIONS}
          onChange={(val) => onFiltersChange({ partOfSpeech: val as PartOfSpeech | 'all' })}
        />

        <div className="ml-auto flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={() => onFiltersChange({ searchQuery: '', cefrLevel: 'all', partOfSpeech: 'all', status: 'all' })}
              className="text-xs text-white/50 hover:text-white/80 flex items-center gap-1 transition-colors"
            >
              <X size={11} /> Clear
            </button>
          )}
          <span className="text-xs text-white/40 bg-white/5 px-3 py-1.5 rounded-xl">
            {resultCount} words
          </span>
        </div>
      </div>
    </div>
  );
};
