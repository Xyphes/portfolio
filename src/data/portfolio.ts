export type CaseStudy = {
    id: 'thales' | 'agence3d' | 'idf'
    number: string
    company: string
    period: string
    title: string
    summary: string
    problem: string
    contribution: string
    impact: string
    stack: string[]
    accent: 'cyan' | 'coral' | 'lime'
    visual: 'map' | 'web' | 'mobile'
}

export type JourneyItem = {
    period: string
    company: string
    role: string
    description: string
    tags: string[]
    logo: string
}

export type ExpertiseDomain = {
    id: 'cartography' | 'web' | 'mobile' | 'quality'
    index: string
    label: string
    shortLabel: string
    summary: string
    skills: string[]
    evidence: string
    caseId: CaseStudy['id']
}

export const caseStudies: CaseStudy[] = [
    {
        id: 'thales',
        number: '01',
        company: 'Thales',
        period: '2023 — 2026',
        title: 'Faire évoluer un SDK cartographique interopérable',
        summary:
            'Développement et maintenance d’une solution cartographique TypeScript utilisée par Thales et plusieurs entreprises partenaires.',
        problem:
            'Faire évoluer un moteur cartographique tout en respectant des standards métier exigeants et les besoins d’interopérabilité de plusieurs acteurs.',
        contribution:
            'Développement et maintenance du SDK, mise en conformité avec NVGBINDING, MIL-STD-2525 et APP-6, automatisation des tests end-to-end et amélioration continue du moteur comme du rendu symbolique.',
        impact:
            'Renforcement de la fiabilité et de l’interopérabilité du SDK, avec une réduction significative des erreurs et des régressions pour les équipes internes et partenaires.',
        stack: ['TypeScript', 'Tests E2E', 'SDK', 'Cartographie'],
        accent: 'cyan',
        visual: 'map',
    },
    {
        id: 'agence3d',
        number: '02',
        company: 'L’Agence 3D',
        period: 'Fév. — Juil. 2023',
        title: 'Concevoir une PWA entre technique et création',
        summary:
            'Développement d’une Progressive Web App et contributions à plusieurs produits web avec React et PHP.',
        problem:
            'Construire des expériences web cohérentes en conciliant les contraintes d’implémentation full-stack et une direction visuelle exigeante.',
        contribution:
            'Conception et suivi des fonctionnalités en full-stack — front-end React et back-end PHP — avec une collaboration étroite auprès des équipes créatives.',
        impact:
            'Livraison de plusieurs expériences web cohérentes sur les plans technique et visuel, de la conception jusqu’à la mise en production.',
        stack: ['React', 'PHP', 'PWA', 'UI'],
        accent: 'coral',
        visual: 'web',
    },
    {
        id: 'idf',
        number: '03',
        company: 'Région Île-de-France',
        period: 'Juil. — Déc. 2022',
        title: 'Créer une expérience mobile de valorisation territoriale',
        summary:
            'Conception d’une application mobile destinée à promouvoir la Région Île-de-France.',
        problem:
            'Transformer un objectif de promotion territoriale en une expérience mobile claire et accessible.',
        contribution:
            'Pendant six mois, pilotage du projet et développement : conception de l’interface puis réalisation du front-end en Flutter, HTML et CSS.',
        impact:
            'Création d’une expérience mobile au service de la découverte et de la valorisation de la région.',
        stack: ['Flutter', 'Dart', 'HTML', 'CSS'],
        accent: 'lime',
        visual: 'mobile',
    },
]

