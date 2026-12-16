"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  const bg = "light-dark(#f6f5e9, #091f1e)";
  const textPrimary = "light-dark(#102e2a, #f5f5e8)";
  const textSecondary = "light-dark(#51645f, #adc8c1)";
  const accent = "light-dark(#006558, #65e7bd)";
  return (
    <html lang="en" style={{ colorScheme: "light dark" }}>
      <body
        style={{
          backgroundColor: bg,
          color: textPrimary,
          fontFamily: "'Source Serif 4', Georgia, Cambria, 'Times New Roman', serif",
          transition: "background-color 0.3s ease, color 0.3s ease",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <main
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "6rem",
              fontWeight: 700,
              color: accent,
              lineHeight: 1,
            }}
          >
            500
          </p>
          <h1
            style={{
              marginTop: "1rem",
              fontSize: "1.875rem",
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              marginTop: "0.5rem",
              maxWidth: "28rem",
              color: textSecondary,
            }}
          >
            An unexpected error occurred. Please try again.
          </p>
          <button
            onClick={() => reset()}
            style={{
              marginTop: "2rem",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "0.375rem",
              padding: "0.5rem 1rem",
              fontWeight: 500,
              backgroundColor: accent,
              color: bg,
              border: "none",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
