import type { CSSProperties } from "react";
import styles from "./approach.module.css";

export function OpticalScene() {
  return (
    <svg
      className={styles.optics}
      viewBox="0 0 680 352"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <defs>
        <pattern
          id="approach-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
          x="28"
          y="52"
        >
          <path d="M24 0H0V24" className={styles.drafting} />
        </pattern>
        <linearGradient id="approach-glass">
          <stop stopColor="var(--accent)" stopOpacity=".04" />
          <stop offset=".48" stopColor="var(--accent)" stopOpacity=".21" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity=".06" />
        </linearGradient>
        <linearGradient id="approach-beam">
          <stop stopColor="var(--accent)" stopOpacity="0" />
          <stop offset=".34" stopColor="var(--accent)" stopOpacity=".44" />
          <stop offset=".74" stopColor="var(--accent)" stopOpacity=".64" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity=".04" />
        </linearGradient>
        <linearGradient id="approach-metal" x2="0" y2="1">
          <stop stopColor="var(--metal)" />
          <stop offset=".51" stopColor="var(--panel)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>
        <radialGradient id="approach-light">
          <stop stopColor="var(--accent)" stopOpacity=".48" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="30" y="31" width="620" height="284" fill="url(#approach-grid)" />
      <path
        className={styles.drafting}
        d="M30 47V31H46M634 31H650V47M650 299V315H634M46 315H30V299M30 173H650M233 51V294M521 51V294"
        strokeDasharray="3 4"
      />
      <g className={styles.metal}>
        <path d="M65 283H615L607 297H73Z" />
        <path d="M71 139H102V207H71L59 191V155Z" />
        <path d="M212 256H253L266 283H199ZM220 90H245V101H220ZM220 243H245V256H220Z" />
      </g>
      <path
        className={styles.instrument}
        d="M71 148V198M85 147V199M83 290H597M63 165H74M63 181H74"
      />
      <g className={styles.ruler}>
        {Array.from({ length: 30 }, (_, n) => (
          <path key={n} d={`M${106 + n * 16} 290v${n % 5 === 0 ? -10 : -5}`} />
        ))}
      </g>
      <ellipse cx="123" cy="173" rx="58" ry="46" fill="url(#approach-light)" />
      <g className={styles.lens}>
        <path
          d="M234 101C187 117 187 229 234 243C281 229 281 117 234 101Z"
          fill="url(#approach-glass)"
        />
        <path
          d="M234 104C212 124 212 221 234 240M234 104C256 124 256 221 234 240"
          opacity=".48"
        />
        <path
          d="M234 117V229M185 173H282"
          strokeDasharray="2 5"
          opacity=".75"
        />
      </g>

      {/* The same source and lens feed four successive optical paths. */}
      <g className={styles.phase} data-phase="1">
        <path
          d="M99 170L234 137L460 173L234 208L99 176Z"
          fill="url(#approach-beam)"
          opacity=".52"
        />
        <path
          className={styles.trace}
          d="M102 173L234 137L460 173L234 208L102 173H460"
        />
        <ellipse
          cx="460"
          cy="173"
          rx="86"
          ry="69"
          fill="url(#approach-light)"
        />
        <g className={styles.trace}>
          <circle cx="460" cy="173" r="54" strokeDasharray="72 13" />
          <circle cx="460" cy="173" r="26" opacity=".62" />
          <path d="M460 108V128M460 218V238M395 173H416M504 173H525" />
        </g>
        <circle className={styles.point} cx="460" cy="173" r="5" />
      </g>

      <g className={styles.phase} data-phase="2">
        <path
          className={styles.trace}
          d="M102 173H320Q346 173 375 147L423 108H533M320 173H561M320 173Q346 173 375 199L423 238H533"
        />
        <path
          d="M100 166L234 149L322 173L234 197L100 180Z"
          fill="url(#approach-beam)"
          opacity=".46"
        />
        <g className={styles.outline}>
          <rect x="475" y="83" width="110" height="50" rx="4" />
          <rect x="506" y="146" width="110" height="54" rx="4" />
          <rect x="475" y="213" width="110" height="50" rx="4" />
          <path d="M487 97H550M487 119H516M518 159H584M518 187H569M487 225H550M487 251H528" />
        </g>
        <g className={styles.point}>
          <circle cx="320" cy="173" r="5" />
          <circle cx="475" cy="108" r="4" />
          <circle cx="506" cy="173" r="4" />
          <circle cx="475" cy="238" r="4" />
        </g>
      </g>

      <g className={styles.phase} data-phase="3">
        <path
          d="M99 169L234 148L387 97V246L234 198L99 177Z"
          fill="url(#approach-beam)"
          opacity=".46"
        />
        <path
          className={styles.trace}
          d="M102 173H387M234 148L387 105M234 198L387 241"
        />
        <g className={styles.layer} style={{ "--depth": "2" } as CSSProperties}>
          <rect x="455" y="73" width="148" height="136" rx="7" />
          <path d="M455 94H603M470 84H473M481 84H484" />
        </g>
        <g className={styles.layer} style={{ "--depth": "1" } as CSSProperties}>
          <rect x="419" y="91" width="148" height="136" rx="7" />
          <path d="M419 112H567M434 102H437M445 102H448" />
        </g>
        <g className={styles.layer} style={{ "--depth": "0" } as CSSProperties}>
          <rect x="383" y="109" width="148" height="136" rx="7" />
          <path d="M383 130H531M398 120H401M409 120H412M423 148H515M423 157H492M398 200H515M398 216H478" />
          <rect x="398" y="148" width="15" height="25" rx="2" />
          <path className={styles.trace} d="M398 188H451" />
        </g>
      </g>

      <g className={styles.phase} data-phase="4">
        <path
          d="M103 171L234 159H372L679 62V284L372 187H234L103 175Z"
          fill="url(#approach-beam)"
        />
        <path
          className={styles.trace}
          d="M101 173H659M371 160L657 78M371 186L657 268"
        />
        <ellipse
          cx="373"
          cy="173"
          rx="62"
          ry="57"
          fill="url(#approach-light)"
        />
        <g className={styles.wave}>
          <path d="M412 141Q433 173 412 205M461 126Q489 173 461 220M513 109Q549 173 513 237M565 94Q609 173 565 252M614 78Q669 173 614 268" />
        </g>
        <circle className={styles.point} cx="373" cy="173" r="5" />
      </g>
      <rect
        x="97"
        y="153"
        width="10"
        height="40"
        rx="4"
        className={styles.point}
      />
      <circle cx="114" cy="173" r="3" className={styles.point} />
    </svg>
  );
}
