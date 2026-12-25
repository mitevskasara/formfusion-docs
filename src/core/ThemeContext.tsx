import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState
} from 'react';

import { ThemeName } from '@/core/theme';
import { isThemeName, THEME_STORAGE_KEY } from '@/core/themeCss';
import Storage from '@/utils/storage';

interface ThemeContextValue {
    theme: ThemeName;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: 'light',
    toggleTheme: () => {}
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<ThemeName>('light');

    useEffect(() => {
        const initial = document.documentElement.dataset.theme;
        if (isThemeName(initial)) setTheme(initial);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((current) => {
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.dataset.theme = next;
            Storage.set(THEME_STORAGE_KEY, next);
            return next;
        });
    }, []);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
