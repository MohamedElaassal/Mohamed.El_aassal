export interface Project {
  id: number
  title: {
    en: string
    fr: string
  }
  description: {
    en: string
    fr: string
  }
  detailedDescription: {
    en: string
    fr: string
  }
  features: {
    en: string[]
    fr: string[]
  }
  image: string
  images: string[]
  date: string
  role: {
    en: string
    fr: string
  }
  type: {
    en: string
    fr: string
  }
  technologies: string[]
  githubUrl: string
  demoUrl: string
  mediumUrl?: string
  category: 'all' | 'web' | 'cloudDevOps'
}

export const projects: Project[] = [
  {
    id: 16,
    category: 'cloudDevOps',
    title: {
      en: 'LiteGit - Lightweight Git in Python',
      fr: 'LiteGit - Git léger en Python',
    },
    description: {
      en: 'A lightweight Git implementation built from scratch in Python to explore Git internals: objects, commits, trees, refs, index, and version control fundamentals.',
      fr: 'Une implémentation légère de Git écrite from scratch en Python pour explorer les internals de Git : objets, commits, trees, refs, index et fondamentaux du contrôle de version.',
    },
    detailedDescription: {
      en: 'LiteGit is a small Git written in Python : not a full replacement, just the core bits (init, add, commit, status, and more) so you can see how Git actually works under the hood. It uses the same on-disk format as real Git, ships as an installable CLI (stdlib only, Python 3.10+), and was built while following Thibault Polge\'s "Write yourself a Git!" guide, split across modular files instead of one big script.',
      fr: 'LiteGit est un petit Git écrit en Python : pas un remplacement complet, seulement le cœur (init, add, commit, status, et plus) pour comprendre comment Git fonctionne vraiment. Il réutilise le même format disque que Git, s\'installe en CLI (stdlib uniquement, Python 3.10+), et s\'inspire du guide « Write yourself a Git! » de Thibault Polge, avec un code découpé en modules.',
    },
    features: {
      en: [
        'Core commands: init, add/rm, commit, status, log, checkout',
        'Object store: blobs, trees, commits, tags, and refs',
        'Index / staging area with cat-file, hash-object, ls-tree, ls-files',
        'Refs, tags, rev-parse, and .gitignore via check-ignore',
        'Compatible on-disk format with real Git for many features',
        'Installable CLI via pip (stdlib only, no third-party deps)',
        'Unit tests with Python unittest',
      ],
      fr: [
        'Commandes cœur : init, add/rm, commit, status, log, checkout',
        'Stockage d\'objets : blobs, trees, commits, tags et refs',
        'Index / staging avec cat-file, hash-object, ls-tree, ls-files',
        'Refs, tags, rev-parse et .gitignore via check-ignore',
        'Format disque compatible avec Git pour de nombreuses fonctionnalités',
        'CLI installable via pip (stdlib uniquement, sans dépendances tierces)',
        'Tests unitaires avec Python unittest',
      ],
    },
    image: '/Projects/LiteGit/LiteGit.png',
    images: ['/Projects/LiteGit/LiteGit.png'],
    date: '2026',
    role: {
      en: 'Software/DevOps engineer',
      fr: 'Ingénieur logiciel / DevOps',
    },
    type: {
      en: 'Open Source CLI',
      fr: 'CLI open source',
    },
    technologies: ['Python', 'Git Internals', 'CLI', 'unittest'],
    githubUrl: 'https://github.com/MohamedElaassal/mini-Git',
    demoUrl: '#',
  },
  {
    id: 1,
    category: 'cloudDevOps',
    title: {
      en: 'Code2Cloud - From Code to Cloud',
      fr: 'Code2Cloud - Du Code au Cloud',
    },
    description: {
      en: 'Hands-on DevOps project that takes a full-stack app from local code to a fully deployed cloud setup with containerization, infrastructure as code, and automated CI/CD.',
      fr: "Projet DevOps pratique qui fait passer une application full-stack du code local a un deploiement cloud complet avec conteneurisation, infrastructure as code et CI/CD automatise.",
    },
    detailedDescription: {
      en: 'A complete DevOps journey that starts with a React frontend, Express.js API, and MySQL database, then containerizes the stack with Docker, provisions cloud infrastructure with Terraform on GCP, and automates deployments using GitHub Actions on a cloud VM.',
      fr: 'Un parcours DevOps complet qui commence avec un frontend React, une API Express.js et une base MySQL, puis conteneurise le stack avec Docker, provisionne l infrastructure cloud avec Terraform sur GCP et automatise les deploiements via GitHub Actions sur une VM cloud.',
    },
    features: {
      en: [
        'Containerized full-stack app with Docker and Docker Compose',
        'Infrastructure provisioning on GCP with Terraform',
        'Automated CI/CD pipeline using GitHub Actions',
        'Deployment to cloud VM via SSH-based workflow',
        'End-to-end from local development to public access',
      ],
      fr: [
        'Application full-stack conteneurisee avec Docker et Docker Compose',
        'Provisionnement infrastructure sur GCP avec Terraform',
        'Pipeline CI/CD automatise avec GitHub Actions',
        'Deploiement sur VM cloud via workflow SSH',
        'Parcours complet du local a l acces public',
      ],
    },
    image: '/Projects/8-Code2Cloud/images/default.png',
    images: [
      '/Projects/8-Code2Cloud/images/default.png',
      '/Projects/8-Code2Cloud/images/architecture.png',
    ],
    date: '2026',
    role: {
      en: 'DevOps Engineer',
      fr: 'Ingenieur DevOps',
    },
    type: {
      en: 'DevOps Project',
      fr: 'Projet DevOps',
    },
    technologies: ['GCP', 'Terraform', 'GitHub Actions', 'Docker', 'Docker Compose', 'MySQL', 'Express.js', 'React'],
    githubUrl: 'https://github.com/MohamedElaassal/101-DevOps',
    demoUrl: '#',
    mediumUrl:
      'https://medium.com/@mohamedelaassal42/from-code-to-cloud-a-hands-on-devops-project-2d6350c9a6bc',
  },
  {
    id: 15,
    category: 'web',
    title: {
      en: 'Vidhub.ai - Multi-tenant Video SaaS',
      fr: 'Vidhub.ai - SaaS Video Multi-tenant',
    },
    description: {
      en: 'Multi-tenant SaaS built with Next.js, Prisma, and PostgreSQL, deployed via Coolify with Stripe payments.',
      fr: 'SaaS multi-tenant construit avec Next.js, Prisma et PostgreSQL, deploye via Coolify avec paiements Stripe.',
    },
    detailedDescription: {
      en: 'Vidhub.ai delivers a scalable SaaS platform with tenant isolation, subscription management, and production deployment on a dedicated server using Coolify. It includes a complete billing flow with Stripe.',
      fr: "Vidhub.ai propose une plateforme SaaS evolutive avec isolation des tenants, gestion des abonnements et deploiement sur serveur dedie via Coolify. Le flux de paiement est gere par Stripe.",
    },
    features: {
      en: [
        'Multi-tenant architecture',
        'Subscription billing with Stripe',
        'Prisma ORM with PostgreSQL',
        'Production deployment via Coolify',
        'Admin and tenant dashboards',
      ],
      fr: [
        'Architecture multi-tenant',
        'Facturation par abonnement via Stripe',
        'ORM Prisma avec PostgreSQL',
        'Deploiement production via Coolify',
        'Tableaux de bord admin et tenant',
      ],
    },
    image: '/Projects/Vidhub.ai/images/default.png',
    images: [
      '/Projects/Vidhub.ai/images/default.png',
      '/Projects/Vidhub.ai/images/1.png',
      '/Projects/Vidhub.ai/images/2.png',
      '/Projects/Vidhub.ai/images/3.png',
      '/Projects/Vidhub.ai/images/4.png',
      '/Projects/Vidhub.ai/images/5.png',
      '/Projects/Vidhub.ai/images/6.png',
      '/Projects/Vidhub.ai/images/7.png',
    ],
    date: '2026',
    role: {
      en: 'Software/DevOps engineer',
      fr: 'Ingénieur logiciel / DevOps',
    },
    type: {
      en: 'SaaS Platform',
      fr: 'Plateforme SaaS',
    },
    technologies: [
      'Next.js',
      'Prisma',
      'PostgreSQL',
      'Stripe',
      'Coolify',
      'AWS S3',
      'ElevenLabs',
      'Google Auth',
      'YouTube API',
      'Docker Compose',
      'CI/CD Pipeline',
    ],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 14,
    category: 'web',
    title: {
      en: 'Corat.ai - AI Dubbing & Localization',
      fr: 'Corat.ai - Doublage et Localisation IA',
    },
    description: {
      en: 'YouTube dubbing platform that translates and localizes videos across languages with a modern web interface.',
      fr: 'Plateforme de doublage YouTube qui traduit et localise des videos en plusieurs langues via une interface moderne.',
    },
    detailedDescription: {
      en: 'Corat.ai streamlines video localization with project-based workflows, language targeting, and automated audio output. It is built as a full-stack web app with Laravel, React, and MySQL.',
      fr: "Corat.ai simplifie la localisation video avec des workflows par projet, des langues cibles et une sortie audio automatisee. L'application est construite avec Laravel, React et MySQL.",
    },
    features: {
      en: [
        'Video localization workflows',
        'Multi-language dubbing projects',
        'Audio export and delivery',
        'Project tracking dashboard',
        'Secure authentication and roles',
      ],
      fr: [
        'Workflows de localisation video',
        'Projets de doublage multilingues',
        'Export audio et livraison',
        'Tableau de bord de suivi',
        'Authentification et roles securises',
      ],
    },
    image: '/Projects/Corat.ai/images/default.png',
    images: [
      '/Projects/Corat.ai/images/default.png',
      '/Projects/Corat.ai/images/1.png',
      '/Projects/Corat.ai/images/2.png',
    ],
    date: '2026',
    role: {
      en: 'Software/DevOps engineer',
      fr: 'Ingénieur logiciel / DevOps',
    },
    type: {
      en: 'Localization Platform',
      fr: 'Plateforme de Localisation',
    },
    technologies: ['Laravel', 'React', 'MySQL', 'AWS S3', 'ElevenLabs', 'Google Auth', 'YouTube API'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 13,
    category: 'web',
    title: {
      en: 'SAM - Smart Administrative Assistant',
      fr: 'SAM - Assistant Administratif Intelligent',
    },
    description: {
      en: 'Modern full-stack platform that guides Moroccan citizens through administrative procedures with an AI assistant.',
      fr: 'Plateforme full-stack moderne qui guide les citoyens marocains dans leurs demarches administratives via un assistant IA.',
    },
    detailedDescription: {
      en: 'SAM centralizes administrative services with a searchable catalog, bilingual interface, and an AI chatbot powered by Google Gemini. It also supports voice questions through ElevenLabs, conversation history, and a responsive UI with light/dark modes.',
      fr: "SAM centralise les services administratifs avec un catalogue consultable, une interface bilingue et un chatbot IA base sur Google Gemini. Il propose aussi la voix via ElevenLabs, l'historique des conversations et un UI responsive en clair/sombre.",
    },
    features: {
      en: [
        'Service catalog with categories',
        'Advanced keyword search (FR/AR)',
        'AI chatbot with smart suggestions',
        'Voice questions with transcription',
        'Conversation history for users',
        'Multilingual UI with RTL support',
        'Light and dark themes',
      ],
      fr: [
        'Catalogue de services par categories',
        'Recherche avancee par mots-cles (FR/AR)',
        'Chatbot IA avec suggestions pertinentes',
        'Questions vocales avec transcription',
        'Historique des conversations',
        'Interface multilingue avec support RTL',
        'Themes clair et sombre',
      ],
    },
    image: '/Projects/SAM/images/default.png',
    images: [
      '/Projects/SAM/images/default.png',
      '/Projects/SAM/images/1.png',
      '/Projects/SAM/images/2.png',
      '/Projects/SAM/images/3.png',
      '/Projects/SAM/images/4.png',
      '/Projects/SAM/images/5.png',
    ],
    date: '2026',
    role: {
      en: 'Full Stack Developer',
      fr: 'Developpeur Full Stack',
    },
    type: {
      en: 'Civic Assistant Platform',
      fr: 'Plateforme d Assistance Citoyenne',
    },
    technologies: ['Spring Boot', 'React', 'MySQL', 'Google Gemini API', 'ElevenLabs'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 12,
    category: 'web',
    title: {
      en: 'Attendify AI - Smart Attendance',
      fr: 'Attendify AI - Presence Intelligente',
    },
    description: {
      en: 'AI-powered attendance system using facial recognition for fast and reliable check-ins in academic settings.',
      fr: 'Systeme de presence intelligent base sur la reconnaissance faciale pour des pointages rapides et fiables en milieu academique.',
    },
    detailedDescription: {
      en: 'Attendify AI is an academic project that combines FastAPI, React, and InsightFace to automate attendance. It provides real-time check-ins, secure identity verification, and a clean dashboard for tracking presence over time.',
      fr: "Attendify AI est un projet academique qui combine FastAPI, React et InsightFace pour automatiser la presence. Il offre des pointages en temps reel, une verification d'identite fiable et un tableau de bord clair pour le suivi.",
    },
    features: {
      en: [
        'Face recognition-based check-in',
        'Real-time attendance tracking',
        'Student and session management',
        'Secure authentication flow',
        'Admin dashboard and reports',
      ],
      fr: [
        'Pointage via reconnaissance faciale',
        'Suivi de presence en temps reel',
        'Gestion des etudiants et des seances',
        'Flux d authentification securise',
        'Tableau de bord admin et rapports',
      ],
    },
    image: '/Projects/Attendify/images/default.png',
    images: [
      '/Projects/Attendify/images/default.png',
    ],
    date: '2026',
    role: {
      en: 'Full Stack Developer',
      fr: 'Developpeur Full Stack',
    },
    type: {
      en: 'AI Attendance System',
      fr: 'Systeme de Presence IA',
    },
    technologies: ['FastAPI', 'React', 'InsightFace', 'MySQL', 'Python'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 2,
    category: 'web',
    title: {
      en: 'RESO Finance - Training Funding Management',
      fr: 'RESO Finance - Gestion du Financement de Formation',
    },
    description: {
      en: 'Freelance Project: A web solution dedicated to training funding management and tracking relationships between RESO Finance (administration) and its training partners. This application digitalizes and optimizes the entire internal process.',
      fr: 'Projet Freelance: Une solution web dédiée à la gestion du financement de la formation et au suivi des relations entre RESO Finance (administration) et ses partenaires formateurs. Cette application digitalise et optimise l\'ensemble du processus interne.',
    },
    detailedDescription: {
      en: 'Freelance Project: The RESO Finance platform is a comprehensive web solution that digitalizes and optimizes the entire internal process, from creating funding requests to managing training exits, while integrating external services such as electronic signatures. It enables centralized, secure, and efficient management of administrative and financial operations, improving traceability, collaboration, and processing speed.',
      fr: 'Projet Freelance: La plateforme RESO Finance est une solution web complète qui digitalise et optimise l\'ensemble du processus interne, depuis la création des demandes de financement jusqu\'à la gestion des sorties de formation, tout en intégrant des services externes tels que la signature électronique. Elle permet un pilotage centralisé, sécurisé et efficace des opérations administratives et financières, améliorant ainsi la traçabilité, la collaboration et la rapidité de traitement.',
    },
    features: {
      en: [
        'Training funding request management',
        'Partner trainer relationship tracking',
        'Electronic signature integration (Yousign API)',
        'Google OAuth authentication',
        'Admin and trainer dashboards',
        'Dark mode support',
        'User management system',
        'Email notifications',
      ],
      fr: [
        'Gestion des demandes de financement de formation',
        'Suivi des relations avec les formateurs partenaires',
        'Intégration de signature électronique (API Yousign)',
        'Authentification Google OAuth',
        'Tableaux de bord admin et formateur',
        'Support du mode sombre',
        'Système de gestion des utilisateurs',
        'Notifications par email',
      ],
    },
    image: '/Projects/7-Reso-finance/1.png',
    images: [
      '/Projects/7-Reso-finance/1.png',
      '/Projects/7-Reso-finance/3.png',
    ],
    date: '2025',
    role: {
      en: 'Full Stack Developer (Freelance)',
      fr: 'Développeur Full Stack (Freelance)',
    },
    type: {
      en: 'Freelance - Financial Management Platform',
      fr: 'Freelance - Plateforme de Gestion Financière',
    },
    technologies: ['Laravel', 'React', 'Inertia.js', 'MySQL', 'Tailwind CSS', 'Yousign API', 'Google OAuth', 'Hostinger'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 3,
    category: 'cloudDevOps',
    title: {
      en: 'Automated CI/CD Pipeline with Kubernetes',
      fr: 'Pipeline CI/CD automatisé avec Kubernetes',
    },
    description: {
      en: 'Automated CI/CD Pipeline with Kubernetes and Jenkins. This pipeline runs unit tests with Mocha/Supertest, builds and pushes Docker images to Docker Hub, and deploys the application to Kubernetes cluster.',
      fr: "Pipeline CI/CD automatisé avec Kubernetes et Jenkins. Ce pipeline exécute des tests unitaires avec Mocha/Supertest, construit et pousse les images Docker vers Docker Hub, et déploie l'application sur un cluster Kubernetes.",
    },
    detailedDescription: {
      en: 'This project demonstrates a complete CI/CD pipeline implementation using Jenkins, Docker, and Kubernetes. The pipeline automates the entire software delivery process from code commit to production deployment, ensuring consistent and reliable releases.',
      fr: 'Ce projet démontre une implémentation complète de pipeline CI/CD utilisant Jenkins, Docker et Kubernetes. Le pipeline automatise tout le processus de livraison logicielle du commit de code au déploiement en production, garantissant des versions cohérentes et fiables.',
    },
    features: {
      en: [
        'Automated unit testing with Mocha and Supertest',
        'Docker image building and pushing to Docker Hub',
        'Kubernetes cluster deployment',
        'GitHub integration for source control',
        'Jenkins pipeline configuration',
      ],
      fr: [
        'Tests unitaires automatisés avec Mocha et Supertest',
        "Construction et push d'images Docker vers Docker Hub",
        'Déploiement sur cluster Kubernetes',
        'Intégration GitHub pour le contrôle de source',
        'Configuration de pipeline Jenkins',
      ],
    },
    image: '/Projects/1-k8s-CI_CD-pipeline/Images/default.png',
    images: ['/Projects/1-k8s-CI_CD-pipeline/Images/default.png'],
    date: '2025',
    role: {
      en: 'DevOps Engineer',
      fr: 'Ingénieur DevOps',
    },
    type: {
      en: 'DevOps Project',
      fr: 'Projet DevOps',
    },
    technologies: [
      'Git & GitHub',
      'Docker & DockerHub',
      'Jenkins',
      'Kubernetes',
      'Node.js',
      'Mocha & Chai',
    ],
    githubUrl: 'https://github.com/MohamedElaassal/k8s-CI_CD-app',
    demoUrl: '#',
    mediumUrl:
      'https://medium.com/@mohamedelaassal42/automated-ci-cd-pipeline-with-kubernetes-and-jenkins-2d6c046294ac',
  },
  {
    id: 4,
    category: 'cloudDevOps',
    title: {
      en: 'GitOps with ArgoCD',
      fr: 'GitOps avec ArgoCD',
    },
    description: {
      en: 'GitOps practices using ArgoCD for automated deployments. This project showcases modern deployment strategies and infrastructure as code principles.',
      fr: "Pratiques GitOps utilisant ArgoCD pour des déploiements automatisés. Ce projet présente des stratégies de déploiement modernes et des principes d'infrastructure as code.",
    },
    detailedDescription: {
      en: 'This project implements GitOps methodology using ArgoCD to automate Kubernetes deployments. It demonstrates how to manage infrastructure and applications declaratively using Git as the single source of truth.',
      fr: "Ce projet implémente la méthodologie GitOps en utilisant ArgoCD pour automatiser les déploiements Kubernetes. Il démontre comment gérer l'infrastructure et les applications de manière déclarative en utilisant Git comme source unique de vérité.",
    },
    features: {
      en: [
        'GitOps workflow implementation',
        'ArgoCD for continuous deployment',
        'Kubernetes manifest management',
        'Git-based configuration management',
        'Automated synchronization',
      ],
      fr: [
        'Implémentation de workflow GitOps',
        'ArgoCD pour le déploiement continu',
        'Gestion de manifestes Kubernetes',
        'Gestion de configuration basée sur Git',
        'Synchronisation automatisée',
      ],
    },
    image: '/Projects/1.1 GitOps with ArgoCD  Automating Kubernetes Deployments/images/default.png',
    images: [
      '/Projects/1.1 GitOps with ArgoCD  Automating Kubernetes Deployments/images/default.png',
      '/Projects/1.1 GitOps with ArgoCD  Automating Kubernetes Deployments/images/jenArgo.png',
    ],
    date: '2025',
    role: {
      en: 'DevOps Engineer',
      fr: 'Ingénieur DevOps',
    },
    type: {
      en: 'DevOps Project',
      fr: 'Projet DevOps',
    },
    technologies: ['Git & GitHub', 'Kubernetes', 'ArgoCD'],
    githubUrl: 'https://github.com/MohamedElaassal/GitOps_ArgoCD',
    demoUrl: '#',
    mediumUrl:
      'https://medium.com/@mohamedelaassal42/gitops-with-argocd-automating-kubernetes-deployments-f9baad186e27',
  },
  {
    id: 5,
    category: 'web',
    title: {
      en: 'AI Video Generator',
      fr: 'Générateur de Vidéos IA',
    },
    description: {
      en: 'AI-driven YouTube video generator that creates viral content automatically - from script to upload in minutes. Modern SaaS platform built with Laravel, Vue.js, n8n and Docker.',
      fr: "Générateur de vidéos YouTube alimenté par l'IA qui crée du contenu viral automatiquement - du script au téléchargement en quelques minutes. Plateforme SaaS moderne construite avec Laravel, Vue.js, n8n et Docker.",
    },
    detailedDescription: {
      en: 'This innovative SaaS platform leverages artificial intelligence to automatically generate YouTube videos. It combines script generation, video creation, and automated upload processes to create viral content with minimal human intervention.',
      fr: "Cette plateforme SaaS innovante exploite l'intelligence artificielle pour générer automatiquement des vidéos YouTube. Elle combine la génération de scripts, la création de vidéos et les processus de téléchargement automatisés pour créer du contenu viral avec une intervention humaine minimale.",
    },
    features: {
      en: [
        'AI-powered script generation',
        'Automated video creation',
        'YouTube integration',
        'SaaS platform architecture',
        'Intelligent automation workflows',
        'Docker containerization',
      ],
      fr: [
        "Génération de scripts alimentée par l'IA",
        'Création de vidéos automatisée',
        'Intégration YouTube',
        'Architecture de plateforme SaaS',
        "Workflows d'automatisation intelligents",
        'Conteneurisation Docker',
      ],
    },
    image: '/Projects/2-AiVideoGenerator/default.jpeg',
    images: [
      '/Projects/2-AiVideoGenerator/default.jpeg',
      '/Projects/2-AiVideoGenerator/features.jpeg',
    ],
    date: '2025',
    role: {
      en: 'Full Stack Developer',
      fr: 'Développeur Full Stack',
    },
    type: {
      en: 'SaaS Platform',
      fr: 'Plateforme SaaS',
    },
    technologies: ['Vue.js', 'Laravel', 'Tailwind CSS', 'MySQL', 'Redis', 'Docker Compose', 'n8n'],
    githubUrl: 'https://github.com/MohamedElaassal/youtubeVideoGenerator',
    demoUrl: '#',
  },
  {
    id: 6,
    category: 'web',
    title: {
      en: 'Tapissier Management System',
      fr: 'Système de Gestion Tapissier',
    },
    description: {
      en: 'Complete web application for business management developed with Laravel 12. It allows efficient management of clients, suppliers, quotes, projects, invoices, purchase and delivery orders, as well as payments and product inventory.',
      fr: "Application web complète de gestion d'entreprise développée avec Laravel 12. Elle permet de gérer efficacement les clients, fournisseurs, devis, projets, factures, bons de commande et de livraison, ainsi que les paiements et le stock de produits.",
    },
    detailedDescription: {
      en: 'A comprehensive business management solution designed specifically for upholstery businesses. The system streamlines all aspects of business operations from customer management to inventory tracking and financial reporting.',
      fr: "Une solution complète de gestion d'entreprise conçue spécifiquement pour les entreprises de tapisserie. Le système rationalise tous les aspects des opérations commerciales de la gestion client au suivi des stocks et aux rapports financiers.",
    },
    features: {
      en: [
        'Client and supplier management',
        'Quote and project tracking',
        'Invoice and payment management',
        'Inventory management',
        'Purchase and delivery orders',
        'Financial reporting',
      ],
      fr: [
        'Gestion des clients et fournisseurs',
        'Suivi des devis et projets',
        'Gestion des factures et paiements',
        'Gestion des stocks',
        'Bons de commande et de livraison',
        'Rapports financiers',
      ],
    },
    image: '/Projects/2.2-tapissier_management/images/default.png',
    images: [
      '/Projects/2.2-tapissier_management/images/default.png',
    ],
    date: '2025',
    role: {
      en: 'Full Stack Developer',
      fr: 'Développeur Full Stack',
    },
    type: {
      en: 'Business Management',
      fr: "Gestion d'Entreprise",
    },
    technologies: [
      'MySQL',
      'PHP',
      'Laravel',
      'Blade',
      'JavaScript',
      'CSS',
      'Hostinger',
      'Webhooks',
    ],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 7,
    category: 'web',
    title: {
      en: 'LZz-Learning Platform',
      fr: 'Plateforme LZz-Learning',
    },
    description: {
      en: 'Laravel 12, Livewire and Filament 3-based academic platform for a university professor. It centralizes the management of courses, publications, and student interactions through a secure admin panel.',
      fr: "Plateforme académique basée sur Laravel 12, Livewire et Filament 3 pour un professeur d'université. Elle centralise la gestion des cours, publications et interactions étudiantes via un panneau d'administration sécurisé.",
    },
    detailedDescription: {
      en: 'An advanced academic management platform designed for university professors. It provides comprehensive tools for course management, publication tracking, and student engagement with a modern, responsive interface.',
      fr: "Une plateforme de gestion académique avancée conçue pour les professeurs d'université. Elle fournit des outils complets pour la gestion des cours, le suivi des publications et l'engagement étudiant avec une interface moderne et responsive.",
    },
    features: {
      en: [
        'Course management system',
        'Publication tracking',
        'Student interaction tools',
        'Secure admin panel',
        'Responsive design',
        'Dark mode support',
        'Document sharing',
        'Discussion forums',
      ],
      fr: [
        'Système de gestion des cours',
        'Suivi des publications',
        "Outils d'interaction étudiante",
        "Panneau d'administration sécurisé",
        'Design responsive',
        'Support du mode sombre',
        'Partage de documents',
        'Forums de discussion',
      ],
    },
    image: '/Projects/3-LZz-learning/default.jpeg',
    images: [
      '/Projects/3-LZz-learning/default.jpeg',
      '/Projects/3-LZz-learning/creer_crs.jpeg',
      '/Projects/3-LZz-learning/creer_pub.jpeg',
      '/Projects/3-LZz-learning/font-office_courses.jpeg',
      '/Projects/3-LZz-learning/font-office_home.jpeg',
      '/Projects/3-LZz-learning/publications page.jpeg',
    ],
    date: '2025',
    role: {
      en: 'Full Stack Developer',
      fr: 'Développeur Full Stack',
    },
    type: {
      en: 'Academic Platform',
      fr: 'Plateforme Académique',
    },
    technologies: [
      'Laravel',
      'Livewire',
      'Filament',
      'MySQL',
      'Tailwind CSS',
      'Alpine.js',
      'Brevo',
      'DigitalOcean',
    ],
    githubUrl: 'https://github.com/MohamedElaassal/Teacher-Portfolio',
    demoUrl: '#',
  },
  {
    id: 8,
    category: 'web',
    title: {
      en: 'Quizzy - JavaFX Quiz Game',
      fr: 'Quizzy - Jeu de Quiz JavaFX',
    },
    description: {
      en: 'Quizzy, a JavaFX-based realtime quiz application that allows users to play quizzes in single-player or multiplayer mode.',
      fr: 'Quizzy, une application de quiz en temps réel basée sur JavaFX qui permet aux utilisateurs de jouer à des quiz en mode solo ou multijoueur.',
    },
    detailedDescription: {
      en: 'An interactive quiz application built with JavaFX that supports both single-player and multiplayer modes. The application features real-time gameplay, score tracking, and an intuitive user interface.',
      fr: "Une application de quiz interactive construite avec JavaFX qui prend en charge les modes solo et multijoueur. L'application propose un gameplay en temps réel, un suivi des scores et une interface utilisateur intuitive.",
    },
    features: {
      en: [
        'Single-player mode',
        'Multiplayer mode',
        'Real-time gameplay',
        'Score tracking',
        'Interactive UI',
        'Question management',
      ],
      fr: [
        'Mode solo',
        'Mode multijoueur',
        'Gameplay en temps réel',
        'Suivi des scores',
        'Interface interactive',
        'Gestion des questions',
      ],
    },
    image: '/Projects/4-javaFxGame/images/default.png',
    images: [
      '/Projects/4-javaFxGame/images/default.png',
      '/Projects/4-javaFxGame/images/creeQuiz.jpg',
      '/Projects/4-javaFxGame/images/full_waitingRoom.jpg',
      '/Projects/4-javaFxGame/images/waiting_room.jpg',
    ],
    date: '2024',
    role: {
      en: 'Java Developer',
      fr: 'Développeur Java',
    },
    type: {
      en: 'Desktop Application',
      fr: 'Application Desktop',
    },
    technologies: ['Java', 'JavaFX', 'Docker', 'MySQL'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 9,
    category: 'web',
    title: {
      en: 'ElectroWave Store Management',
      fr: 'Gestion de Magasin ElectroWave',
    },
    description: {
      en: 'ElectroWave is a Laravel 10 and Filament 3-based store management system for IT consultancy businesses. It streamlines managing IT products, brands, categories, clients, and sales.',
      fr: 'ElectroWave est un système de gestion de magasin basé sur Laravel 10 et Filament 3 pour les entreprises de conseil informatique. Il rationalise la gestion des produits informatiques, marques, catégories, clients et ventes.',
    },
    detailedDescription: {
      en: 'A comprehensive store management solution designed for IT consultancy businesses. It provides powerful tools for product management, client relations, and sales tracking with detailed statistical insights.',
      fr: 'Une solution complète de gestion de magasin conçue pour les entreprises de conseil informatique. Elle fournit des outils puissants pour la gestion des produits, les relations client et le suivi des ventes avec des insights statistiques détaillés.',
    },
    features: {
      en: [
        'IT product management',
        'Brand and category management',
        'Client relationship management',
        'Sales tracking',
        'Statistical insights',
        'Inventory management',
      ],
      fr: [
        'Gestion des produits informatiques',
        'Gestion des marques et catégories',
        'Gestion des relations client',
        'Suivi des ventes',
        'Insights statistiques',
        'Gestion des stocks',
      ],
    },
    image: '/Projects/5-Electro-wave/default.jpeg',
    images: [
      '/Projects/5-Electro-wave/default.jpeg',
      '/Projects/5-Electro-wave/add_product.jpeg',
      '/Projects/5-Electro-wave/login_page.jpeg',
    ],
    date: '2024',
    role: {
      en: 'Full Stack Developer',
      fr: 'Développeur Full Stack',
    },
    type: {
      en: 'Store Management',
      fr: 'Gestion de Magasin',
    },
    technologies: ['Filament', 'Laravel', 'MySQL'],
    githubUrl: 'https://github.com/MohamedElaassal/electroWave',
    demoUrl: '#',
  },
  {
    id: 10,
    category: 'web',
    title: {
      en: 'E-Solving Equipment Management',
      fr: "Gestion d'Équipement E-Solving",
    },
    description: {
      en: 'A solution dedicated to equipment management and breakdown monitoring within the Wilaya of Marrakech-Safi. This application aims to respond effectively to internal processes.',
      fr: 'Une solution dédiée à la gestion des matériels et à la surveillance des pannes au sein de la Wilaya de Marrakech-Safi. Cette application a pour but de répondre efficacement au processus interne.',
    },
    detailedDescription: {
      en: 'A specialized equipment management system designed for the Wilaya of Marrakech-Safi. It provides comprehensive tools for tracking equipment status, managing breakdowns, and streamlining internal processes.',
      fr: "Un système de gestion d'équipement spécialisé conçu pour la Wilaya de Marrakech-Safi. Il fournit des outils complets pour suivre le statut des équipements, gérer les pannes et rationaliser les processus internes.",
    },
    features: {
      en: [
        'Equipment tracking',
        'Breakdown monitoring',
        'Internal process management',
        'Status reporting',
        'Maintenance scheduling',
        'User management',
      ],
      fr: [
        'Suivi des équipements',
        'Surveillance des pannes',
        'Gestion des processus internes',
        'Rapports de statut',
        'Planification de maintenance',
        'Gestion des utilisateurs',
      ],
    },
    image: '/Projects/6-E-solving/default.jpeg',
    images: [
      '/Projects/6-E-solving/default.jpeg',
    ],
    date: '2023',
    role: {
      en: 'Full Stack Developer',
      fr: 'Développeur Full Stack',
    },
    type: {
      en: 'Equipment Management',
      fr: "Gestion d'Équipement",
    },
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Ajax', 'jQuery'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    id: 11,
    category: 'cloudDevOps',
    title: {
      en: 'Automate DHCP Configuration (C Script)',
      fr: 'Automatiser la configuration DHCP (Script C)',
    },
    description: {
      en: 'C program that installs and configures a DHCP server on Fedora/CentOS-like systems with multiple subnets and pools.',
      fr: 'Programme C qui installe et configure un serveur DHCP sur des systèmes type Fedora/CentOS avec plusieurs sous-réseaux et pools.',
    },
    detailedDescription: {
      en: 'Automate-DHCP-Configuration is a C program that automates the full setup of a DHCP server on Linux. While Fedora is used as an example, the workflow is adaptable to similar distributions like CentOS and Red Hat. It validates networks, prepares interfaces, generates configuration, and manages the service lifecycle.',
      fr: "Automate-DHCP-Configuration est un programme en C qui automatise la configuration complète d\'un serveur DHCP sous Linux. Fedora est utilisé comme exemple, mais le flux est adaptable à des distributions similaires comme CentOS et Red Hat. Il valide les réseaux, prépare les interfaces, génère la configuration et gère le service.",
    },
    features: {
      en: [
        'Detects and installs dhcp-server if missing',
        'Configures multiple subnets and address pools',
        'Validates network and broadcast calculations',
        'Handles router/interface assignments per department',
        'Applies configuration and restarts the DHCP service',
      ],
      fr: [
        "Détecte et installe dhcp-server s\'il est absent",
        'Configure plusieurs sous-réseaux et pools d’adresses',
        'Valide les calculs réseau et broadcast',
        'Gère l’assignation routeur/interfaces par département',
        'Applique la configuration et redémarre le service DHCP',
      ],
    },
    image: '/Projects/3.1-C_script/images/default.png',
    images: [
      '/Projects/3.1-C_script/images/default.png',
      '/Projects/3.1-C_script/images/1-code-calculate_net_broad.png',
      '/Projects/3.1-C_script/images/2-code-step2.png',
      '/Projects/3.1-C_script/images/3-code-step3.png',

    ],
    date: '2025',
    role: {
      en: 'System Programmer',
      fr: 'Programmeur Système',
    },
    type: {
      en: 'Network Automation',
      fr: 'Automatisation Réseau',
    },
    technologies: ['C', 'Linux (Fedora)', 'DHCP', 'Shell', 'Networking'],
    githubUrl: 'https://github.com/MohamedElaassal/Automate-DHCP-configuration',
    demoUrl: '#',
  },
]