export const journey: JourneyItem[] = [
    {
        period: '2023 — 2026',
        company: 'Thales',
        role: 'Software Engineer · Alternance',
        description:
            'Développement et maintenance d’un SDK cartographique TypeScript, conformité à trois standards métier et tests E2E réduisant erreurs et régressions.',
        tags: ['TypeScript', 'SDK', 'Tests E2E'],
        logo: '/images/companies/thales.png',
    },
    {
        period: 'Fév. — Juil. 2023',
        company: 'L’Agence 3D',
        role: 'Développeur full-stack',
        description:
            'Développement d’une PWA et de projets React/PHP, du suivi des fonctionnalités à la mise en production, avec les équipes créatives.',
        tags: ['React', 'PHP', 'Production'],
        logo: '/images/companies/lagence3d.png',
    },
    {
        period: 'Juil. — Déc. 2022',
        company: 'Région Île-de-France',
        role: 'Chef de projet & développeur',
        description:
            'Six mois de pilotage, conception d’interface et développement front-end d’une application mobile de promotion territoriale.',
        tags: ['Flutter', 'Dart', 'Gestion de projet'],
        logo: '/images/companies/idf.png',
    },
    {
        period: 'Janv. — Juin 2022',
        company: 'Sleepless',
        role: 'Chef de projet & développeur',
        description:
            'Suivi des objectifs et du planning, conception d’interfaces et développement full-stack avec React, Flutter, PHP, C#, Java et MySQL.',
        tags: ['Full-stack', 'C# · Java', 'MySQL'],
        logo: '/images/companies/sleepless.png',
    },
    {
        period: 'Mai — Août 2021',
        company: 'Europ’ Computer Performance',
        role: 'Développeur',
        description:
            'Maintenance et optimisation du site, diagnostic d’anomalies et développement de fonctionnalités répondant aux besoins métier et à l’expérience utilisateur.',
        tags: ['Performance', 'Diagnostic', 'UX'],
        logo: '/images/companies/ecp.png',
    },
]

export const expertiseDomains: ExpertiseDomain[] = [
    {
        id: 'cartography',
        index: '01',
        label: 'Cartographie & systèmes complexes',
        shortLabel: 'Cartographie',
        summary:
            'Transformer des contraintes métier et des standards exigeants en outils clairs, fiables et interopérables.',
        skills: ['TypeScript', 'SDK', 'NVGBINDING', 'MIL-STD-2525', 'APP-6'],
        evidence:
            'Trois années de développement sur un SDK cartographique utilisé par Thales et plusieurs entreprises partenaires.',
        caseId: 'thales',
    },
    {
        id: 'web',
        index: '02',
        label: 'Interfaces & produits web',
        shortLabel: 'Web',
        summary:
            'Concevoir des interfaces utiles en gardant le lien entre architecture, intégration et intention visuelle.',
        skills: ['React', 'JavaScript', 'PHP', 'HTML', 'CSS', 'PWA'],
        evidence:
            'Une PWA et plusieurs projets web réalisés au contact direct d’équipes créatives.',
        caseId: 'agence3d',
    },
    {
        id: 'mobile',
        index: '03',
        label: 'Expériences mobiles',
        shortLabel: 'Mobile',
        summary:
            'Passer d’un besoin produit à une expérience mobile structurée, lisible et adaptée à son contexte.',
        skills: ['Flutter', 'Dart', 'Kotlin', 'Android Studio', 'UI mobile'],
        evidence:
            'Conception et développement front-end d’une application de valorisation de la Région Île-de-France.',
        caseId: 'idf',
    },
    {
        id: 'quality',
        index: '04',
        label: 'Qualité & delivery',
        shortLabel: 'Qualité',
        summary:
            'Sécuriser les évolutions par le test, l’analyse, la collaboration et une amélioration continue pragmatique.',
        skills: ['Tests E2E', 'Git', 'Jira', 'Agile', 'Interopérabilité'],
        evidence:
            'Conception et automatisation de tests end-to-end pour garantir qualité et interopérabilité.',
        caseId: 'thales',
    },
]

export const recruiterProofs = [
    {
        value: '3 ans',
        label: 'sur un SDK cartographique TypeScript chez Thales',
    },
    {
        value: '3 standards',
        label: 'NVGBINDING, MIL-STD-2525 et APP-6',
    },
    {
        value: 'E2E',
        label: 'des tests automatisés au service de l’interopérabilité',
    },
    {
        value: 'Sept. 2026',
        label: 'disponible pour un CDI en développement logiciel',
    },
]
