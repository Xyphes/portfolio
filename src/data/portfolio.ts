export type Locale = 'fr' | 'en'

export type SectionId = 'about' | 'experiences' | 'skills' | 'studies' | 'contact'

export type ExperienceId = 'thales' | 'ekino' | 'agence3d' | 'idf' | 'ecp'

export type LocalizedText = {
    fr: string
    en: string
}

export type Experience = {
    id: ExperienceId
    company: string
    role: LocalizedText
    period: LocalizedText
    summary: LocalizedText
    achievements: Record<Locale, string[]>
    technologies: string[]
    logo?: string
}

export type MapTarget = {
    id: SectionId | ExperienceId
    kind: 'home' | 'mission' | 'academy' | 'workshop' | 'contact'
    label: LocalizedText
    x: number
    y: number
}

export const t = (value: LocalizedText, locale: Locale) => value[locale]

export const experiences: Experience[] = [
    {
        id: 'thales',
        company: 'Thales',
        role: { fr: 'Software Engineer en alternance', en: 'Software Engineer Apprentice' },
        period: { fr: '2023 - 2026 (3 ans)', en: '2023 - 2026 (3 years)' },
        summary: {
            fr: 'Développement d’un SDK cartographique utilisé par Thales et plusieurs entreprises partenaires.',
            en: 'Development of a mapping SDK used by Thales and several partner companies.',
        },
        achievements: {
            fr: [
                'Développement et maintenance d’un SDK cartographique en TypeScript.',
                'Mise en conformité avec les standards NVG BINDING, MIL-STD-2525 et APP-6.',
                'Conception et automatisation de tests end-to-end pour renforcer qualité, fiabilité et interopérabilité.',
                'Réduction des erreurs et des régressions grâce à une couverture de tests systématique.',
                'Amélioration continue du moteur cartographique et du rendu symbolique.',
            ],
            en: [
                'Development and maintenance of a TypeScript mapping SDK.',
                'Compliance work for NVG BINDING, MIL-STD-2525 and APP-6 standards.',
                'Design and automation of end-to-end tests for quality, reliability and interoperability.',
                'Reduction of errors and regressions through systematic test coverage.',
                'Continuous improvement of the mapping engine and symbolic rendering.',
            ],
        },
        technologies: ['TypeScript', 'E2E testing', 'Mapping SDK', 'Standards'],
        logo: '/images/companies/thales.png',
    },
    {
        id: 'ekino',
        company: 'Ekino - VN',
        role: { fr: 'Cybersecurity Engineer Intern', en: 'Cybersecurity Engineer Intern' },
        period: { fr: 'Juin - juillet 2026 (2 mois)', en: 'June - July 2026 (2 months)' },
        summary: {
            fr: 'Analyse de la sécurité d’applications web et automatisation de la détection de vulnérabilités.',
            en: 'Web application security analysis and automated vulnerability detection.',
        },
        achievements: {
            fr: [
                'Analyse d’applications web et identification de vulnérabilités comme les XSS et injections SQL.',
                'Développement de scripts pour détecter et vérifier systématiquement les vulnérabilités.',
                'Réalisation de tests de sécurité et proposition de pistes de correction.',
                'Contribution à des tâches DevOps liées aux environnements et au déploiement des outils de sécurité.',
            ],
            en: [
                'Web application analysis and identification of vulnerabilities such as XSS and SQL injection.',
                'Development of scripts to systematically detect and verify vulnerabilities.',
                'Security testing, result analysis and remediation proposals.',
                'Contribution to DevOps tasks for security tool environments and deployment.',
            ],
        },
        technologies: ['Cybersecurity', 'Automation', 'XSS', 'SQL injection', 'DevOps'],
    },
    {
        id: 'agence3d',
        company: 'L’Agence 3D',
        role: { fr: 'Développeur', en: 'Developer' },
        period: { fr: 'Février - juillet 2023 (6 mois)', en: 'February - July 2023 (6 months)' },
        summary: {
            fr: 'Création d’une Progressive Web App et contribution à plusieurs projets web.',
            en: 'Development of a Progressive Web App and contribution to several web projects.',
        },
        achievements: {
            fr: [
                'Développement de projets web, de la conception à la mise en production.',
                'Conception et suivi de fonctionnalités fullstack avec React et PHP.',
                'Collaboration avec les équipes créatives pour garantir la cohérence technique et visuelle.',
            ],
            en: [
                'Web development from initial design through production.',
                'Design and oversight of full-stack features using React and PHP.',
                'Collaboration with creative teams to ensure technical and visual consistency.',
            ],
        },
        technologies: ['React', 'PHP', 'PWA', 'Full-stack'],
        logo: '/images/companies/lagence3d.png',
    },
    {
        id: 'idf',
        company: 'Région Île-de-France',
        role: { fr: 'Chef de projet et développeur', en: 'Project Manager and Developer' },
        period: { fr: 'Juillet - décembre 2022 (6 mois)', en: 'July - December 2022 (6 months)' },
        summary: {
            fr: 'Développement d’une application mobile destinée à promouvoir la région.',
            en: 'Development of a mobile application promoting the region.',
        },
        achievements: {
            fr: [
                'Gestion du projet avec suivi des objectifs et du planning.',
                'Conception d’interfaces et développement d’une application mobile.',
                'Développement fullstack avec React, Flutter, PHP, C#, Java et MySQL.',
            ],
            en: [
                'Project management including objective tracking and scheduling.',
                'Interface design and mobile application development.',
                'Full-stack development with React, Flutter, PHP, C#, Java and MySQL.',
            ],
        },
        technologies: ['React', 'Flutter', 'PHP', 'C#', 'Java', 'MySQL'],
        logo: '/images/companies/idf.png',
    },
    {
        id: 'ecp',
        company: 'Europ’ Computer Performance',
        role: { fr: 'Développeur', en: 'Developer' },
        period: { fr: 'Mai - août 2021 (4 mois)', en: 'May - August 2021 (4 months)' },
        summary: {
            fr: 'Maintenance et optimisation du site web de l’entreprise.',
            en: 'Maintenance and optimization of the company website.',
        },
        achievements: {
            fr: [
                'Amélioration des performances et de l’expérience utilisateur.',
                'Diagnostic et correction d’anomalies, puis développement de nouvelles fonctionnalités métiers.',
            ],
            en: [
                'Improvement of website performance and user experience.',
                'Issue diagnosis and correction, followed by development of new business features.',
            ],
        },
        technologies: ['Web performance', 'Debugging', 'UX'],
        logo: '/images/companies/ecp.png',
    },
]

