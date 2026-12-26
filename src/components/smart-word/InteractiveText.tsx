import React from 'react';
import { useSmartWord } from '../../context/SmartWordContext';

interface InteractiveTextProps {
  text: string;
  hindiTranslation?: string;
  className?: string;
}

export const InteractiveText: React.FC<InteractiveTextProps> = ({
  text,
  className = '',
}) => {
  const { inspectWord } = useSmartWord();

  // Split by whitespace while preserving punctuation for display
  const tokens = text.split(/(\s+)/);

  return (
    <div className={`relative group ${className}`}>
      <p className="leading-relaxed inline">
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return <React.Fragment key={idx}>{token}</React.Fragment>;
          }

          return (
            <span
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                inspectWord(token);
              }}
              className="smart-word-token text-inherit hover:text-brand-600 dark:hover:text-brand-400"
              title="Click for definition & pronunciation"
            >
              {token}
            </span>
          );
        })}
      </p>
    </div>
  );
};
