const bloom =
  "M7 0h3v4h1V3h1V2h2v1h1v2h-1v1h-1v1h4v3h-4v1h1v1h1v2h-1v1h-2v-1h-1v-1h-1v4H7v-4H6v1H5v1H3v-1H2v-2h1v-1h1v-1H0V7h4V6H3V5h-1V3h1V2h2v1h1v1h1ZM7 7v3h3V7Z";

export function PixelPlant({ base }: { base?: "mail" | "folder" | "missing" }) {
  return (
    <svg
      viewBox="0 0 66 62"
      fill="currentColor"
      aria-hidden="true"
      className="pixel-plant"
    >
      <g className="flowers">
        <path
          fillRule="evenodd"
          transform="translate(26 0) scale(1.2)"
          d={bloom}
        />
        <path
          fillRule="evenodd"
          transform="translate(4 15) scale(.85)"
          d={bloom}
        />
        <path
          fillRule="evenodd"
          transform="translate(50 10) scale(.75)"
          d={bloom}
        />
        <path d="M35 20h2v5h-2v4h-2v9h-2V28h2v-4h2zm-24 9h2v2h4v2h6v2h4v2h-6v-2h-6v-2h-4zm44-7h2v5h-2v3h-3v2h-4v2h-4v2h-4v-3h4v-2h3v-2h4v-2h2v-3h2z" />
        <path d="M18 16h5v2h3v2h2v3h2v5h-5v-2h-3v-2h-2v-3h-2zM39 29v-5h2v-2h3v-2h5v4h-2v3h-3v2z" />
      </g>
      {base === "mail" ? (
        <path
          fillRule="evenodd"
          d="M12 35h42v27H12zm3 3v2h3v2h3v2h3v2h3v2h3v2h6v-2h3v-2h3v-2h3v-2h3v-2h3v-2zm0 5v16h36V43h-3v2h-3v2h-3v2h-3v2h-3v2h-6v-2h-3v-2h-3v-2h-3v-2h-3v-2z"
        />
      ) : base === "folder" ? (
        <path
          fillRule="evenodd"
          d="M11 32h15v2h3v2h26v25H11zm3 3v6h38v-2H27v-2h-3v-2zM31 46h4v3h3v4h-3v3h-4v-3h-3v-4h3z"
        />
      ) : base === "missing" ? (
        <path d="M12 36h42v3H12zm18 6h4v3h-4zm2 7h3v3h-3zm-1 9h2v2h-2z" />
      ) : (
        <path d="M27 37h6v8h-2v5h-2v10h-2V49h2v-9h-2zm6 0h7v-2h2v4h-5v2h-4zM8 39h7v2h4v2h3v3h2v4h-7v-2h-4v-2h-3v-3H8zm24 15v-5h2v-3h4v-2h4v-2h8v4h-3v3h-3v2h-5v3z" />
      )}
    </svg>
  );
}
