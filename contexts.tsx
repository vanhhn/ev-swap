import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';

// --- Theme Context ---
type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};


// --- I18n Context ---
type Language = 'en' | 'vi';

interface I18nContextType {
  language: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string, options?: { [key: string]: string | number }) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [translations, setTranslations] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const [enResponse, viResponse] = await Promise.all([
          fetch('/locales/en.json'),
          fetch('/locales/vi.json'),
        ]);
        
        if (!enResponse.ok || !viResponse.ok) {
          throw new Error('Failed to fetch translation files');
        }

        const enData = await enResponse.json();
        const viData = await viResponse.json();
        
        setTranslations({ en: enData, vi: viData });
      } catch (error) {
        console.error("Could not load translations:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTranslations();
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  const t = useCallback((key: string, options?: { [key: string]: string | number }) => {
    const langTranslations = translations[language];
    if (!langTranslations) {
      return key;
    }

    const keys = key.split('.');
    let text: any = langTranslations;
    for (const k of keys) {
      if (text && typeof text === 'object' && text[k] !== undefined) {
        text = text[k];
      } else {
        return key;
      }
    }
    
    if (typeof text === 'string' && options) {
      Object.keys(options).forEach((optKey) => {
        text = text.replace(`{${optKey}}`, String(options[optKey]));
      });
    }

    return typeof text === 'string' ? text : key;
  }, [language, translations]);

  if (isLoading) {
    return null; // or a loading indicator
  }

  return (
    <I18nContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};