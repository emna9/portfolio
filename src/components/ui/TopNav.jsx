import { useEffect, useRef, useState } from 'react';
import { useScene } from '../../context/SceneContext';
import { useGuidance } from '../../context/GuidanceContext';
import { setSkipIntro, requestEnterHouse, hasSeenTutorial } from '../../utils/controls';
import { isSfxEnabled, setSfxEnabled, playWelcome } from '../../utils/sfx';
import { useLanguage } from '../../context/LanguageContext';
import { CV_FILES } from '../../data/cvFiles';
import HelpPanel from './HelpPanel';
import '../../styles/TopNav.scss';

const SECTIONS = [
    { id: 'about', key: 'about' },
    { id: 'gallery', key: 'projects' },
    { id: 'experience', key: 'experience' },
    { id: 'rewards', key: 'rewards' },
    { id: 'extracurricular', key: 'extracurricular' },
    { id: 'contact', key: 'contact' },
];

/**
 * TopNav - permanent, modern editorial navigation for the house.
 * The sound, help and exit controls also live here so they stay in the
 * fixed app bar instead of floating over the 3D scene.
 */
const TopNav = () => {
    const { hasEntered, currentRoom, isInRoom, isTeleporting, teleportTo, requestExit, deeplinkHandled } = useScene();
    const { lang, setLang, t } = useLanguage();
    const { closeTutorial } = useGuidance();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isHelpOpen, setIsHelpOpen] = useState(false);
    const [isCvOpen, setIsCvOpen] = useState(false);
    const [sfxOn, setSfxOn] = useState(isSfxEnabled);
    const pendingRef = useRef(null);
    const cvRef = useRef(null);

    // If a section was chosen from the landing page, enter and go there directly.
    useEffect(() => {
        if (!hasEntered || !pendingRef.current) return undefined;
        const target = pendingRef.current;
        const timer = setTimeout(() => {
            if (pendingRef.current !== target) return;
            pendingRef.current = null;
            closeTutorial(true);
            teleportTo(target);
        }, 1600);
        return () => clearTimeout(timer);
    }, [hasEntered, closeTutorial, teleportTo]);

    // Show the help/tutorial panel first on the landing, then close it when
    // the visitor enters the house.
    useEffect(() => {
        if (hasEntered) {
            setIsHelpOpen(false);
            return undefined;
        }

        const timer = setTimeout(() => setIsHelpOpen(true), 1200);
        return () => clearTimeout(timer);
    }, [hasEntered]);

    // Keep the app-bar speaker icon in sync with the Help panel toggle.
    useEffect(() => {
        const onSfxChange = (event) => setSfxOn(Boolean(event.detail));
        window.addEventListener('sketch-sfx-changed', onSfxChange);
        return () => window.removeEventListener('sketch-sfx-changed', onSfxChange);
    }, []);

    // Escape closes the help panel without disturbing the 3D scene.
    useEffect(() => {
        if (!isHelpOpen) return undefined;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setIsHelpOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isHelpOpen]);

    useEffect(() => {
        if (!isCvOpen) return undefined;
        const closeOnOutside = (event) => {
            if (cvRef.current && !cvRef.current.contains(event.target)) {
                setIsCvOpen(false);
            }
        };
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setIsCvOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutside);
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('pointerdown', closeOnOutside);
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [isCvOpen]);

    const goTo = (roomId) => {
        setMobileOpen(false);
        setIsHelpOpen(false);
        if (!hasEntered) {
            // A section chosen from the landing takes priority over any deep link.
            deeplinkHandled.current = true;
            if (hasSeenTutorial()) {
                pendingRef.current = roomId;
                setSkipIntro(true);
            } else {
                // First visit: enter the corridor and let the guided tutorial play.
                pendingRef.current = null;
                setSkipIntro(false);
            }
            requestEnterHouse();
            return;
        }
        if (roomId === currentRoom) return;
        closeTutorial(true);
        teleportTo(roomId);
    };

    const goHome = () => {
        setMobileOpen(false);
        setIsHelpOpen(false);
        if (hasEntered && isInRoom) {
            requestExit();
            return;
        }
        window.location.href = import.meta.env.BASE_URL;
    };

    const exitPortfolio = () => {
        window.location.href = window.location.origin + import.meta.env.BASE_URL;
    };

    const toggleSound = () => {
        const next = !sfxOn;
        setSfxOn(next);
        setSfxEnabled(next);
        if (next) playWelcome();
    };

    const homeActive = !hasEntered;

    return (
        <>
            <header className={`top-nav ${mobileOpen ? 'is-open' : ''}`}>
                <div className="top-nav__inner">
                    <button type="button" className="top-nav__brand" onClick={goHome}>
                        <span className="top-nav__brand-name">Emna Smaali</span>
                        <span className="top-nav__brand-role">Software Engineering</span>
                    </button>

                    <nav className="top-nav__links" aria-label="Portfolio sections">
                        <button
                            type="button"
                            className={`top-nav__link ${homeActive ? 'is-active' : ''}`}
                            onClick={goHome}
                        >
                            {t('nav.home')}
                        </button>
                        {SECTIONS.map(section => (
                            <button
                                key={section.id}
                                type="button"
                                className={`top-nav__link ${currentRoom === section.id ? 'is-active' : ''}`}
                                onClick={() => goTo(section.id)}
                                disabled={isTeleporting}
                            >
                                {t(`nav.${section.key}`)}
                            </button>
                        ))}
                        <div className="top-nav__cv-wrap" ref={cvRef}>
                            <button
                                type="button"
                                className={`top-nav__cv ${isCvOpen ? 'is-open' : ''}`}
                                onClick={() => setIsCvOpen(open => !open)}
                                aria-haspopup="true"
                                aria-expanded={isCvOpen}
                            >
                                {t('nav.cv')} <span className="top-nav__cv-caret" aria-hidden="true">▾</span>
                            </button>
                            {isCvOpen && (
                                <div className="top-nav__cv-menu" role="menu">
                                    <a
                                        role="menuitem"
                                        href={CV_FILES.en}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setIsCvOpen(false)}
                                    >
                                        {t('nav.cvEnglish')}
                                    </a>
                                    <a
                                        role="menuitem"
                                        href={CV_FILES.fr}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setIsCvOpen(false)}
                                    >
                                        {t('nav.cvFrench')}
                                    </a>
                                </div>
                            )}
                        </div>
                    </nav>

                    <div className="top-nav__actions">
                        <div className="top-nav__lang" role="group" aria-label="Language">
                            <button
                                type="button"
                                className={lang === 'en' ? 'is-active' : ''}
                                onClick={() => setLang('en')}
                                aria-pressed={lang === 'en'}
                            >
                                EN
                            </button>
                            <button
                                type="button"
                                className={lang === 'fr' ? 'is-active' : ''}
                                onClick={() => setLang('fr')}
                                aria-pressed={lang === 'fr'}
                            >
                                FR
                            </button>
                        </div>

                        <button
                            type="button"
                            className={`top-nav__icon ${sfxOn ? '' : 'is-muted'}`}
                            onClick={toggleSound}
                            aria-label={sfxOn ? 'Mute sound effects' : 'Enable sound effects'}
                            title={sfxOn ? 'Sound effects on' : 'Sound effects off'}
                            aria-pressed={sfxOn}
                        >
                            {sfxOn ? (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M11 5L6 9H2v6h4l5 4V5z" />
                                    <line x1="16" y1="9" x2="22" y2="15" />
                                    <line x1="22" y1="9" x2="16" y2="15" />
                                </svg>
                            )}
                        </button>

                        <button
                            type="button"
                            className={`top-nav__icon top-nav__icon--help ${isHelpOpen ? 'is-open' : ''}`}
                            onClick={() => setIsHelpOpen(open => !open)}
                            aria-label="Help and guide"
                            aria-expanded={isHelpOpen}
                            title="Help and guide"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M9.6 9.2a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.6" />
                                <circle cx="12" cy="17.3" r="1.1" className="top-nav__icon-dot" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className="top-nav__icon top-nav__icon--exit"
                            onClick={exitPortfolio}
                            aria-label="Exit portfolio"
                            title="Exit portfolio"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <path d="M16 17l5-5-5-5" />
                                <path d="M21 12H9" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className="top-nav__menu"
                            onClick={() => setMobileOpen(prev => !prev)}
                            aria-label="Open navigation menu"
                            aria-expanded={mobileOpen}
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </div>

                <div className="top-nav__mobile">
                    <button type="button" className={`top-nav__mobile-link ${homeActive ? 'is-active' : ''}`} onClick={goHome}>
                        {t('nav.home')}
                    </button>
                    {SECTIONS.map(section => (
                        <button
                            key={section.id}
                            type="button"
                            className={`top-nav__mobile-link ${currentRoom === section.id ? 'is-active' : ''}`}
                            onClick={() => goTo(section.id)}
                        >
                            {t(`nav.${section.key}`)}
                        </button>
                    ))}
                    <div className="top-nav__mobile-cv-group">
                        <a
                            className="top-nav__mobile-cv"
                            href={CV_FILES.en}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('nav.cvEnglish')}
                        </a>
                        <a
                            className="top-nav__mobile-cv"
                            href={CV_FILES.fr}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('nav.cvFrench')}
                        </a>
                    </div>
                </div>
            </header>

            <HelpPanel isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
        </>
    );
};

export default TopNav;
