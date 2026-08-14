import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ThemeControls } from './components/ThemeControls';
import { LeftSidebar } from './components/LeftSidebar';
import { RightPanel } from './components/RightPanel';
import { SilkBackground } from './components/SilkBackground';
const sections = [
    { id: 'about', label: 'À propos' },
    { id: 'skills', label: 'Compétences' },
    { id: 'studies', label: 'Études' },
    { id: 'experiences', label: 'Expériences' },
    { id: 'contact', label: 'Contact' },
];
const App = () => {
    const [activeSection, setActiveSection] = useState('about');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const handleChangeSection = (s) => {
        setActiveSection(s);
        setMobileMenuOpen(false);
    };
    return (_jsxs("div", { className: "relative min-h-screen", children: [_jsx(SilkBackground, {}), _jsx("div", { className: "min-h-screen bg-[rgb(var(--color-primary-soft))]/60 text-[rgb(var(--color-text))] flex items-center justify-center px-2 py-2 relative z-10", children: _jsxs("div", { className: "w-full h-[calc(100vh-24px)] max-w-7xl rounded-3xl border border-[rgb(var(--color-secondary))]/40 bg-[rgb(var(--color-bg))]/95 shadow-[0_18px_50px_rgba(15,23,42,0.35)] overflow-hidden relative", children: [_jsxs("div", { className: "flex h-full", children: [_jsx("div", { className: "hidden lg:block w-72 border-r border-[rgb(var(--color-secondary))]/40 bg-[rgb(var(--color-primary-soft))]/25", children: _jsx(LeftSidebar, { sections: sections, activeSection: activeSection, onChangeSection: handleChangeSection }) }), _jsxs("div", { className: "flex-1 flex flex-col", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-[rgb(var(--color-secondary))]/30 px-4 py-3 lg:hidden bg-[rgb(var(--color-bg))]/90", children: [_jsx("button", { type: "button", onClick: () => setMobileMenuOpen(true), className: "rounded-full bg-[rgb(var(--color-primary))] px-3 py-1 text-xs font-semibold text-[rgb(var(--color-text-on-primary))] shadow", children: "Menu" }), _jsxs("div", { className: "text-right", children: [_jsx("h1", { className: "text-base font-semibold", children: "Somkhit-Willy" }), _jsx("p", { className: "text-[11px] text-[rgb(var(--color-text))/0.7]", children: "D\u00E9veloppeur web & jeux" })] }), _jsx(ThemeControls, {})] }), _jsx("div", { className: "flex-1 p-4 sm:p-6 lg:p-8 bg-[rgb(var(--color-primary-soft))]/10", children: _jsx(RightPanel, { activeSection: activeSection }) })] })] }), mobileMenuOpen && (_jsxs("div", { className: "lg:hidden fixed inset-0 z-40", children: [_jsx("button", { type: "button", onClick: () => setMobileMenuOpen(false), className: "absolute inset-0 bg-black/40" }), _jsx("div", { className: "absolute inset-y-0 left-0 w-72 bg-[rgb(var(--color-bg))] shadow-xl animate-[slideInLeft_220ms_ease-out]", children: _jsx(LeftSidebar, { sections: sections, activeSection: activeSection, onChangeSection: handleChangeSection }) }), _jsx("style", { children: `
                  @keyframes slideInLeft {
                    from { transform: translateX(-100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                  }
                ` })] }))] }) })] }));
};
export default App;
