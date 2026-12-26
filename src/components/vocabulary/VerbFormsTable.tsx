import React from 'react';
import { VerbForms } from '../../types/vocabulary.types';

interface VerbFormsTableProps {
  verbForms: VerbForms;
}

export const VerbFormsTable: React.FC<VerbFormsTableProps> = ({ verbForms }) => {
  const rows = [
    {
      label: 'V1 – Base Form',
      form: verbForms.v1,
      usage: 'Simple Present, Future',
      accent: 'text-[#1f1912]',
      box: 'bg-[#fbf5e6] border-[#cbb793]',
    },
    {
      label: 'V2 – Past Form',
      form: verbForms.v2,
      usage: 'Simple Past',
      accent: 'text-[#0f5257]',
      box: 'bg-[#f2e8d0] border-[#cbb793]',
    },
    {
      label: 'V3 – Past Participle',
      form: verbForms.v3,
      usage: 'Perfect Tenses, Passive',
      accent: 'text-[#9a3412]',
      box: 'bg-[#fbf5e6] border-[#cbb793]',
    },
    {
      label: 'V-ing – Continuous',
      form: verbForms.ving,
      usage: 'Continuous / Progressive Tenses',
      accent: 'text-[#5b21b6]',
      box: 'bg-[#f2e8d0] border-[#cbb793]',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Hindi info banner */}
      <div className="flex items-center gap-3 p-3.5 bg-[#f2e8d0] rounded-xl border border-[#cbb793]">
        <div className="flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7a6b58] mb-0.5">
            Hindi Meaning
          </p>
          <p className="text-[#8c3b14] font-hindi font-bold text-sm">
            {verbForms.hindiMeaning}
          </p>
        </div>
        <div className="w-px h-10 bg-[#cbb793]" />
        <div className="flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7a6b58] mb-0.5">
            Pronunciation (Hindi)
          </p>
          <p className="text-[#1f1912] font-hindi font-semibold text-sm">
            {verbForms.pronunciation}
          </p>
        </div>
      </div>

      {/* Verb forms grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`p-4 rounded-xl border ${row.box} flex flex-col gap-1`}
          >
            <span className="text-[11px] text-[#7a6b58] font-bold uppercase tracking-wider">
              {row.label}
            </span>
            <span className={`font-serif text-xl font-bold ${row.accent}`}>
              {row.form}
            </span>
            <span className="text-[11px] text-[#5c4e3d] mt-0.5">{row.usage}</span>
          </div>
        ))}
      </div>

      {/* Quick example pattern */}
      <div className="p-3.5 bg-[#f3ead3] rounded-xl border border-[#cbb793]">
        <p className="text-[11px] text-[#7a6b58] uppercase tracking-wider mb-2 font-bold">
          Quick Pattern
        </p>
        <div className="flex flex-wrap gap-2 text-sm text-[#1f1912]">
          <span>
            I <span className="text-[#9a3412] font-bold">{verbForms.v1}</span> every day.
          </span>
          <span className="text-[#bba681]">|</span>
          <span>
            She <span className="text-[#0f5257] font-bold">{verbForms.v2}</span> yesterday.
          </span>
          <span className="text-[#bba681]">|</span>
          <span>
            I am <span className="text-[#5b21b6] font-bold">{verbForms.ving}</span> now.
          </span>
        </div>
      </div>
    </div>
  );
};
