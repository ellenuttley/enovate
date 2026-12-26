const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Turns **bold** in admin-panel text into <strong>, and nothing else. */
export const rich = (s: string) => escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Splits admin-panel text into paragraphs on blank lines. */
export const paragraphs = (s: string) => s.split(/\n\s*\n/).filter(Boolean);
