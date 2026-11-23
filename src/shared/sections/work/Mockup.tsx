// Placeholder "website screenshot" drawn in code with the project's accent. Swap for real <img> screenshots later.
import type { CSSProperties } from "react";

type Props = { accent: string; variant: 0 | 1 | 2; label: string };

export default function Mockup({ accent, variant, label }: Props) {
  const style = { "--mk": accent } as CSSProperties;
  return (
    <div className={`wk-mock wk-mock--${variant}`} style={style} role="img" aria-label={label}>
      <div className="wk-mock__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="wk-mock__body">
        {variant === 0 && (
          <>
            <div className="wk-mock__hero">
              <b />
              <b />
              <span />
            </div>
            <div className="wk-mock__orb" />
          </>
        )}
        {variant === 1 && (
          <>
            <div className="wk-mock__stat">
              <b />
              <b />
            </div>
            <div className="wk-mock__chart">
              {[38, 56, 44, 70, 62, 86].map((h, i) => (
                <u key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </>
        )}
        {variant === 2 && (
          <div className="wk-mock__cards">
            <div>
              <b />
              <i />
            </div>
            <div className="is-hi">
              <b />
              <i />
            </div>
            <div>
              <b />
              <i />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
