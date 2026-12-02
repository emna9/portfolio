import firstPlacePhoto from '../1st.jpg';
import cybersecPhoto from '../cybersec.jpg';
import sheHelpsPhoto from '../shehelpswie.jpg';

export const rewardCards = [
  {
    id: 'first-place',
    title: '1ST PLACE',
    role: 'Senior Student Project Competition',
    period: 'MedTech–SMU · 2026',
    front: 'textures/gallery/award-first.webp',
    painted: 'textures/gallery/award-first_painted.webp',
    url: null,
    image: 'images/1st.jpg',
    image2: 'images/1st2.jpg',
    gallery: [firstPlacePhoto, 'images/1st.jpg', 'images/1st2.jpg'],
    description: '1st place at the MedTech Senior Student Project Competition for the Smart Matching Platform, an AI-powered Top 3 ranking engine built with Gemini and CatBoost.',
    highlights: [
      'Awarded 1st place for the Smart Matching Platform.',
      'Top 3 ranking engine built with Gemini and CatBoost.',
      'Delivered with a team of 5 using Agile and Scrum.'
    ],
    stack: ['Gemini', 'CatBoost', 'React', 'Node.js'],
    skills: ['AI Matching', 'Product Engineering', 'Agile', 'Scrum'],
    techStack: []
  },
  {
    id: 'third-place',
    title: '3RD PLACE',
    role: 'Cr4ck0ut Cybersecurity Hackathon',
    period: 'Securinets SMU × No Breach · 2024',
    front: 'textures/gallery/award-third.webp',
    painted: 'textures/gallery/award-third_painted.webp',
    url: null,
    image: 'images/crackout-cert.webp',
    gallery: [cybersecPhoto, 'images/crackout-cert.webp'],
    description: '3rd place at the Cr4ckout Cybersecurity Hackathon by Securinets SMU and No Breach. The challenge was split into levels and used cybersecurity tools, including encryption and decryption with Kali Linux, to uncover the secret code.',
    highlights: [
      '3rd place at the Cr4ckout Cybersecurity Hackathon.',
      'Challenge split into levels with a hidden secret code.',
      'Used encryption, decryption and Kali Linux tools to solve it.'
    ],
    stack: ['Cybersecurity', 'Kali Linux', 'Encryption', 'Decryption'],
    skills: ['Problem Solving', 'Teamwork', 'Security Tooling'],
    techStack: []
  },
  {
    id: 'fourth-place',
    title: '4TH PLACE',
    role: 'She Helps Hackathon',
    period: 'Software in Healthcare · 2023',
    front: 'textures/gallery/award-fourth.webp',
    painted: 'textures/gallery/award-fourth_painted.webp',
    url: null,
    image: 'images/wieshehelpscertif.png',
    gallery: [sheHelpsPhoto, 'images/wieshehelpscertif.png'],
    description: '4th place at the She Helps Hackathon for a healthcare and software solution that helps people with asthma, in collaboration with Lab Teriak.',
    highlights: [
      '4th place at the She Helps Hackathon.',
      'Healthcare and software solution for people with asthma.',
      'Built in collaboration with Lab Teriak.'
    ],
    stack: ['Healthcare', 'Software', 'Asthma Care'],
    skills: ['Innovation', 'Teamwork', 'Human-Centred Design'],
    techStack: []
  }
];
