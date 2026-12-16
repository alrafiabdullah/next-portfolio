"use client";
export default function ErrorPage() {
  return (
    <main className="journal">
      <h1>We couldn’t load this page.</h1>
      <p>The journal may be temporarily unavailable.</p>
      <button
        className="action"
        onClick={() => {
          window.location.reload();
        }}
      >
        Try again
      </button>
    </main>
  );
}
