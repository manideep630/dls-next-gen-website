"use client";

import * as React from "react";

export default function GlobalErrorBoundary({
  error,
}: {
  error: Error & { digest?: string };
}) {
  React.useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-navy-900 font-sans antialiased">
        <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-gray-50">
          <div className="w-full max-w-md text-center">
            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/10 text-gold-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h1 className="text-2xl font-extrabold text-navy-900 mb-3">
              Application error
            </h1>
            <p className="text-base text-gray-600 leading-relaxed">
              A critical error occurred. Please refresh the page or try again
              shortly.
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
