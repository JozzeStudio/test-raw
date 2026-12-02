"use client";

import { createContext, useCallback, useContext, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { QuoteForm } from "@/components/QuoteForm";

type QuoteContextValue = { openQuote: () => void };

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote() {
  return useContext(QuoteContext);
}

// One quotation dialog for the whole site. Any QuoteButton opens it;
// /quote holds the same form as a page for direct links and no-JS visitors.
export function QuoteProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const openQuote = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      <dialog
        ref={dialogRef}
        className="quote-dialog"
        aria-label="Project form"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="relative px-5 pt-16 pb-8 md:px-12 md:pt-12 md:pb-12">
          <button
            type="button"
            onClick={close}
            className="btn btn-paper absolute top-4 right-4 min-h-11 px-5"
            aria-label="Close the project form"
          >
            Close
          </button>
          <QuoteForm key={pathname} />
        </div>
      </dialog>
    </QuoteContext.Provider>
  );
}
