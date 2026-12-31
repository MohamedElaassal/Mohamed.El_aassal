import { ref } from 'vue'
import { defineStore } from 'pinia'

export type Language = 'en' | 'fr'

export interface Translations {
  nav: {
    home: string
    overview: string
    about: string
    experience: string
    projects: string
    skills: string
    events: string
    writing: string
    contact: string
    title: string
    jumpRail: string
  }
  hero: {
    greeting: string
    name: string
    title: string
    titles: {
      cloudDevOps: string
      fullStack: string
      aiEnthusiast: string
    }
    subtitle: string
    cta: string
    downloadCV: string
    cvFrench: string
    cvEnglish: string
  }
  about: {
    title: string
    description: string
    experience: string
    years: string
    tabs: {
      whoIAm: string
      education: string
      interests: string
    }
    whoIAm: {
      title: string
      description: string
    }
    education: {
      title: string
      items: {
        current: {
          title: string
          school: string
          year: string
        }
        previous: {
          title: string
          school: string
          year: string
        }
        bachelor: {
          title: string
          school: string
          year: string
        }
      }
    }
    interests: {
      title: string
      list: string[]
    }
  }
  experience: {
    title: string
    snapshotTitle: string
    fullTitle: string
    openFullTimeline: string
    backToOverview: string
    roleIndex: string
    subtitle: string
    items: {
      orange: {
        title: string
        company: string
        type: string
        location: string
        duration: string
        period: string
        description: string[]
        skills: string[]
      }
      bigwall: {
        title: string
        company: string
        type: string
        location: string
        duration: string
        period: string
        description: string[]
        skills: string[]
      }
      tachy: {
        title: string
        company: string
        type: string
        location: string
        duration: string
        period: string
        description: string[]
        skills: string[]
      }
      solving: {
        title: string
        company: string
        type: string
        location: string
        duration: string
        period: string
        description: string[]
        skills: string[]
      }
    }
  }
  projects: {
    title: string
    subtitle: string
    filters?: {
      all: string
      web: string
      cloudDevOps: string
    }
    viewDetails: string
    viewProject: string
    viewCode: string
    readArticle: string
    details: string
    code: string
    private: string
    demo: string
    notAvailable: string
    modal: {
      close: string
      screenshots: string
      detailedDescription: string
      mainFeatures: string
      technologiesUsed: string
      projectInfo: string
      date: string
      role: string
      type: string
    }
  }
  skills: {
    title: string
    desc: string
    frontend: string
    backend: string
    tools: string
    categories: {
      cloudDevOps: string
      backend: string
      database: string
      frontend: string
    }
    descriptions: {
      cloudDevOps: string
      backend: string
      database: string
      frontend: string
    }
  }
  events: {
    title: string
    snapshotTitle: string
    fullTitle: string
    openFullEvents: string
    backToOverview: string
    eventIndex: string
    subtitle: string
    items: Array<{
      id: string
      date: string
      name: string
      category: string
      points: string[]
    }>
  }
  writing: {
    title: string
    subtitle: string
    items: Array<{
      id: string
      title: string
      date: string
      url: string
    }>
  }
  contact: {
    title: string
    subtitle: string
    name: string
    email: string
    message: string
    send: string
    subject: string
    placeholders: {
      name: string
      email: string
      subject: string
      message: string
    }
    buttons: {
      send: string
      sending: string
    }
    cards: {
      email: {
        title: string
        address: string
        availability: string
      }
      location: {
        title: string
        city: string
        availability: string
      }
    }
    socials: {
      connect: string
      github: string
      linkedin: string
      x: string
      medium: string
    }
  }

