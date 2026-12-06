import dynamic from "next/dynamic";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckIcon } from "@radix-ui/react-icons";

const CommandPaletteDialog = dynamic(() => import("./CommandPaletteDialog"), {
  ssr: false,
});

interface CommandPaletteContextValue {
  open: boolean;
  isMac: boolean;
  openPalette: () => void;
  closePalette: () => void;
  togglePalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  open: false,
  isMac: true,
  openPalette: () => {},
  closePalette: () => {},
  togglePalette: () => {},
});

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2000);
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setHasOpened(true);
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && typeof prev.focus === "function") {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const togglePalette = useCallback(() => {
    setOpen((prev) => {
      if (!prev) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        setHasOpened(true);
        return true;
      }
      const prevEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prevEl && typeof prevEl.focus === "function") {
        requestAnimationFrame(() => prevEl.focus());
      }
      return false;
    });
  }, []);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform));
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        togglePalette();
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !open
      ) {
        const target = event.target as HTMLElement | null;
        const isEditable =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);
        if (!isEditable) {
          event.preventDefault();
          openPalette();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, openPalette, togglePalette]);

  return (
    <CommandPaletteContext.Provider
      value={{ open, isMac, openPalette, closePalette, togglePalette }}
    >
      {children}

      {hasOpened && open && (
        <CommandPaletteDialog onClose={closePalette} onNotify={showToast} />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="site-fade-up fixed bottom-6 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-200 bg-[#faf9f6] px-4 py-2 text-xs font-medium text-stone-800 shadow-lg dark:border-stone-700 dark:bg-[#1c1b18] dark:text-stone-100"
        >
          <CheckIcon
            className="h-3.5 w-3.5 text-teal-800 dark:text-teal-400"
            aria-hidden="true"
          />
          <span>{toast}</span>
        </div>
      )}
    </CommandPaletteContext.Provider>
  );
}
