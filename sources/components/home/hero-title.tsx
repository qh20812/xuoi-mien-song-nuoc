import { Fragment, type CSSProperties } from "react";

type HeroTitleProps = {
  text: string;
};

const CHAR_DELAY_MS = 45;

/**
 * Tách tiêu đề thành từng ký tự để CSS gõ dần. Giữ nguyên câu chữ trong DOM
 * cho SEO; `h1` bọc ngoài dùng `aria-label` để screen reader đọc trọn câu.
 */
export function HeroTitle({ text }: HeroTitleProps) {
  const words = text.split(" ");
  const starts = words.map((_, index) =>
    words.slice(0, index).reduce((total, word) => total + word.length + 1, 0),
  );

  return (
    <>
      {words.map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {wordIndex > 0 ? " " : null}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, charIndex) => (
              <span
                key={charIndex}
                className="hero-type-char"
                style={
                  {
                    "--hero-type-delay": `${
                      (starts[wordIndex] + charIndex) * CHAR_DELAY_MS
                    }ms`,
                  } as CSSProperties
                }
              >
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
      <span
        aria-hidden="true"
        className="hero-type-caret"
        style={
          {
            "--hero-caret-delay": `${text.length * CHAR_DELAY_MS}ms`,
          } as CSSProperties
        }
      />
    </>
  );
}
