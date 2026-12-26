import React from 'react';

interface FormulaToken {
  text: string;
  role: 'subject' | 'auxiliary' | 'mainVerb' | 'object' | 'separator' | 'keyword' | 'punctuation';
}

const ROLE_COLORS: Record<FormulaToken['role'], string> = {
  subject:   'text-sky-300 bg-sky-500/15 border-sky-500/30',
  auxiliary: 'text-violet-300 bg-violet-500/15 border-violet-500/30',
  mainVerb:  'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
  object:    'text-amber-300 bg-amber-500/15 border-amber-500/30',
  separator: 'text-white/40 bg-transparent border-transparent',
  keyword:   'text-rose-300 bg-rose-500/15 border-rose-500/30',
  punctuation: 'text-white/50 bg-transparent border-transparent',
};

// Parse a formula string into color-coded tokens
function parseFormula(formula: string): FormulaToken[] {
  // Split on '+', '/', '(', ')', '?' keeping separators
  const parts = formula.split(/(\s*\+\s*|\s*\/\s*|\?$|\s*\(|\)\s*)/);
  const tokens: FormulaToken[] = [];

  for (const raw of parts) {
    const part = raw.trim();
    if (!part) continue;

    if (part === '+') {
      tokens.push({ text: '+', role: 'separator' });
    } else if (part === '/' || part === 'or') {
      tokens.push({ text: '/', role: 'separator' });
    } else if (part === '?' || part.endsWith('?')) {
      tokens.push({ text: '?', role: 'punctuation' });
    } else if (part === '(' || part === ')') {
      tokens.push({ text: part, role: 'separator' });
    } else if (/^(Subject|WH\s*Word|WH-Word|Question\s*Word)/i.test(part)) {
      tokens.push({ text: part, role: 'subject' });
    } else if (/^(do|does|did|is|am|are|was|were|has|have|had|will|would|shall|can|could|may|might|be|been|being|shall be|will be|would be|have been|has been|had been|will have|will have been|would have|should have)/i.test(part)) {
      tokens.push({ text: part, role: 'auxiliary' });
    } else if (/^(V1|V2|V3|V-ing|Verb|Base\s*Verb|Main\s*Verb)/i.test(part)) {
      tokens.push({ text: part, role: 'mainVerb' });
    } else if (/^(Object|Complement|Rest\s*of\s*sentence)/i.test(part)) {
      tokens.push({ text: part, role: 'object' });
    } else if (/^(not|never|n't)/i.test(part)) {
      tokens.push({ text: part, role: 'keyword' });
    } else {
      tokens.push({ text: part, role: 'separator' });
    }
  }

  return tokens;
}

interface FormulaCardProps {
  type: 'positive' | 'negative' | 'interrogative' | 'wh' | 'negQuestion' | 'negWh';
  formula: string;
  example?: string;
  note?: string;
}

const TYPE_META = {
  positive:    { label: 'Positive',          color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/8' },
  negative:    { label: 'Negative',          color: 'text-rose-400 border-rose-500/30 bg-rose-500/8' },
  interrogative: { label: 'Yes/No Question', color: 'text-sky-400 border-sky-500/30 bg-sky-500/8' },
  wh:          { label: 'WH Question',       color: 'text-violet-400 border-violet-500/30 bg-violet-500/8' },
  negQuestion: { label: 'Negative Question', color: 'text-amber-400 border-amber-500/30 bg-amber-500/8' },
  negWh:       { label: 'Negative WH',       color: 'text-orange-400 border-orange-500/30 bg-orange-500/8' },
};

export const FormulaCard: React.FC<FormulaCardProps> = ({ type, formula, example, note }) => {
  const meta = TYPE_META[type];
  const tokens = parseFormula(formula);

  return (
    <div
      className={`animate-fade-up rounded-3xl border backdrop-blur-xl p-5 sm:p-6 shadow-lg hover:-translate-y-0.5 transition-all duration-300 ring-1 ring-inset ring-white/10 ${meta.color}`}
    >
      {/* Type label */}
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${meta.color}`}>
          {meta.label}
        </span>
      </div>

      {/* Color-coded formula */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {tokens.map((token, i) => (
          <span
            key={i}
            className={`inline-flex items-center px-2.5 py-1 rounded-xl border text-sm font-semibold font-mono leading-tight hover:scale-105 transition-transform ${ROLE_COLORS[token.role]}`}
          >
            {token.text}
          </span>
        ))}
      </div>

      {/* Color legend */}
      <div className="flex flex-wrap gap-3 text-xs mb-4 opacity-80">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />Subject</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-violet-400 inline-block" />Auxiliary Verb</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />Main Verb</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />Object</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />Negation</span>
      </div>

      {/* Example sentence */}
      {example && (
        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="text-xs text-white/40 uppercase tracking-wide font-semibold mb-1.5">Example</p>
          <p className="text-white/90 text-sm italic">{example}</p>
        </div>
      )}

      {/* Note */}
      {note && (
        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="text-xs text-white/50">{note}</p>
        </div>
      )}
    </div>
  );
};