  footer: {
    quickLinks: string
    contact: string
    backToTop: string
    builtWith: string
    copyright: string
    brandDescription: string
  }
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      overview: 'Overview',
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      events: 'Hackathons',
      writing: 'Writing',
      contact: 'Contact',
      title: 'Software/DevOps engineer',
      jumpRail: 'Jump Rail',
    },
    hero: {
      greeting: "Yo, I'm",
      name: '  Mohamed El aassal',
      title: 'Software/DevOps engineer',
      titles: {
        cloudDevOps: 'Software/DevOps engineer',
        fullStack: 'Software/DevOps engineer',
        aiEnthusiast: 'Software/DevOps engineer',
      },
      subtitle: 'I create amazing digital experiences with modern technologies',
      cta: 'View My Work',
      downloadCV: 'Download CV',
      cvFrench: 'CV Français',
      cvEnglish: 'CV English',
    },
    about: {
      title: 'About Me',
      description:
        'Software/DevOps engineer with expertise in modern Cloud, DevOps and Web technologies. I love creating innovative solutions and beautiful user experiences.',
      experience: 'Experience',
      years: '1+ Years',
      tabs: {
        whoIAm: 'Who I Am',
        education: 'Education',
        interests: 'Interests',
      },
      whoIAm: {
        title: 'Who I Am',
        description:
          'I am a final-year student at the National School of Artificial Intelligence and Data Science in Taroudant, specializing in software engineering with a particular focus on Cloud & DevOps. I am also a Web Development enthusiast and a lifelong learner. My passion for this field drives my commitment to continually enhance my skills and contribute meaningfully to the ever-evolving landscape of software engineering.',
      },
      education: {
        title: 'Education',
        items: {
          current: {
            title: 'Software Engineering Student at the ENSIASD-Taroudant',
            school: 'National School of Artificial Intelligence and Data Science',
            year: '2024-now',
          },
          previous: {
            title: 'Computer Science at the Higher School of Technology-Safi',
            school: 'Higher School of Technology',
            year: '2022-2024',
          },
          bachelor: {
            title: 'Baccalaureate in physical sciences',
            school: 'Hassane Ben Tabit High School',
            year: '2021-2022',
          },
        },
      },
      interests: {
        title: 'Interests',
        list: [
          'Music',
          'Rap music',
          'Travel',
          'Football/GYM',
          'Psychology & Sociology',
          'Public speaking',
          'Marketing',
          'Reading',
          'Movies/Series',
        ],
      },
    },
    experience: {
      title: 'Professional Experience',
      snapshotTitle: 'Experience Snapshot',
      fullTitle: 'Experience',
      openFullTimeline: 'Open full timeline',
      backToOverview: 'Back to overview',
      roleIndex: 'Role Index',
      subtitle: 'My journey in software development and DevOps',
      items: {
        orange: {
          title: 'Software/DevOps engineer',
          company: 'Orange Maroc',
          type: 'Intern',
          location: 'Agadir, Morocco',
          duration: '3 months',
          period: 'Jul 2026 - Sep 2026',
          description: [
            'Developed an Event-Driven microservices architecture (Spring Boot/Spring Cloud, Apache Kafka) with a React.js/TypeScript frontend.',
            'Integrated AI/Computer Vision models and embeddings with PostgreSQL/pgvector for facial recognition.',
            'Containerization (Docker/Docker Compose) and building end-to-end CI/CD pipelines with GitHub Actions.',
            'Provisioned and managed AWS infrastructure as code (IaC) using Terraform, including VPC, IAM, ECS, ECR, Cloud Map, RDS, ElastiCache, CloudWatch, ALB, Route 53, S3, MSK, SageMaker, and Secrets Manager.',
          ],
          skills: [
            'Spring Boot',
            'Kafka',
            'React',
            'TypeScript',
            'PostgreSQL',
            'Docker',
            'GitHub Actions',
            'Terraform',
            'AWS',
          ],
        },
        bigwall: {
          title: 'Software/DevOps engineer',
          company: 'Bigwall Technology',
          type: 'Intern',
          location: 'Marrakech-Safi, Morocco',
          duration: '3 months',
          period: 'Jun 2025 - Aug 2025',
          description: [
            'Designed a SaaS platform for YouTube video automation with Laravel, Vue.js, Inertia.js, Docker Compose, and n8n (modular and containerized architecture).',
            'Automated deployment via GitHub Actions and a Hostinger webhook (< 5 min in production); developed a Laravel web management system.',
          ],
          skills: ['Laravel', 'Vue.js', 'Inertia.js', 'Docker', 'n8n', 'GitHub Actions'],
        },
        tachy: {
          title: 'Software/DevOps engineer',
          company: 'Tachy Noor SARL',
          type: 'Intern',
          location: 'Ouarzazate, Morocco',
          duration: '3 months',
          period: 'Apr 2024 - Jun 2024',
          description: [
            'Replaced a fully paper-based process with a monolithic web application (Spring Boot & Angular) for tachograph technical inspection.',
            'Set up CI/CD pipelines with GitLab CI and deployed on AWS (EC2, S3, RDS, ALB, Security Groups, CloudWatch).',
          ],
          skills: ['Spring Boot', 'Angular', 'GitLab CI', 'AWS', 'Docker'],
        },
        solving: {
          title: 'Full-stack Developer',
          company: 'Wilaya Marrakech-Safi',
          type: 'Intern · On-site',
          location: 'Marrakech-Safi, Morocco',
          duration: '1 month',
          period: 'Jun 2023 - Jul 2023',
          description: [
            'Developed E-Solving, a web application for equipment/materials management and breakdown monitoring within the Wilaya of Marrakech-Safi.',
            'Built internal workflows for tracking equipment status, reporting failures, and coordinating technician interventions.',
            'Stack: PHP, MySQL, JavaScript, jQuery, Ajax, HTML, and CSS : monolithic architecture serving office users and technicians.',
          ],
          skills: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'Ajax', 'HTML', 'CSS'],
        },
      },
    },
    projects: {
      title: 'My Projects',
      subtitle: 'A showcase of my recent work and creative projects',
      filters: {
        all: 'All',
        web: 'Software & AI',
        cloudDevOps: 'Cloud & DevOps',
      },
      viewDetails: 'View Details',
      viewProject: 'View Project',
      viewCode: 'View Code',
      readArticle: 'Read Article',
      details: 'Details',
      code: 'Code',
      private: 'Private',
      demo: 'Demo',
      notAvailable: 'N/A',
      modal: {
        close: 'Close',
        screenshots: 'Screenshots',
        detailedDescription: 'Detailed Description',
        mainFeatures: 'Main Features',
        technologiesUsed: 'Technologies Used',
        projectInfo: 'Project Information',
        date: 'Date',
        role: 'Role',
        type: 'Type',
      },
    },
    skills: {
      title: 'Skills & Technologies',
      desc: 'My technical expertise and tools I use to bring ideas to life',
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools & Others',
      categories: {
        cloudDevOps: 'Cloud & DevOps',
        backend: 'Backend Development',
        database: 'Database Technologies',
        frontend: 'Frontend Development',
      },
      descriptions: {
        cloudDevOps:
          'Building scalable cloud infrastructure with AWS, GCP ,containerization and orchestration technologies like Docker and Kubernetes.',
        backend:
          'Creating robust server-side applications and APIs using modern programming languages and frameworks.',
        database:
          'Designing efficient data models and optimizing database performance for scalable applications.',
        frontend:
          'Crafting beautiful, responsive user interfaces with modern JavaScript frameworks and CSS technologies.',
      },
    },
    events: {
      title: 'Hackathons & Talks',
      snapshotTitle: 'Hackathons & Talks',
      fullTitle: 'Hackathons & Talks',
      openFullEvents: 'Show more',
      backToOverview: 'Back to overview',
      eventIndex: 'Event Index',
      subtitle: 'Hackathons, talks, and community competitions I join or help organize',
      items: [
        {
          id: 'n8n-meetup',
          date: 'JUN 2026',
          name: 'n8n Marrakech Meetup',
          category: 'SPEAKER',
          points: [
            'First public tech talk: "n8n as Your Infrastructure\'s Co-Pilot" at Emerging Business Factory, Marrakech.'
          ],
        },
        {
          id: 'oracle-apex-hack',
          date: 'JUN 2025',
          name: 'Oracle APEX R&D Challenge Hackathon',
          category: 'HACKATHON · 2ND PLACE',
          points: [
            '2nd place at Oracle Morocco R&D Center, Agadir (CAN Agadir 2025 challenge).',
            'Built GMAK Agadir with team AYTMA : connecting local residents and CAN 2025 visitors (hotels, hosting, volunteering, experiences).',
          ],
        },
        {
          id: 'devops-lead',
          date: '2025 - PRESENT',
          name: 'DevOps Lead · Club IT Innovation',
          category: 'LEADERSHIP · ONGOING',
          points: [
            'Lead of the DevOps cell at Club IT Innovation (IT-INNOVATION ENSIASD).',
            'Ran many workshops for students on core DevOps concepts: Git, Docker, cloud computing, CI/CD pipelines, and related practices.',
            'Support community learning through hands-on sessions, mentoring, and club technical activities.',
          ],
        },
        {
          id: 'hackai',
          date: 'MAY 2026',
          name: 'HackAI 4.0',
          category: 'HACKATHON',
          points: [
            '4-day AI hackathon at 1337 Coding School campus, UM6P (University Mohammed VI Polytechnic).',
            'Placed 11th out of 29 teams with teammates Ridouan Lachgar, El Moussati Khalid, and Ahmed Amine Id-benadi.',
          ],
        },
        {
          id: 'gemini-hack',
          date: 'APR 2026',
          name: 'Gemini Hack Night',
          category: 'HACKATHON',
          points: [
            'Overnight hackathon at Code212 Center / UCA digital library, Marrakech (CGI Club ENSA, MLH, Devpost).',
            'Built with Gemini API to reinvent professional practices through AI; related repo: gemini-hackathon.',
          ],
        },
        {
          id: 'cursor-hack',
          date: 'SEP 2025',
          name: 'Cursor Hackathon Morocco (1st edition)',
          category: 'HACKATHON',
          points: [
            'Participated at Technopark Casablanca with 100+ builders (AI Crafters / Cursor Ambassador community).',
            'Intro to Cursor, networking, and a build session with Cursor credits.',
          ],
        },
        {
          id: 'ctf-enforce',
          date: 'DEC 2025',
          name: 'CTF ENFORCE 2025',
          category: 'CTF · ORGANIZER',
          points: [
            'Supported and helped organize the cybersecurity Capture The Flag at ENSIASD.',
            'Participated as a member of IT-INNOVATION ENSIASD.',
          ],
        },
      ],
    },
    writing: {
      title: 'Writing',
      subtitle: 'Medium articles',
      items: [
        {
          id: 'nginx-lb',
          title: 'NGINX Load Balancing',
          date: 'MAY 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'ansible-101',
          title: 'Ansible 101',
          date: 'APR 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'n8n-cicd',
          title: 'Scaling CI/CD Pipelines with n8n (Part II)',
          date: 'MAR 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'code2cloud',
          title: 'From Code to Cloud: A Hands-On DevOps Project',
          date: 'MAR 2026',
          url: 'https://medium.com/@mohamedelaassal42/from-code-to-cloud-a-hands-on-devops-project-2d6350c9a6bc',
        },
        {
          id: 'laravel-cron',
          title: 'Why Laravel Cron Jobs Fail on Hostinger',
          date: 'OCT 2025',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'hostinger-laravel-react',
          title: 'Host Laravel-React on Hostinger',
          date: 'OCT 2025',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'gitops-argocd',
          title: 'GitOps with ArgoCD: Automating Kubernetes Deployments',
          date: 'SEP 2025',
          url: 'https://medium.com/@mohamedelaassal42/gitops-with-argocd-automating-kubernetes-deployments-f9baad186e27',
        },
        {
          id: 'k8s-jenkins',
          title: 'Automated CI/CD Pipeline with Kubernetes and Jenkins',
          date: 'SEP 2025',
          url: 'https://medium.com/@mohamedelaassal42/automated-ci-cd-pipeline-with-kubernetes-and-jenkins-2d6c046294ac',
        },
      ],
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's work together on your next project",
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Open email draft',
      subject: 'Subject',
      placeholders: {
        name: 'Enter your full name',
        email: 'Enter your email address',
        subject: "What's this about?",
        message: 'Tell me about your project...',
      },
      buttons: {
        send: 'Open email draft',
        sending: 'Sending...',
      },
      cards: {
        email: {
          title: 'Email',
          address: 'mohamedelaassal42@gmail.com',
          availability: 'Available 24/7',
        },
        location: {
          title: 'Location',
          city: 'Marrakesh, Morocco',
          availability: 'Open to remote work',
        },
      },
      socials: {
        connect: 'Connect With Me',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        x: 'X.com',
        medium: 'Medium',
      },
    },
    footer: {
      quickLinks: 'Quick Links',
      contact: 'Contact',
      backToTop: 'Back to top',
      builtWith: 'By Mohamed El aassal',
      copyright: 'All rights reserved.',
      brandDescription:
        'Software/DevOps engineer eager to build outstanding digital experiences with modern technologies.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      overview: 'Aperçu',
      about: 'À Propos',
      experience: 'Expérience',
      projects: 'Projets',
      skills: 'Compétences',
      events: 'Hackathons',
      writing: 'Écrits',
      contact: 'Contact',
      title: 'Ingénieur logiciel / DevOps',
      jumpRail: 'Navigation',
    },
    hero: {
      greeting: 'Bonjour, je suis',
      name: '  Mohamed El aassal',
      title: 'Ingénieur logiciel / DevOps',
      titles: {
        cloudDevOps: 'Ingénieur logiciel / DevOps',
        fullStack: 'Ingénieur logiciel / DevOps',
        aiEnthusiast: 'Ingénieur logiciel / DevOps',
      },
      subtitle: 'Je crée des expériences numériques incroyables avec des technologies modernes',
      cta: 'Voir Mon Travail',
      downloadCV: 'Télécharger le CV',
      cvFrench: 'CV Français',
      cvEnglish: 'CV Anglais',
    },
    about: {
      title: 'À Propos de Moi',
      description:
        "Ingénieur logiciel / DevOps passionné, avec une expertise dans les technologies Cloud, DevOps et web modernes. J'aime créer des solutions innovantes et de belles expériences utilisateur.",
      experience: 'Expérience',
      years: '1+ Années',
      tabs: {
        whoIAm: 'Qui je suis',
        education: 'Éducation',
        interests: 'Intérêts',
      },
      whoIAm: {
        title: 'Qui je suis',
        description:
          "Je suis étudiant en dernière année à l'École Nationale Supérieure de l'Intelligence Artificielle et des Sciences des Données à Taroudant, spécialisé en génie logiciel avec un focus particulier sur le Cloud & DevOps. Je suis également passionné par le développement web & mobile et un apprenant permanent. Ma passion pour ce domaine motive mon engagement à améliorer continuellement mes compétences et à contribuer de manière significative au paysage en constante évolution du génie logiciel.",
      },
      education: {
        title: 'Éducation',
        items: {
          current: {
            title: 'Étudiant en Génie Logiciel',
            school:
              "École Nationale Supérieure de l'Intelligence Artificielle et des Sciences des Données (ENSIASD) - Taroudant",
            year: '2024 - Actuellement',
          },
          previous: {
            title: 'Étudiant en Génie Informatique',
            school: 'École Supérieure de Technologie - Safi',
            year: '2022 - 2024',
          },
          bachelor: {
            title: 'Baccalauréat en Sciences Physiques',
            school: 'Lycée Hassane Ben Tabit',
            year: '2021 - 2022',
          },
        },
      },
      interests: {
        title: 'Intérêts',
        list: [
          'Musique',
          'Rap',
          'Voyage',
          'Football/GYM',
          'Psychologie & Sociologie',
          'Prise de parole en public',
          'Marketing',
          'Lecture',
          'Films/Séries',
        ],
      },
    },
    experience: {
      title: 'Expérience Professionnelle',
      snapshotTitle: 'Aperçu de l\'expérience',
      fullTitle: 'Expérience',
      openFullTimeline: 'Voir la timeline complète',
      backToOverview: 'Retour à l\'aperçu',
      roleIndex: 'Index des rôles',
      subtitle: 'Mon parcours en développement logiciel et DevOps',
      items: {
        orange: {
          title: 'Ingénieur logiciel / DevOps',
          company: 'Orange Maroc',
          type: 'Stage',
          location: 'Agadir, Maroc',
          duration: '3 mois',
          period: 'Juil 2026 - Sep 2026',
          description: [
            "Développement d'une architecture microservices Event-Driven (Spring Boot/Spring Cloud, Apache Kafka) avec un frontend React.js/TypeScript.",
            "Intégration de modèles IA/Vision par ordinateur et d'embeddings avec PostgreSQL/pgvector pour la reconnaissance faciale.",
            'Conteneurisation (Docker/Docker Compose) et mise en place de pipelines CI/CD de bout en bout avec GitHub Actions.',
            "Provisionnement et gestion d'une infrastructure AWS as code (IaC) avec Terraform : VPC, IAM, ECS, ECR, Cloud Map, RDS, ElastiCache, CloudWatch, ALB, Route 53, S3, MSK, SageMaker et Secrets Manager.",
          ],
          skills: [
            'Spring Boot',
            'Kafka',
            'React',
            'TypeScript',
            'PostgreSQL',
            'Docker',
            'GitHub Actions',
            'Terraform',
            'AWS',
          ],
        },
        bigwall: {
          title: 'Ingénieur logiciel / DevOps',
          company: 'Bigwall Technology',
          type: 'Stage',
          location: 'Marrakech-Safi, Maroc',
          duration: '3 mois',
          period: 'Juin 2025 - Août 2025',
          description: [
            "Conception d'une plateforme SaaS d'automatisation vidéo YouTube avec Laravel, Vue.js, Inertia.js, Docker Compose et n8n (architecture modulaire et conteneurisée).",
            'Automatisation du déploiement via GitHub Actions et un webhook Hostinger (< 5 min en production) ; développement d\'un système de gestion web Laravel.',
          ],
          skills: ['Laravel', 'Vue.js', 'Inertia.js', 'Docker', 'n8n', 'GitHub Actions'],
        },
        tachy: {
          title: 'Ingénieur logiciel / DevOps',
          company: 'Tachy Noor SARL',
          type: 'Stage',
          location: 'Ouarzazate, Maroc',
          duration: '3 mois',
          period: 'Avr 2024 - Juin 2024',
          description: [
            "Remplacement d'un processus entièrement papier par une application web monolithique (Spring Boot & Angular) pour le contrôle technique des tachygraphes.",
            'Mise en place de pipelines CI/CD avec GitLab CI et déploiement sur AWS (EC2, S3, RDS, ALB, Security Groups, CloudWatch).',
          ],
          skills: ['Spring Boot', 'Angular', 'GitLab CI', 'AWS', 'Docker'],
        },
        solving: {
          title: 'Développeur Full Stack',
          company: 'Wilaya Marrakech-Safi',
          type: 'Stage · Sur site',
          location: 'Marrakech-Safi, Maroc',
          duration: '1 mois',
          period: 'Juin 2023 - Juil 2023',
          description: [
            "Développement d'E-Solving, une application web de gestion des matériels/équipements et de suivi des pannes au sein de la Wilaya de Marrakech-Safi.",
            'Mise en place de workflows internes pour le suivi du statut des équipements, la déclaration des pannes et la coordination des interventions techniciens.',
            'Stack : PHP, MySQL, JavaScript, jQuery, Ajax, HTML et CSS : architecture monolithique pour les utilisateurs administratifs et les techniciens.',
          ],
          skills: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'Ajax', 'HTML', 'CSS'],
        },
      },
    },
    projects: {
      title: 'Mes Projets',
      subtitle: 'Une vitrine de mes travaux récents et projets créatifs',
      filters: {
        all: 'Tous',
        web: 'Logiciel & IA',
        cloudDevOps: 'Cloud & DevOps',
      },
      viewDetails: 'Voir les Détails',
      viewProject: 'Voir le Projet',
      viewCode: 'Voir le Code',
      readArticle: "Lire l'Article",
      details: 'Détails',
      code: 'Code',
      private: 'Privé',
      demo: 'Démo',
      notAvailable: 'N/A',
      modal: {
        close: 'Fermer',
        screenshots: "Captures d'écran",
        detailedDescription: 'Description détaillée',
        mainFeatures: 'Fonctionnalités principales',
        technologiesUsed: 'Technologies utilisées',
        projectInfo: 'Informations du projet',
        date: 'Date',
        role: 'Rôle',
        type: 'Type',
      },
    },
    skills: {
      title: 'Compétences & Technologies',
      desc: "Mon expertise technique et les outils que j'utilise pour donner vie à mes idées",
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Outils & Autres',
      categories: {
        cloudDevOps: 'Cloud & DevOps',
        backend: 'Développement Backend',
        database: 'Technologies de Base de Données',
        frontend: 'Développement Frontend',
      },
      descriptions: {
        cloudDevOps:
          "Construction d'infrastructures cloud évolutives avec AWS, GCP et des technologies de conteneurisation et orchestration comme Docker et Kubernetes.",
        backend:
          "Création d'applications côté serveur robustes et d'APIs utilisant des langages de programmation et frameworks modernes.",
        database:
          'Conception de modèles de données efficaces et optimisation des performances de base de données pour des applications évolutives.',
        frontend:
          "Création d'interfaces utilisateur belles et responsives avec des frameworks JavaScript modernes et des technologies CSS.",
      },
    },
    events: {
      title: 'Hackathons & conférences',
      snapshotTitle: 'Hackathons & conférences',
      fullTitle: 'Hackathons & conférences',
      openFullEvents: 'Voir plus',
      backToOverview: 'Retour à l\'aperçu',
      eventIndex: 'Index des événements',
      subtitle: 'Hackathons, talks et compétitions communautaires auxquels je participe ou que j\'aide à organiser',
      items: [
        {
          id: 'n8n-meetup',
          date: 'JUIN 2026',
          name: 'Meetup n8n Marrakech',
          category: 'SPEAKER',
          points: [
            'Première prise de parole publique : « n8n as Your Infrastructure\'s Co-Pilot » à Emerging Business Factory, Marrakech.'
          ],
        },
        {
          id: 'oracle-apex-hack',
          date: 'JUIN 2025',
          name: 'Hackathon Oracle APEX R&D Challenge',
          category: 'HACKATHON · 2E PLACE',
          points: [
            '2e place au centre R&D Oracle Maroc, Agadir (défi CAN Agadir 2025).',
            'Projet GMAK Agadir avec l\'équipe AYTMA : connecter habitants locaux et visiteurs de la CAN 2025 (hôtels, hébergement, bénévolat, expériences).',
          ],
        },
        {
          id: 'devops-lead',
          date: '2025 - PRÉSENT',
          name: 'Responsable DevOps · Club IT Innovation',
          category: 'LEADERSHIP · EN COURS',
          points: [
            'Lead de la cellule DevOps au sein du Club IT Innovation (IT-INNOVATION ENSIASD).',
            'Animation de nombreux workshops pour expliquer aux étudiants les concepts DevOps : Git, Docker, cloud computing, pipelines CI/CD, et pratiques associées.',
            'Accompagnement de la communauté via des sessions pratiques, du mentoring et les activités techniques du club.',
          ],
        },
        {
          id: 'hackai',
          date: 'MAI 2026',
          name: 'HackAI 4.0',
          category: 'HACKATHON',
          points: [
            'Hackathon IA de 4 jours sur le campus 1337 Coding School, UM6P (Université Mohammed VI Polytechnique).',
            'Classé 11e sur 29 équipes avec Ridouan Lachgar, El Moussati Khalid et Ahmed Amine Id-benadi.',
          ],
        },
        {
          id: 'gemini-hack',
          date: 'AVR 2026',
          name: 'Gemini Hack Night',
          category: 'HACKATHON',
          points: [
            'Hackathon de nuit au Code212 Center / bibliothèque numérique UCA, Marrakech (CGI Club ENSA, MLH, Devpost).',
            'Projet autour de l\'API Gemini pour réinventer les pratiques professionnelles via l\'IA ; dépôt associé : gemini-hackathon.',
          ],
        },
        {
          id: 'cursor-hack',
          date: 'SEP 2025',
          name: 'Cursor Hackathon Morocco (1re édition)',
          category: 'HACKATHON',
          points: [
            'Participation au Technopark Casablanca avec plus de 100 participants (communauté AI Crafters / Cursor Ambassador).',
            'Introduction à Cursor, networking et session de build avec crédits Cursor.',
          ],
        },
        {
          id: 'ctf-enforce',
          date: 'DÉC 2025',
          name: 'CTF ENFORCE 2025',
          category: 'CTF · ORGANISATEUR',
          points: [
            'Soutien et organisation du Capture The Flag cybersécurité à l\'ENSIASD.',
            'Participation en tant que membre d\'IT-INNOVATION ENSIASD.',
          ],
        },
      ],
    },
    writing: {
      title: 'Écrits',
      subtitle: 'Articles Medium',
      items: [
        {
          id: 'nginx-lb',
          title: 'Équilibrage de charge NGINX',
          date: 'MAI 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'ansible-101',
          title: 'Ansible 101',
          date: 'AVR 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'n8n-cicd',
          title: 'Scaler les pipelines CI/CD avec n8n (Partie II)',
          date: 'MAR 2026',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'code2cloud',
          title: 'From Code to Cloud : un projet DevOps pratique',
          date: 'MAR 2026',
          url: 'https://medium.com/@mohamedelaassal42/from-code-to-cloud-a-hands-on-devops-project-2d6350c9a6bc',
        },
        {
          id: 'laravel-cron',
          title: 'Pourquoi les cron jobs Laravel échouent sur Hostinger',
          date: 'OCT 2025',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'hostinger-laravel-react',
          title: 'Héberger Laravel-React sur Hostinger',
          date: 'OCT 2025',
          url: 'https://medium.com/@mohamedelaassal42',
        },
        {
          id: 'gitops-argocd',
          title: 'GitOps avec ArgoCD : automatiser les déploiements Kubernetes',
          date: 'SEP 2025',
          url: 'https://medium.com/@mohamedelaassal42/gitops-with-argocd-automating-kubernetes-deployments-f9baad186e27',
        },
        {
          id: 'k8s-jenkins',
          title: 'Pipeline CI/CD automatisé avec Kubernetes et Jenkins',
          date: 'SEP 2025',
          url: 'https://medium.com/@mohamedelaassal42/automated-ci-cd-pipeline-with-kubernetes-and-jenkins-2d6c046294ac',
        },
      ],
    },
    contact: {
      title: 'Contactez-Moi',
      subtitle: 'Travaillons ensemble sur votre prochain projet',
      name: 'Votre Nom',
      email: 'Votre Email',
      message: 'Votre Message',
      send: 'Ouvrir un brouillon',
      subject: 'Sujet',
      placeholders: {
        name: 'Entrez votre nom complet',
        email: 'Entrez votre adresse e-mail',
        subject: "De quoi s'agit-il ?",
        message: 'Parlez-moi de votre projet...',
      },
      buttons: {
        send: 'Ouvrir un brouillon',
        sending: 'Envoi...',
      },
      cards: {
        email: {
          title: 'Email',
          address: 'mohamedelaassal42@gmail.com',
          availability: 'Disponible 24/7',
        },
        location: {
          title: 'Localisation',
          city: 'Marrakech, Maroc',
          availability: 'Ouvert au travail à distance',
        },
      },
      socials: {
        connect: 'Réseaux sociaux',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        x: 'X.com',
        medium: 'Medium',
      },
    },
    footer: {
      quickLinks: 'Liens rapides',
      contact: 'Contact',
      backToTop: 'Retour en haut',
      builtWith: 'By Mohamed El aassal',
      copyright: 'Tous droits réservés.',
      brandDescription:
        'Ingénieur logiciel / DevOps, engagé dans la création d’expériences numériques avec des technologies modernes.',
    },
  },
}

export const useLanguageStore = defineStore('language', () => {
  const currentLanguage = ref<Language>('en')

  const setLanguage = (lang: Language) => {
    currentLanguage.value = lang
    localStorage.setItem('language', lang)
  }

  const initLanguage = () => {
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && ['en', 'fr'].includes(savedLanguage)) {
      currentLanguage.value = savedLanguage
    }
  }

  const lookup = (key: string): unknown => {
    // Access currentLanguage.value to make this function reactive
    const lang = currentLanguage.value
    const keys = key.split('.')
    let value: unknown = translations[lang]

    for (const k of keys) {
      if (!value || typeof value !== 'object' || !Object.prototype.hasOwnProperty.call(value, k)) return key
      value = (value as Record<string, unknown>)[k]
    }

    return value
  }

  const t = (key: string): string => {
    const value = lookup(key)
    return typeof value === 'string' ? value : key
  }

  return {
    currentLanguage,
    setLanguage,
    initLanguage,
    lookup,
    t,
  }
})
