import { useTheme as useNextTheme } from 'next-themes';
import { useState, useEffect } from 'react';

export const useTheme = () => {
  const { theme, setTheme, systemTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  return {
    theme: (theme || 'light') as 'light' | 'dark',
    toggleTheme,
    mounted,
  };
};
