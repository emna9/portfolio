// Friendly copy for the door guidance system.
// Keys match the roomId used by the 3D doors and the map.

export const DOOR_INFO = {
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
        guide: 'Let me show you my professional journey - the internships and the work behind them.'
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
        intro: "Let's talk - I would love to hear from you.",
        guide: 'Have an opportunity or an interesting idea? Let us talk!'
    }
};


const DOOR_INFO_FR = {
    gallery: {
        title: 'PROJETS',
        description: "Découvrez les idées que j'ai transformées en projets réels !",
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
};

// The first stop we recommend to a new visitor (the first door on the left).
export const RECOMMENDED_ROOM = 'gallery';

export const getDoorInfo = (roomId, lang = 'en') => {
    const source = lang === 'fr' ? DOOR_INFO_FR : DOOR_INFO;
    return source[roomId] || DOOR_INFO[roomId] || null;
};

export const ROOM_ORDER = ['about', 'gallery', 'experience', 'rewards', 'extracurricular', 'contact'];
