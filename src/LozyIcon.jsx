
export default function LozyIcon({
  size = 48,
  background = "transparent",
  className = ""
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Lozy AI"
    >
      {/* Optional background */}
      {background !== "transparent" && (
        <rect
          width="120"
          height="120"
          rx="26"
          fill={background}
        />
      )}

      {/* Cyan section */}
      <path
        d="M56 13 C35 9 14 27 15 49 L36 69"
        stroke="#00D9FF"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Blue section */}
      <path
        d="M64 13 C85 9 106 27 105 49 L84 69"
        stroke="#3977FF"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Purple section */}
      <path
        d="M105 59 C109 81 91 103 69 104 L51 84"
        stroke="#874BFF"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Magenta section */}
      <path
        d="M15 59 C11 81 29 103 51 104 L69 84"
        stroke="#E044D7"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Central Lozy L */}
      <path
        d="M46 38 V76 H76"
        stroke={background === "#FFFFFF" ? "#111827" : "#FFFFFF"}
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
