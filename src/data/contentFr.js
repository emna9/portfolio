// French copy for the portfolio cards. Technical names stay as they are,
// while roles, summaries, highlights and human skills switch language.

export const CONTENT_FR = {
    projects: {
        'smart-matching-platform': {
            description: "Une plateforme de matching construite autour d’un moteur de classement Top 3 propulsé par Gemini et CatBoost, avec plus de 6 attributs structurés, 3 rôles utilisateurs et plus de 10 fonctionnalités.",
            highlights: [
                "Analyse des besoins utilisateurs et métier durant la phase de découverte, traduits en exigences fonctionnelles et fonctionnalités produit.",
                "Définition et priorisation des exigences et cas d’usage avec une équipe de 5 en Agile et Scrum, de l’analyse des besoins à l’implémentation.",
                "Conception d’un moteur de classement Top 3 basé sur Gemini et CatBoost, extrayant plus de 6 attributs structurés pour automatiser le matching.",
                "Développement d’une plateforme avec plus de 10 fonctionnalités et 3 rôles, alignée sur les besoins utilisateurs et métier."
            ],
            skills: ['Agile', 'Scrum', 'Ingénierie produit', 'Analyse des besoins', 'Matching IA']
        },
        'software-requirements-quality-grader': {
            description: "Un pipeline LLM-as-a-Judge qui évalue des exigences logicielles selon cinq critères de qualité, avec des contrôles de biais et de fiabilité.",
            highlights: [
                "Construction d’un pipeline d’évaluation d’exigences logicielles avec un LLM-as-a-Judge pour noter cinq critères de qualité de 0 à 5.",
                "Contribution à un cadre d’évaluation structuré et à un jeu de 150 exigences logicielles, en comparant les scores de deux modèles.",
                "Mise en place de tests de biais de position et de verbosité, ainsi que de métriques d’accord, d’erreur et de coût pour analyser la fiabilité."
            ],
            skills: ['LLM-as-a-Judge', 'Cadre d’évaluation', 'Tests de biais', 'Métriques de coût et d’accord']
        },
        researchlens: {
            description: "Un assistant de recherche RAG combinant BM25 et des embeddings BGE avec Reciprocal Rank Fusion, vérification des citations et réponses ancrées dans les sources.",
            highlights: [
                "Conception d’un assistant de recherche documentaire combinant BM25 et des embeddings BGE pour retrouver des informations dans des publications scientifiques.",
                "Combinaison de recherche lexicale et sémantique via Reciprocal Rank Fusion (RRF) pour sélectionner les passages pertinents.",
                "Mise en place d’une génération de réponses ancrée dans les sources, avec vérification des citations et abstention lorsque les preuves sont insuffisantes."
            ],
            skills: ['Recherche hybride', 'Reciprocal Rank Fusion', 'Vérification des citations', 'Abstention']
        },
        'ai-ecommerce-platform': {
            description: "Une plateforme e-commerce full stack avec gestion multi-rôles, API REST et authentification JWT, ainsi qu’un agent LangGraph pour les recommandations produit.",
            highlights: [
                "Développement d’une plateforme e-commerce full stack avec gestion multi-rôles, API REST et authentification JWT en React.js, Node.js et MongoDB.",
                "Conception d’un assistant propulsé par un LLM pour les recommandations produit, avec des agents LangGraph et des workflows multi-étapes.",
                "Construction de pipelines de données pour le parsing de documents et l’extraction de données non structurées depuis les descriptions produit et les avis clients."
            ],
            skills: ['Full stack', 'API REST', 'Authentification JWT', 'Agents LLM', 'Pipelines de données']
        },
        'mental-health-risk-prediction': {
            description: "Un pipeline complet de machine learning : préparation des données, analyse exploratoire, feature engineering et évaluation de 4 modèles avec un tableau de bord interactif.",
            highlights: [
                "Préparation des données, analyse exploratoire, feature engineering et évaluation de 4 modèles avec Accuracy, Precision, Recall et F1-score.",
                "Comparaison des performances des modèles et ajustement du seuil de décision.",
                "Création d’un tableau de bord interactif pour faciliter l’interprétation des résultats."
            ],
            skills: ['Machine learning', 'Feature engineering', 'Évaluation de modèles', 'Visualisation de données']
        }
    },
    experience: {
        'dar-blockchain': {
            role: 'Stagiaire en optimisation backend et IA',
            description: "Stagiaire en optimisation backend et IA · Jul – Aug 2026. Collecte de plus de 800 hackathons, validation de workflows et API IA, évaluation de 8 couches IA et benchmark de LLM selon la qualité, la latence et le coût.",
            highlights: [
                "Collecte, structuration et préparation de données sur plus de 800 hackathons pour alimenter les workflows d’analyse IA et l’évaluation sur données réelles.",
                "Évaluation de 8 couches d’analyse IA sur 5 soumissions réelles avec des données de test et des critères orientés qualité.",
                "Benchmark des modèles LLM selon la qualité, la latence, le coût et la fiabilité ; optimisation des prompts, du choix de modèle et de l’usage des tokens."
            ],
            skills: ['Extraction de données', 'Structuration de données', 'Benchmark LLM', 'Optimisation de prompts', 'Évaluation IA', 'Optimisation des tokens']
        },
        smu: {
            role: 'Assistante communication et business',
            description: "Assistante communication et business · Jun – Jul 2026. Création d’un tableau de bord Power BI comparant 4 universités avec 2 jeux de données et 4 KPI Instagram, transformé en recommandations de recrutement.",
            highlights: [
                "Conception d’un tableau de bord Power BI comparant 4 universités privées avec 2 jeux de données et 4 KPI Instagram pour appuyer l’analyse et la décision.",
                "Analyse des données, identification des pratiques pertinentes et formulation de recommandations pour les stratégies de communication et de recrutement.",
                "Accompagnement des étudiants et des parents lors des événements d’orientation."
            ],
            skills: ['Power BI', 'Conception de tableaux de bord', 'Analyse de KPI', 'Recommandations business', 'Data storytelling']
        },
        comar: {
            role: 'Stagiaire en développement IA',
            description: "Stagiaire en développement IA · Jul – Aug 2025. Prototypage d’un assistant assurance avec Mistral, LLM et RAG sur 7 catégories, avec un pipeline Python de 249 chunks et une recherche FAISS + BM25.",
            highlights: [
                "Conception et prototypage d’un assistant IA d’assurance avec l’API Mistral, LLM, NLP et RAG, couvrant 7 catégories de produits et services.",
                "Développement d’un workflow Python de collecte, nettoyage, structuration et prétraitement des données, produisant 249 chunks pour le système RAG.",
                "Implémentation d’une recherche hybride combinant FAISS, BM25 et filtrage par métadonnées, avec évaluation de la pertinence du contexte fourni au LLM."
            ],
            skills: ['RAG', 'API Mistral', 'NLP', 'FAISS', 'BM25', 'Recherche hybride', 'Pipelines de données']
        },
        forvia: {
            role: 'Stagiaire en sécurité API et intégration SAP',
            description: "Stagiaire en sécurité API et intégration SAP · Jul – Aug 2025. Configuration d’une passerelle Layer7 avec OAuth2, SSL/TLS, limitation de débit et routage, puis validation des API et intégrations avec Postman.",
            highlights: [
                "Configuration d’une passerelle API Layer7 pour sécuriser les échanges via plus de 5 politiques : authentification, OAuth2, SSL/TLS, limitation de débit et routage.",
                "Test et validation des API et workflows d’intégration avec Postman, analyse des résultats, vérification de la fiabilité et identification des anomalies."
            ],
            skills: ['Passerelle Layer7', 'OAuth2', 'SSL/TLS', 'Limitation de débit', 'Postman', 'Sécurité API', 'Intégration SAP']
        },
        dracode: {
            role: 'Stagiaire en développement full stack',
            description: "Stagiaire en développement full stack · Jul – Aug 2024. Conception de l’architecture, des cas d’usage et des modèles de données, puis développement d’une application Vue/Nuxt/Node/TypeScript/PostgreSQL avec API REST et plus de 10 interfaces d’administration.",
            highlights: [
                "Analyse des besoins et conception de l’architecture logicielle, des cas d’usage, des modèles de données et des diagrammes de séquence avant l’implémentation.",
                "Développement d’une application web avec Vue.js, Nuxt.js, Node.js, TypeScript et PostgreSQL, incluant API REST, authentification et plus de 10 interfaces d’administration."
            ],
            skills: ['Vue.js', 'Nuxt.js', 'TypeScript', 'PostgreSQL', 'API REST', 'Authentification', 'Architecture logicielle']
        }
    },
    extracurricular: {
        'enactus-smu': {
            role: 'Responsable du département formation',
            description: "Direction du département formation d’Enactus : organisation d’ateliers, coaching d’équipes en brainstorming et mentorat des membres pour stimuler la créativité.",
            highlights: [
                "Gestion du département formation et organisation d’ateliers.",
                "Coaching des équipes lors des sessions de brainstorming.",
                "Mentorat des membres pour favoriser la créativité."
            ],
            stack: ['Formation', 'Ateliers', 'Coaching d’équipe', 'Mentorat'],
            skills: ['Leadership', 'Prise de parole', 'Créativité', 'Développement d’équipe']
        },
        'rotaract-carthago': {
            role: 'Responsable des services communautaires',
            description: "Planification et mise en œuvre d’initiatives à impact adaptées aux besoins communautaires, en guidant des actions de service dans la santé, l’éducation et d’autres domaines clés.",
            highlights: [
                "Planification et mise en œuvre d’initiatives à impact adaptées aux besoins communautaires.",
                "Encadrement d’actions de service communautaire dans des domaines clés comme la santé et l’éducation."
            ],
            stack: ['Service communautaire', 'Organisation d’événements', 'Impact social'],
            skills: ['Leadership', 'Planification de projet', 'Engagement communautaire', 'Empathie']
        },
        'securinets-smu': {
            role: 'Responsable des ressources humaines',
            description: "Direction du recrutement, de l’onboarding et de la coordination d’équipe à Securinets SMU, avec un focus sur le suivi des performances, la communication interne et la résolution des conflits.",
            highlights: [
                "Gestion du recrutement et de l’onboarding.",
                "Coordination d’équipe et suivi des performances.",
                "Communication interne et résolution des conflits."
            ],
            stack: ['Recrutement', 'Onboarding', 'Suivi des performances', 'Communication'],
            skills: ['Ressources humaines', 'Coordination d’équipe', 'Résolution de conflits', 'Gestion des personnes']
        }
    },
    rewards: {
        'first-place': {
            role: 'Concours de projets étudiants seniors',
            description: "1re place au concours de projets étudiants seniors de MedTech pour la Smart Matching Platform, un moteur de classement Top 3 propulsé par l’IA et construit avec Gemini et CatBoost.",
            highlights: [
                "1re place remportée pour la Smart Matching Platform.",
                "Moteur de classement Top 3 construit avec Gemini et CatBoost.",
                "Projet livré avec une équipe de 5 en Agile et Scrum."
            ],
            skills: ['Matching IA', 'Ingénierie produit', 'Agile', 'Scrum']
        },
        'third-place': {
            role: 'Hackathon de cybersécurité Cr4ck0ut',
            description: "3e place au hackathon de cybersécurité Cr4ck0ut organisé par Securinets SMU et No Breach. Le défi était divisé en niveaux et utilisait des outils de cybersécurité, dont le chiffrement et le déchiffrement avec Kali Linux, pour retrouver le code secret.",
            highlights: [
                "3e place au hackathon de cybersécurité Cr4ck0ut.",
                "Défi divisé en niveaux avec un code secret caché.",
                "Utilisation d’outils de chiffrement, de déchiffrement et de Kali Linux pour le résoudre."
            ],
            skills: ['Résolution de problèmes', 'Travail d’équipe', 'Outils de sécurité']
        },
        'fourth-place': {
            role: 'Hackathon She Helps',
            description: "4e place au hackathon She Helps pour une solution santé et logicielle qui aide les personnes asthmatiques, en collaboration avec Lab Teriak.",
            highlights: [
                "4e place au hackathon She Helps.",
                "Solution santé et logicielle pour les personnes asthmatiques.",
                "Construite en collaboration avec Lab Teriak."
            ],
            skills: ['Innovation', 'Travail d’équipe', 'Conception centrée sur l’humain']
        }
    }
};

export const localizeContent = (item, section, lang) => {
    if (!item || lang !== 'fr') return item;
    const dictionary = CONTENT_FR[section];
    if (!dictionary) return item;
    const translation = dictionary[item.id] || dictionary[item.title];
    return translation ? { ...item, ...translation } : item;
};
