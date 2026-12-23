import { useEffect, useState } from "react";

interface HideOnScrollOptions {
  /** Always visible while the page is scrolled less than this many pixels. */
  offset?: number;
  /** Ignore movements smaller than this, so tiny finger jitters don't toggle the bar. */
  tolerance?: number;
}

/**
 * True while the visitor is scrolling down, false as soon as they scroll back up.
 * Used to get the mobile header and bottom bar out of the way while reading.
 */
export function useHideOnScroll({ offset = 80, tolerance = 8 }: HideOnScrollOptions = {}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Clamp to the real scroll range: iOS rubber-banding reports values outside it.
    const getY = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
    };

    let lastY = getY();

    const handleScroll = () => {
      const y = getY();

      if (y <= offset) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (Math.abs(y - lastY) < tolerance) return;

      setHidden(y > lastY);
      lastY = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [offset, tolerance]);

  return hidden;
}
