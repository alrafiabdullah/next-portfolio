"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full border-t"
      style={{
        borderColor: "var(--color-border-muted)",
        backgroundColor: "var(--color-bg-main)",
        transition: "background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease",
      }}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-5 py-6 sm:flex-row sm:justify-between">
        {/* Nav links */}
        <div className="flex gap-3">
          <Link
            href="/"
            className="text-sm font-medium no-underline transition-colors duration-300"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-sans)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
          >
            Home
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium no-underline transition-colors duration-300"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-sans)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
          >
            About
          </Link>
        </div>

        <a href="/feed.xml">RSS</a>
        <a href="https://www.abdullahalrafi.com/">Portfolio ↗</a>
        <div className="flex  gap-3">
          <a
            href="https://github.com/alrafiabdullah"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-colors duration-300"
            style={{ color: "var(--color-text-secondary)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
            aria-label="GitHub"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/abdullahalrafi"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-colors duration-300"
            style={{ color: "var(--color-text-secondary)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="https://abdullahalrafi.medium.com"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-colors duration-300"
            style={{ color: "var(--color-text-secondary)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
            aria-label="Medium"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="24" height="24" rx="4" fill="currentColor" />
              <path
                d="M2.846 6.887c.03-.295-.083-.586-.303-.784l-2.24-2.7v-.403h6.958l5.378 11.795 4.728-11.795H24v.403l-1.916 2.452c-.236.19-.365.49-.35.795v7.722c-.024.31.08.616.3.843l1.96 2.41v.403h-8.08v-.403l1.838-2.316c.214-.265.26-.61.12-.924l-3.88-9.873-4.116 10.3c-.15.357.06.77.412.83l1.623.23v.403H2.846v-.403l1.458-.23a.607.607 0 0 0 .584-.654V6.887z"
                fill="var(--color-bg-main)"
              />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p
          className="text-xs text-center transition-colors duration-300 sm:text-right"
          style={{ color: "var(--color-ui-muted)", fontFamily: "var(--font-sans)", margin: 0 }}
        >
          &copy; {year} Abdullah Al Rafi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
