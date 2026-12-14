// The crossbar runs into the eye of the e. The f also works on its own.
export default function Logo({ markOnly = false }: { markOnly?: boolean }) {
  return (
    <svg
      className={markOnly ? "logo-mark" : "logo"}
      viewBox={markOnly ? "0 0 60 76" : "0 0 156 76"}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6 26Q13 23 26 23C29 9 38 2 49 2C63 2 60 17 43 20L42 18C51 14 53 5 48 5C43 5 40 12 37 23H58L55 27H36L30 51C26 67 19 74 9 74C-3 74 1 58 19 53L25 27H6ZM18 57C7 62 4 71 10 71C13 71 16 66 18 57Z" fillRule="evenodd" />
      {!markOnly && (
        <>
          <path fillRule="evenodd" d="M50 43C47 57 60 55 69 45L71 47C66 54 59 58 51 58C30 58 39 22 61 22C79 22 74 42 50 43ZM51 40C64 38 67 25 62 25C58 25 53 33 51 40Z" />
          <path d="M74 27L87 22L84 34Q92 22 100 22Q109 22 106 34Q114 22 122 22Q131 22 128 33L123 49Q121 58 135 42L137 44C125 62 109 62 113 47L118 31C121 19 106 35 104 43L100 57H90L97 31C100 19 85 35 82 44L79 57H70L78 31L74 29Z" />
          <path d="M135 27L151 22L143 49C141 57 150 50 153 45L155 47C146 62 129 62 133 47L139 31L135 29Z" />
          <path fill="var(--accent)" d="M142 18Q143 6 155 6Q154 18 142 18Z" />
        </>
      )}
    </svg>
  );
}
