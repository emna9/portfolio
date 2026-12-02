import { useEffect, useRef, useState } from 'react';
import { useScene } from '../../context/SceneContext';
import { useGuidance } from '../../context/GuidanceContext';
import { useAchievements, ACHIEVEMENTS } from '../../context/AchievementsContext';
import { getDoorInfo, ROOM_ORDER } from '../../data/doorContent';
import { requestEnterHouse } from '../../utils/controls';
import { useLanguage } from '../../context/LanguageContext';
import { CV_FILES } from '../../data/cvFiles';
import { isSfxEnabled, setSfxEnabled, playWelcome } from '../../utils/sfx';
import '../../styles/Guidance.scss';

/**
 * HelpPanel - the permanent "never feel lost" interface.
 * Lists every section, explains the controls, offers the CV and replays the intro.
 */
const HelpPanel = ({ isOpen, onClose }) => {
    const { teleportTo, currentRoom, isTeleporting, requestExit, isInRoom, hasEntered } = useScene();
    const { replayTutorial, pov, togglePov, setHelpOpen } = useGuidance();
    const { completed } = useAchievements();
    const { lang, t } = useLanguage();
    const helpRooms = ROOM_ORDER.map(id => ({ id, ...getDoorInfo(id, lang) }));
    const [sfxOn, setSfxOn] = useState(isSfxEnabled);
    const closeRef = useRef(null);
    const panelRef = useRef(null);

    // Keep this toggle in sync with the speaker control in the app bar.
    useEffect(() => {
        const onSfxChange = (event) => setSfxOn(Boolean(event.detail));
        window.addEventListener('sketch-sfx-changed', onSfxChange);
        return () => window.removeEventListener('sketch-sfx-changed', onSfxChange);
    }, []);

    // Freeze walking and hide the door bubble while Help is open.
    useEffect(() => {
        setHelpOpen(isOpen);
        return () => setHelpOpen(false);
    }, [isOpen, setHelpOpen]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => closeRef.current?.focus(), 120);
            return () => clearTimeout(timer);
        }
        return undefined;
    }, [isOpen]);

    const handleRoom = (roomId) => {
        onClose?.();
        if (!hasEntered) {
            requestEnterHouse();
            return;
        }
        if (roomId === currentRoom) return;
        teleportTo(roomId);
    };

    return (
        <div
            className={`help-panel ${isOpen ? 'open' : ''}`}
            inert={!isOpen ? true : undefined}
            role="dialog"
            aria-label={t('help.title')}
            ref={panelRef}
        >
            <div className="help-card">
                <div className="help-header">
                    <h3>{t('help.title')}</h3>
                    <button
                        ref={closeRef}
                        type="button"
                        className="help-close"
                        onClick={onClose}
                        aria-label={t('help.close')}
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <section className="help-section">
                    <h4>{t('help.jump')}</h4>
                    <div className="help-room-grid">
                        {helpRooms.map(room => (
                            <button
                                key={room.id}
                                type="button"
                                className={`help-room ${currentRoom === room.id ? 'is-current' : ''}`}
                                onClick={() => handleRoom(room.id)}
                                disabled={isTeleporting}
                            >
                                <span>{room.title}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="help-section">
                    <h4>{t('help.how')}</h4>
                    <ul className="help-list">
                        <li><span className="keycap keycap--tiny">↑</span><span className="keycap keycap--tiny">W</span> {t('help.forward')}</li>
                        <li><span className="keycap keycap--tiny">↓</span><span className="keycap keycap--tiny">S</span> {t('help.backward')}</li>
                        <li><span className="keycap keycap--tiny">ENTER</span> {t('help.enter')}</li>
                        <li><span className="keycap keycap--tiny">ESC</span> {t('help.esc')}</li>
                        <li>{t('help.path')}</li>
                    </ul>
                </section>

                <section className="help-section">
                    <h4>{t('help.comfort')}</h4>
                    <button
                        type="button"
                        className={`help-toggle ${pov ? 'is-on' : ''}`}
                        onClick={togglePov}
                        aria-pressed={pov}
                    >
                        <span className="help-toggle__dot" aria-hidden="true" />
                        <span>{t('help.eyeLevel')}</span>
                        <span className="help-toggle__state">{pov ? t('help.on') : t('help.off')}</span>
                    </button>
                    <button
                        type="button"
                        className={`help-toggle ${sfxOn ? 'is-on' : ''}`}
                        onClick={() => {
                            const next = !sfxOn;
                            setSfxOn(next);
                            setSfxEnabled(next);
                            if (next) playWelcome();
                        }}
                        aria-pressed={sfxOn}
                    >
                        <span className="help-toggle__dot" aria-hidden="true" />
                        <span>{t('help.sound')}</span>
                        <span className="help-toggle__state">{sfxOn ? t('help.on') : t('help.off')}</span>
                    </button>
                    <p className="help-note">
                        {t('help.note')}
                    </p>
                </section>

                <section className="help-section">
                    <h4>{t('help.shortcuts')}</h4>
                    <div className="help-actions">
                        <button
                            type="button"
                            className="help-action"
                            onClick={() => { onClose?.(); replayTutorial(); }}
                        >
                            {t('help.replay')}
                        </button>
                        <a
                            className="help-action help-action--cv"
                            href={lang === 'fr' ? CV_FILES.fr : CV_FILES.en}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('help.cv')}
                        </a>
                        {isInRoom && (
                            <button
                                type="button"
                                className="help-action help-action--ghost"
                                onClick={() => { onClose?.(); requestExit(); }}
                            >
                                Back to the house
                            </button>
                        )}
                    </div>
                </section>

                <section className="help-section help-section--progress">
                    <h4>Exploration</h4>
                    <p className="help-progress">
                        {completed.length} / {Object.keys(ACHIEVEMENTS).length} moments discovered
                    </p>
                    <ul className="help-progress-list">
                        {Object.values(ACHIEVEMENTS).map(item => (
                            <li key={item.id} className={completed.includes(item.id) ? 'is-done' : ''}>
                                <span aria-hidden="true">{completed.includes(item.id) ? '✓' : '○'}</span>
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default HelpPanel;
