import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'sketch_language';

const STRINGS = {
    en: {
        nav: {
            home: 'Home',
            about: 'About',
            projects: 'Projects',
            experience: 'Experience',
            rewards: 'Rewards',
            extracurricular: 'Extracurricular',
            contact: 'Contact',
            cv: 'CV',
            viewCv: 'View CV',
            cvEnglish: 'English CV',
            cvFrench: 'French CV'
        },
        actions: {
            exitRoom: 'Exit room',
            nextRoom: 'Next room',
            nextRoomTitle: 'Go to the next room',
            returnCorridor: 'Return to the corridor'
        },
        hints: {
            about: 'Hold ↑ or ↓ to fly through the story',
            contact: '← → move between rooms',
            cards: '← → browse cards · Enter opens a card',
            rooms: '← → move between rooms'
        },
        help: {
            title: 'HELP & GUIDE',
            close: 'Close help',
            jump: 'Jump to a section',
            how: 'How to explore',
            forward: 'walk forward',
            backward: 'walk backward',
            enter: 'opens the door you are facing',
            esc: 'leaves a room or closes a panel',
            path: 'The path is one straight line down the middle of the house.',
            comfort: 'Comfort',
            eyeLevel: 'First-person eye level',
            sound: 'Sound effects',
            note: 'Music stays off. Footsteps, doors and the welcome chime can be muted here.',
            shortcuts: 'Shortcuts',
            replay: 'Replay introduction',
            cv: 'View / download CV',
            on: 'On',
            off: 'Off'
        },
        avatar: {
            emna: 'EMNA',
            landing: "I'm Emna, a Software Engineering student building and evaluating LLM-powered applications, RAG systems and ML pipelines. I work with Python, LLM benchmarking, hybrid retrieval and REST APIs. I'm seeking a 6-month final-year internship from January 2027. Want to see the house? Click the door or press Enter.",
            enterHouse: 'enter the house',
            explore: 'explore',
            helloKicker: 'A LITTLE HELLO',
            helloText: "Oh, hello! I'm Emna. I build and evaluate LLM-powered applications, RAG systems and ML pipelines with Python, hybrid retrieval and REST APIs. I'm looking for a 6-month final-year internship from January 2027. Let me show you around!",
            walkKicker: 'MOVING AROUND',
            walkText: 'Walk forward and back with the arrow keys, or W and S if you prefer. Movement is gentle, and the arrows on the floor follow the central path.',
            doorsKicker: 'THE DOORS',
            doorsText: 'Each door is a chapter. When you get close, it lights up and tells you what is inside. Start with Projects, the first door on your left, or wander freely. Every room is open.',
            showAround: 'Show me around',
            gotIt: 'Got it',
            letsExplore: "Let's explore",
            back: 'Back',
            skip: 'Skip',
            note: 'Recommended first stop:',
            projects: 'Projects',
            noteTail: 'the first door on your left.',
            returnHall: 'Back to the main hall! Where shall we go next?',
            helpHint: 'Need a little help? Follow the arrows on the floor, or use the top bar to jump between sections.'
        },
        card: {
            highlights: 'Highlights',
            stack: 'Stack',
            skills: 'Skills',
            gallery: 'Gallery',
            certificate: 'Certificate',
            clickCertificate: 'Click to open the full certificate ↗',
            openCertificate: 'Open certificate',
            openProject: 'Open project',
            viewCertificate: 'View certificate',
            viewClub: 'View club on LinkedIn',
            close: 'Close details',
            closeTitle: 'Close (Esc)',
            project: 'PROJECT',
            experience: 'EXPERIENCE',
            extracurricular: 'EXTRACURRICULAR',
            recognition: 'RECOGNITION',
            projectDossier: 'PROJECT DOSSIER',
            experienceRecord: 'EXPERIENCE RECORD',
            extracurricularRecord: 'EXTRACURRICULAR RECORD',
            awardRecognition: 'AWARD & RECOGNITION',
            clickToOpen: 'CLICK TO OPEN'
        },
        loading: { room: 'Preparing the room…' },
        achievements: {
            steps: 'STEPS',
            soundPrompt: 'Click a door to enter. Audio is currently',
            corridor_enter: { title: 'Explorer', label: 'Click a door to enter' },
            corridor_explore: { title: 'Wanderer', label: 'Walk forward with the up arrow or W' },
            about_fly: { title: 'Sky Walker', label: 'Hold ↑ or ↓ to fly through my story' },
            studio_interact: { title: 'Director', label: 'Drag to rotate and browse' },
            gallery_inspect: { title: 'Art Critic', label: 'Click a project to inspect' },
            contact_choose: { title: 'Sociable', label: 'Find a contact method' }
        },
        doors: {
            gallery: {
                title: 'PROJECTS',
                description: "Explore the ideas I've transformed into real projects!",
                intro: 'Here are some of the things I have been building.',
                guide: 'Curious about the projects I have built? This room is for you!'
            },
            experience: {
                title: 'EXPERIENCE',
                description: 'Curious about my professional journey? Step inside!',
                intro: 'This is where my internships and field work live.',
                guide: 'Let me show you my professional journey, the internships and the work behind them.'
            },
            about: {
                title: 'ABOUT',
                description: "Discover my story, education and what I've learned along the way.",
                intro: 'A little about me, my studies and my toolkit.',
                guide: 'Here is a little more about me, my studies and the technologies I enjoy working with.'
            },
            rewards: {
                title: 'REWARDS',
                description: "A few moments I'm proud of, and the awards that came with them.",
                intro: 'Awards, hackathons and recognitions.',
                guide: 'A few award and hackathon moments I am proud of.'
            },
            extracurricular: {
                title: 'EXTRACURRICULAR',
                description: 'Leadership, student clubs and life beyond the classroom.',
                intro: 'The communities and initiatives I care about.',
                guide: 'This is where I share the communities and initiatives I care about beyond class.'
            },
            contact: {
                title: 'CONTACT',
                description: "Have an opportunity or an interesting idea? Let's connect!",
                intro: "Let's talk. I would love to hear from you.",
                guide: 'Have an opportunity or an interesting idea? Let us talk!'
            }
        }
    },
    fr: {
        nav: {
            home: 'Accueil',
            about: 'À propos',
            projects: 'Projets',
            experience: 'Expérience',
            rewards: 'Récompenses',
            extracurricular: 'Extra-scolaire',
            contact: 'Contact',
            cv: 'CV',
            viewCv: 'Voir le CV',
            cvEnglish: 'CV anglais',
            cvFrench: 'CV français'
        },
        actions: {
            exitRoom: 'Quitter la salle',
            nextRoom: 'Salle suivante',
            nextRoomTitle: 'Aller à la salle suivante',
            returnCorridor: 'Retourner dans le couloir'
        },
        hints: {
            about: 'Maintenez ↑ ou ↓ pour voler dans l’histoire',
            contact: '← → pour changer de salle',
            cards: '← → parcourir les cartes · Entrée pour ouvrir',
            rooms: '← → pour changer de salle'
        },
        help: {
            title: 'AIDE & GUIDE',
            close: 'Fermer l’aide',
            jump: 'Aller à une section',
            how: 'Comment explorer',
            forward: 'avancer',
            backward: 'reculer',
            enter: 'ouvre la porte devant vous',
            esc: 'quitte une salle ou ferme un panneau',
            path: 'Le chemin est une ligne droite au centre de la maison.',
            comfort: 'Confort',
            eyeLevel: 'Vue à la première personne',
            sound: 'Effets sonores',
            note: 'La musique reste coupée. Les pas, les portes et le carillon d’accueil peuvent être coupés ici.',
            shortcuts: 'Raccourcis',
            replay: 'Rejouer l’introduction',
            cv: 'Voir / télécharger le CV',
            on: 'Activé',
            off: 'Désactivé'
        },
        avatar: {
            emna: 'EMNA',
            landing: "Je suis Emna, étudiante en génie logiciel. Je construis et évalue des applications propulsées par des LLM, des systèmes RAG et des pipelines de machine learning. Je travaille avec Python, l’évaluation de LLM, la recherche hybride et les API REST. Je recherche un stage de fin d’études de 6 mois à partir de janvier 2027. Envie de visiter la maison ? Cliquez sur la porte ou appuyez sur Entrée.",
            enterHouse: 'entrer dans la maison',
            explore: 'explorer',
            helloKicker: 'UN PETIT BONJOUR',
            helloText: "Oh, bonjour ! Je suis Emna. Je construis et évalue des applications propulsées par des LLM, des systèmes RAG et des pipelines de ML avec Python, la recherche hybride et les API REST. Je recherche un stage de fin d’études de 6 mois à partir de janvier 2027. Laissez-moi vous faire visiter !",
            walkKicker: 'SE DÉPLACER',
            walkText: 'Avancez et reculez avec les flèches, ou W et S si vous préférez. Le mouvement est doux et les flèches au sol suivent le chemin central.',
            doorsKicker: 'LES PORTES',
            doorsText: 'Chaque porte est un chapitre. Quand vous vous en approchez, elle s’illumine et vous indique ce qu’elle contient. Commencez par Projets, la première porte à gauche, ou explorez librement. Toutes les salles sont ouvertes.',
            showAround: 'Faites-moi visiter',
            gotIt: 'Compris',
            letsExplore: 'Explorons',
            back: 'Retour',
            skip: 'Passer',
            note: 'Première étape conseillée :',
            projects: 'Projets',
            noteTail: 'la première porte à votre gauche.',
            returnHall: 'De retour dans le hall principal ! Où allons-nous ensuite ?',
            helpHint: 'Besoin d’un peu d’aide ? Suivez les flèches au sol ou utilisez la barre du haut pour changer de section.'
        },
        card: {
            highlights: 'Points clés',
            stack: 'Stack',
            skills: 'Compétences',
            gallery: 'Galerie',
            certificate: 'Certificat',
            clickCertificate: 'Cliquez pour ouvrir le certificat complet ↗',
            openCertificate: 'Ouvrir le certificat',
            openProject: 'Ouvrir le projet',
            viewCertificate: 'Voir le certificat',
            viewClub: 'Voir le club sur LinkedIn',
            close: 'Fermer les détails',
            closeTitle: 'Fermer (Échap)',
            project: 'PROJET',
            experience: 'EXPÉRIENCE',
            extracurricular: 'EXTRA-SCOLAIRE',
            recognition: 'DISTINCTION',
            projectDossier: 'DOSSIER PROJET',
            experienceRecord: 'FICHE EXPÉRIENCE',
            extracurricularRecord: 'DOSSIER EXTRA-SCOLAIRE',
            awardRecognition: 'DISTINCTION & RECONNAISSANCE',
            clickToOpen: 'CLIQUER POUR OUVRIR'
        },
        loading: { room: 'Préparation de la salle…' },
        achievements: {
            steps: 'ÉTAPES',
            soundPrompt: 'Cliquez sur une porte pour entrer. L’audio est actuellement',
            corridor_enter: { title: 'Exploratrice', label: 'Cliquez sur une porte pour entrer' },
            corridor_explore: { title: 'Promeneuse', label: 'Avancez avec la flèche du haut ou W' },
            about_fly: { title: 'Marcheuse du ciel', label: 'Maintenez ↑ ou ↓ pour voler dans mon histoire' },
            studio_interact: { title: 'Réalisatrice', label: 'Faites glisser pour tourner et parcourir' },
            gallery_inspect: { title: 'Critique d’art', label: 'Cliquez sur un projet pour l’inspecter' },
            contact_choose: { title: 'Sociable', label: 'Trouvez un moyen de contact' }
        },
        doors: {
            gallery: {
                title: 'PROJETS',
                description: 'Découvrez les idées que j’ai transformées en projets réels !',
                intro: 'Voici quelques réalisations que j’ai construites.',
                guide: 'Envie de découvrir les projets que j’ai construits ? Cette salle est pour vous !'
            },
            experience: {
                title: 'EXPÉRIENCE',
                description: 'Envie de découvrir mon parcours professionnel ? Entrez !',
                intro: 'C’est ici que mes stages et mon travail de terrain prennent vie.',
                guide: 'Laissez-moi vous montrer mon parcours professionnel, les stages et le travail derrière.'
            },
            about: {
                title: 'À PROPOS',
                description: 'Découvrez mon histoire, ma formation et ce que j’ai appris en chemin.',
                intro: 'Un peu sur moi, mes études et ma boîte à outils.',
                guide: 'Voici un peu plus sur moi, mes études et les technologies que j’aime utiliser.'
            },
            rewards: {
                title: 'RÉCOMPENSES',
                description: 'Quelques moments dont je suis fière, et les prix qui les accompagnent.',
                intro: 'Prix, hackathons et distinctions.',
                guide: 'Quelques moments de prix et de hackathons dont je suis fière.'
            },
            extracurricular: {
                title: 'EXTRA-SCOLAIRE',
                description: 'Leadership, clubs étudiants et vie en dehors des cours.',
                intro: 'Les communautés et initiatives qui me tiennent à cœur.',
                guide: 'C’est ici que je partage les communautés et initiatives qui me tiennent à cœur en dehors des cours.'
            },
            contact: {
                title: 'CONTACT',
                description: 'Une opportunité ou une idée intéressante ? Discutons !',
                intro: 'Parlons-en, j’aimerais beaucoup échanger.',
                guide: 'Une opportunité ou une idée intéressante ? Discutons !'
            }
        }
    }
};

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'fr' || saved === 'en') return saved;
    } catch {
        // ignore storage failures
    }
    return 'en';
};

const readPath = (object, path) => path.split('.').reduce((value, key) => (
    value && typeof value === 'object' ? value[key] : undefined
), object);

export const LanguageProvider = ({ children }) => {
    const [lang, setLangState] = useState(getInitialLanguage);

    const setLang = useCallback((next) => {
        setLangState(next === 'fr' ? 'fr' : 'en');
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // ignore storage failures
        }
    }, [lang]);

    const t = useCallback((key, fallback = '') => {
        const value = readPath(STRINGS[lang], key);
        if (value !== undefined) return value;
        const english = readPath(STRINGS.en, key);
        return english !== undefined ? english : fallback || key;
    }, [lang]);

    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
    return context;
};
