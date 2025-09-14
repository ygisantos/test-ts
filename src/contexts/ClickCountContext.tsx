import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";

export const ClickCounterContext = createContext<number>(0);
export const ClickCounterUpdateContext = createContext();

export default function ClickCounterProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const addCount = () => setCount(count + 1);   

  return (
    <ClickCounterContext.Provider value={count}>
        <ClickCounterUpdateContext.Provider value={addCount}>
        {children}
        </ClickCounterUpdateContext.Provider>
    </ClickCounterContext.Provider>
  );
}