/**
 * Type that rises out of its own line, word by word.
 *
 * Each word is a clipping box with the word inside it, so what moves is the
 * word against a mask rather than a block fading in -- the difference between
 * type being set and type being switched on. The index rides on --w so one
 * stylesheet can stagger any heading on the page.
 *
 * The space between words is a real text node, not a margin on the box. A
 * margin looks identical and reads as nothing: select one of these headings
 * with a margin and the clipboard gives you MADEINLOT02, because there is no
 * whitespace in the markup for the selection to pick up. Real spaces also take
 * the heading's own letter-spacing, so a display line at negative tracking gets
 * a word space cut to match instead of a fixed em value guessed once.
 */
export default function Words({
  text,
  className,
  from = 0,
}: {
  text: string;
  className?: string;
  from?: number;
}) {
  return (
    <span className={`words${className ? ` ${className}` : ""}`}>
      {text.split(" ").flatMap((w, i) => [
        i > 0 ? " " : null,
        <span
          className="word"
          key={`${w}-${i}`}
          style={{ "--w": from + i } as React.CSSProperties}
        >
          <span>{w}</span>
        </span>,
      ])}
    </span>
  );
}
