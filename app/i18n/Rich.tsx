import { Fragment, type ReactNode } from 'react';

// A tiny markup for translated sentences that hold a bold word or a code name:
// **bold** and `code`. Translators keep the markers; the sentence order is theirs.
export function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function Rich({ text }: { text: string }) {
  return <>{rich(text)}</>;
}
