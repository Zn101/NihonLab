import React from 'react';

interface FuriganaTextProps {
  kanji: string;
  reading: string;
  showFurigana?: boolean;
}

/**
 * NFR-05: Renders standard HTML <ruby> Furigana with Noto Sans JP typography.
 */
export const FuriganaText: React.FC<FuriganaTextProps> = ({
  kanji,
  reading,
  showFurigana = true,
}) => {
  if (!showFurigana) {
    return <span className="font-jp">{kanji}</span>;
  }
  return (
    <ruby className="font-jp">
      {kanji}
      <rp>(</rp>
      <rt>{reading}</rt>
      <rp>)</rp>
    </ruby>
  );
};
