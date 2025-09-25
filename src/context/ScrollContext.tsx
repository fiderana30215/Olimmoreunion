import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

// 1. Define the context type
type ScrollContextType = {
  isScrolled: boolean;
};

// 2. Provide a default value (can be `null` if handled properly in consumer)
const ScrollContext = createContext<ScrollContextType | undefined>(undefined);
export default ScrollContext;

// 3. Define props type for the provider
type ScrollProviderProps = {
  children: ReactNode;
};

export function ScrollProvider({ children }: ScrollProviderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ScrollContext.Provider value={{ isScrolled }}>
      {children}
    </ScrollContext.Provider>
  );
}

