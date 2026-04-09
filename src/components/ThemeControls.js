import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTheme } from './ThemeProvider';
export const ThemeControls = () => {
    const { primaryColor, setPrimaryColor } = useTheme();
    return (_jsxs("div", { className: "flex items-center gap-2 text-xs", children: [_jsx("span", { className: "hidden sm:inline text-[rgb(var(--color-text))/0.7]", children: "Couleur" }), _jsx("input", { type: "color", value: primaryColor, onChange: (e) => setPrimaryColor(e.target.value), className: "h-6 w-6 cursor-pointer rounded border border-slate-300 bg-transparent p-0" })] }));
};
