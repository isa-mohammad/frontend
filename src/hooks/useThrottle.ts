import { useEffect, useRef, useState } from "react";

export const useThrottle = <T>(value: T, limit: number = 100) => {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecuted = useRef<number>(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastExecuted.current >= limit) {
        setThrottledValue(value);
        lastExecuted.current = Date.now();
      }
    }, limit - (Date.now() - lastExecuted.current));

    return () => clearTimeout(handler);
  }, [value, limit]);

  return throttledValue;
};
