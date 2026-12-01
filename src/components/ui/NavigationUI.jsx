import { useEffect, useState } from 'react';
import { useScene } from '../../context/SceneContext';
import { useGuidance } from '../../context/GuidanceContext';
import AchievementPopup from './AchievementPopup';
import { ROOM_ORDER } from '../../data/doorContent';
import '../../styles/NavigationUI.scss';

const CARD_ROOMS = ['gallery', 'experience', 'rewards', 'extracurricular'];

/**
 * NavigationUI
 *
 * In-room navigation only:
 * - explicit “Next room” and “Exit room” buttons with icons and labels
 * - keyboard hints for the different kinds of rooms
 * Sound, help and exit live in the fixed TopNav app bar.
 */
const NavigationUI = () => {
    const {
        currentRoom,
        isInRoom,
        requestExit,
        hasEntered,
        teleportTo,
        isTeleporting,
        overlayContent
    } = useScene();
    const { avatarSpeaking, tutorialOpen, closeTutorial } = useGuidance();
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        if (!isInRoom) setIsExiting(false);
    }, [isInRoom]);

    useEffect(() => {
        if (isInRoom || isTeleporting) setIsExiting(false);
    }, [isInRoom, isTeleporting]);

    const currentIndex = ROOM_ORDER.indexOf(currentRoom);
    const nextRoom = currentIndex >= 0
        ? ROOM_ORDER[(currentIndex + 1) % ROOM_ORDER.length]
        : ROOM_ORDER[0];
    const previousRoom = currentIndex >= 0
        ? ROOM_ORDER[(currentIndex - 1 + ROOM_ORDER.length) % ROOM_ORDER.length]
        : ROOM_ORDER[0];

    const goToRoom = (roomId) => {
        if (!roomId || roomId === currentRoom || isTeleporting) return;
        closeTutorial(true);
        teleportTo(roomId);
    };

    const handleNextRoom = () => {
        if (isTeleporting) return;
        goToRoom(nextRoom);
    };

    const handleExitRoom = () => {
        if (isExiting) return;
        setIsExiting(true);
        closeTutorial(true);
        requestExit();
    };

    // Contact is the only room without cards: arrows change rooms there.
    // Card rooms handle ←/→ and Enter themselves; About handles flight keys.
    useEffect(() => {
        if (!hasEntered || !isInRoom || currentRoom !== 'contact' || isTeleporting) {
            return undefined;
        }

        const onKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const target = event.target;
            if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]')) {
                return;
            }

            if (event.key === 'ArrowRight') {
                event.preventDefault();
                goToRoom(nextRoom);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goToRoom(previousRoom);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [hasEntered, isInRoom, currentRoom, isTeleporting, nextRoom, previousRoom]);

    const isCardRoom = CARD_ROOMS.includes(currentRoom);
    const hint = !isInRoom
        ? ''
        : currentRoom === 'about'
            ? 'Hold ↑ or ↓ to fly through the story'
            : currentRoom === 'contact'
                ? '← → move between rooms'
                : isCardRoom
                    ? '← → browse cards · Enter opens a card'
                    : '← → move between rooms';

    return (
        <div className={`navigation-ui ${isInRoom ? 'is-in-room' : ''}`}>
            {/* Global Achievement Popup - hidden while Emna is speaking */}
            {!tutorialOpen && !avatarSpeaking && <AchievementPopup />}

            {hasEntered && isInRoom && !overlayContent && (
                <>
                    {hint && (
                        <div className="room-keyhint" aria-hidden="true">
                            {hint}
                        </div>
                    )}

                    <div className="room-actions" role="group" aria-label="Room navigation">
                        <button
                            type="button"
                            className={`room-action room-action--exit ${isExiting ? 'is-exiting' : ''}`}
                            onClick={handleExitRoom}
                            disabled={isExiting || isTeleporting}
                            title="Return to the corridor"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M21 21H3" />
                                <path d="M19 21V4a1 1 0 0 0-1-1H8v18" />
                                <path d="M3 12h9" />
                                <path d="M6 9l-3 3 3 3" />
                            </svg>
                            <span>Exit room</span>
                        </button>

                        <button
                            type="button"
                            className="room-action room-action--next"
                            onClick={handleNextRoom}
                            disabled={isTeleporting}
                            title={`Go to the next room`}
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 21h18" />
                                <path d="M5 21V4a1 1 0 0 1 1-1h7v18" />
                                <path d="M16 12h5" />
                                <path d="M18 9l3 3-3 3" />
                            </svg>
                            <span>Next room</span>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default NavigationUI;