export const mapTargets: MapTarget[] = [
    { id: 'about', kind: 'home', label: { fr: 'Camp de Willy', en: 'Willy’s camp' }, x: 50, y: 49 },
    { id: 'skills', kind: 'workshop', label: { fr: 'Atelier des compétences', en: 'Skills workshop' }, x: 12, y: 14 },
    { id: 'studies', kind: 'academy', label: { fr: 'Académie', en: 'Academy' }, x: 48, y: 13 },
    { id: 'thales', kind: 'mission', label: { fr: 'Mission Thales', en: 'Thales mission' }, x: 81, y: 16 },
    { id: 'ekino', kind: 'mission', label: { fr: 'Mission Ekino', en: 'Ekino mission' }, x: 17, y: 43 },
    { id: 'agence3d', kind: 'mission', label: { fr: 'Mission Agence 3D', en: 'Agence 3D mission' }, x: 78, y: 45 },
    { id: 'idf', kind: 'mission', label: { fr: 'Mission Île-de-France', en: 'Île-de-France mission' }, x: 20, y: 78 },
    { id: 'ecp', kind: 'mission', label: { fr: 'Mission ECP', en: 'ECP mission' }, x: 50, y: 78 },
    { id: 'contact', kind: 'contact', label: { fr: 'Relais de contact', en: 'Contact outpost' }, x: 80, y: 72 },
]

export const skillGroups: Array<{ title: LocalizedText; items: string[] }> = [
    { title: { fr: 'Langages', en: 'Programming languages' }, items: ['C/C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python', 'PHP', 'SQL', 'Bash', 'Kotlin', 'Dart'] },
    { title: { fr: 'Frameworks et outils', en: 'Frameworks and tools' }, items: ['React', 'Vite', 'Unity', 'Flutter', 'GitHub', 'XAML', 'MySQL', 'Spring Boot', 'Tailwind', 'Android Studio', 'Jira', 'Docker', 'Linux'] },
    { title: { fr: 'Savoir-être', en: 'Soft skills' }, items: ['Travail d’équipe / Teamwork', 'Communication', 'Analyse', 'Résolution de problèmes / Problem solving', 'Créativité / Creativity', 'Rigueur / Rigor', 'Autonomie / Autonomy'] },
    { title: { fr: 'Langues parlées', en: 'Spoken languages' }, items: ['Français / French', 'English / Anglais', 'Mandarin', 'Español'] },
]

export const studies = [
    {
        school: 'EPITA',
        title: { fr: 'École d’ingénieurs en informatique', en: 'Computer Engineering School' },
        details: {
            fr: ['Jeu vidéo en C#', 'Launcher de jeux en XAML', 'OCR en C', 'Shell POSIX en C (42SH)', 'Piscines C, C++, SQL, Java et JavaScript'],
            en: ['C# video game', 'XAML game launcher', 'OCR application in C', 'POSIX shell in C (42SH)', 'Intensive C, C++, SQL, Java and JavaScript training'],
        },
        logo: '/images/schools/epita.png',
    },
    {
        school: 'Heriot-Watt',
        title: { fr: 'Semestre international en Écosse', en: 'International semester in Scotland' },
        details: {
            fr: ['Ambassadeur EPITA', 'Site dynamique en HTML, CSS et PHP', 'Développement Flutter'],
            en: ['EPITA school ambassador', 'Dynamic website with HTML, CSS and PHP', 'Flutter development'],
        },
        logo: '/images/schools/heriotwatt.png',
    },
    {
        school: 'Lycée des Francs-Bourgeois',
        title: { fr: 'Baccalauréat scientifique, mention assez bien', en: 'Scientific Baccalaureate, graduated with honours' },
        details: { fr: [], en: [] },
        logo: '/images/schools/fb.png',
    },
]

export const copy = {
    nav: {
        about: { fr: 'À propos', en: 'About' },
        experiences: { fr: 'Missions', en: 'Missions' },
        skills: { fr: 'Compétences', en: 'Skills' },
        studies: { fr: 'Études', en: 'Education' },
        contact: { fr: 'Contact', en: 'Contact' },
    } satisfies Record<SectionId, LocalizedText>,
    intro: {
        title: { fr: 'Explorez mon parcours', en: 'Explore my journey' },
        body: {
            fr: 'Choisissez un lieu sur la carte ou utilisez le menu pour découvrir mon expérience.',
            en: 'Choose a place on the map or use the menu to discover my experience.',
        },
    },
}
