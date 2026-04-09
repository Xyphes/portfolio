import { jsx as _jsx } from "react/jsx-runtime";
import { useTheme } from './ThemeProvider';
// Simple blurred gradient background that uses the CSS variables (no external dependency).
export const SilkBackground = () => {
    // keep hook to ensure we re-render when color changes
    const { primaryColor: _ } = useTheme();
    return (_jsx("div", { className: "fixed inset-0 -z-10 pointer-events-none", children: _jsx("div", { "aria-hidden": true, className: "w-full h-full filter blur-3xl", style: {
                background: 'radial-gradient(25% 25% at 10% 20%, rgb(var(--color-primary) / 0.18), transparent 18%),' +
                    'radial-gradient(30% 30% at 80% 75%, rgb(var(--color-primary-soft) / 0.12), transparent 25%)',
                mixBlendMode: 'overlay',
            } }) }));
};
