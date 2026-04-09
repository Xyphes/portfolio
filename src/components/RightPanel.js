import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AboutSection } from '../Sections/AboutSection';
import { SkillsSection } from '../Sections/SkillsSection';
import { StudiesSection } from '../Sections/StudiesSection';
import { ExperiencesSection } from '../Sections/ExperiencesSection';
import { ContactSection } from '../Sections/ContactSection';
export const RightPanel = ({ activeSection }) => {
    const renderSection = () => {
        switch (activeSection) {
            case 'skills':
                return _jsx(SkillsSection, {});
            case 'studies':
                return _jsx(StudiesSection, {});
            case 'experiences':
                return _jsx(ExperiencesSection, {});
            case 'contact':
                return _jsx(ContactSection, {});
            case 'about':
            default:
                return _jsx(AboutSection, {});
        }
    };
    return (_jsxs("div", { className: "relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-[rgb(var(--color-bg))]/90 shadow-sm dark:bg-slate-900/60 dark:border-slate-800", children: [_jsx("div", { className: "animate-[slideIn_250ms_ease-out] h-full p-5 sm:p-7", children: renderSection() }, activeSection), _jsx("style", { children: `
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(12px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        ` })] }));
};
