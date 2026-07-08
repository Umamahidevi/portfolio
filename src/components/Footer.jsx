export default function Footer() {
  return (
    <footer className="border-t border-line/70 py-8">
      <div className="container-x flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted">
          All rights reserved by the user frameup.io
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-8">
          {["Pages", "Pages", "Pages", "Pages", "Pages"].map((p, i) => (
            <li key={i}>
              <a href="#" className="text-sm text-ink/80 transition-colors hover:text-ink">
                {p}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {["facebook", "x", "instagram"].map((s) => (
            <a
              key={s}
              href="#"
              aria-label={s}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink/70 transition-colors hover:border-ink hover:text-ink"
            >
              <Icon name={s} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function Icon({ name }) {
  const c = "h-4 w-4";
  if (name === "facebook")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V13h2.2v8h3.9z" />
      </svg>
    );
  if (name === "x")
    return (
      <svg viewBox="0 0 24 24" className={c} fill="currentColor">
        <path d="M17.5 3h3l-6.6 7.5L21.7 21h-6l-4.7-6.1L5.6 21H2.5l7-8L2.6 3h6.1l4.2 5.6L17.5 3zm-1 16h1.6L8.1 4.6H6.4L16.5 19z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
