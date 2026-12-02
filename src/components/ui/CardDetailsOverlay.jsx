import { useEffect, useRef, useState } from 'react';
import '../../styles/CardDetails.scss';
import { useLanguage } from '../../context/LanguageContext';

const Ornament = () => (
    <svg className="card-details__ornament" viewBox="0 0 120 18" aria-hidden="true">
        <path d="M4 12 Q60 2 116 12" />
        <circle cx="60" cy="7" r="2.2" />
        <path d="M32 15 H88" />
    </svg>
);

const CardGallery = ({ images = [], title = '' }) => {
    const { t } = useLanguage();
    const [index, setIndex] = useState(0);
    if (!images.length) return null;

    const safeIndex = Math.min(index, images.length - 1);
    const current = images[safeIndex];
    const go = (direction) => {
        setIndex((safeIndex + direction + images.length) % images.length);
    };

    return (
        <div className="card-details__section card-details__section--gallery">
            <div className="card-details__gallery-head">
                <h3>{t('card.gallery')}</h3>
                <span>{safeIndex + 1} / {images.length}</span>
            </div>
            <div className="card-details__gallery-frame">
                <a
                    href={current}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open image ${safeIndex + 1} in a new tab`}
                >
                    <img
                        src={current}
                        alt={`${title} image ${safeIndex + 1}`}
                        loading="eager"
                        decoding="async"
                    />
                </a>
                {images.length > 1 && (
                    <>
                        <button
                            type="button"
                            className="card-details__gallery-nav is-prev"
                            onClick={() => go(-1)}
                            aria-label="Previous image"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            className="card-details__gallery-nav is-next"
                            onClick={() => go(1)}
                            aria-label="Next image"
                        >
                            →
                        </button>
                    </>
                )}
            </div>
            {images.length > 1 && (
                <div className="card-details__gallery-dots" aria-label="Gallery images">
                    {images.map((src, i) => (
                        <button
                            key={`${src}-${i}`}
                            type="button"
                            className={i === safeIndex ? 'is-active' : ''}
                            onClick={() => setIndex(i)}
                            aria-label={`Show image ${i + 1}`}
                            aria-current={i === safeIndex ? 'true' : undefined}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const CardDetailsOverlay = ({ content, isOpen, isMobile, onClose }) => {
    const { t } = useLanguage();
    const closeRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }, [content.title]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            event.stopPropagation();
            onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', onKeyDown, true);
        const focusTimer = setTimeout(() => closeRef.current?.focus(), 80);

        return () => {
            document.removeEventListener('keydown', onKeyDown, true);
            document.body.style.overflow = previousOverflow;
            clearTimeout(focusTimer);
        };
    }, [isOpen, onClose]);

    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget) onClose();
    };

    const label = content.platformConfig?.label || content.label || 'DETAILS';
    const meta = [content.role, content.period].filter(Boolean).join(' · ');
    const highlights = content.highlights || [];
    const stack = content.stack || [];
    const skills = content.skills || [];

    return (
        <div
            className={`card-details ${isOpen ? 'is-open' : ''}`}
            onClick={handleBackdropClick}
            role="presentation"
        >
            <div className="card-details__backdrop" onClick={onClose} />

            <article
                className="card-details__frame"
                role="dialog"
                aria-modal="true"
                aria-labelledby="card-details-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="card-details__paper">
                    <Ornament />

                    <header className="card-details__header">
                        <div className="card-details__heading">
                            <span className="card-details__kicker">{label}</span>
                            <div className="card-details__title-row">
                                {content.logo && (
                                    <span className="card-details__logo">
                                        <img src={content.logo} alt="" loading="lazy" decoding="async" />
                                    </span>
                                )}
                                <h2 id="card-details-title">{content.title}</h2>
                            </div>
                            {meta && <p className="card-details__meta">{meta}</p>}
                        </div>
                        <button
                            ref={closeRef}
                            type="button"
                            className="card-details__close"
                            onClick={onClose}
                            aria-label={t('card.close')}
                            title={t('card.closeTitle')}
                        >
                            ×
                        </button>
                    </header>

                    <div className="card-details__scroll" ref={scrollRef}>
                        {content.description && (
                            <p className="card-details__summary">{content.description}</p>
                        )}

                        {content.gallery?.length > 0 && (
                            <CardGallery key={content.title} images={content.gallery} title={content.title} />
                        )}

                        {highlights.length > 0 && (
                            <div className="card-details__section">
                                <h3>{t('card.highlights')}</h3>
                                <ul className="card-details__bullets">
                                    {highlights.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {content.certificate && (
                            <div className="card-details__section card-details__section--certificate">
                                <h3>{t('card.certificate')}</h3>
                                <a
                                    className="card-details__certificate"
                                    href={content.certificate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open ${content.title} certificate in a new tab`}
                                >
                                    <img
                                        src={content.certificate}
                                        alt={`${content.title} certificate`}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <span className="card-details__certificate-caption">
                                        {t('card.clickCertificate')}
                                    </span>
                                </a>
                            </div>
                        )}

                    </div>

                    {(stack.length > 0 || skills.length > 0 || content.url) && (
                        <footer className="card-details__footer">
                            {(stack.length > 0 || skills.length > 0) && (
                                <div className="card-details__keywords">
                                    {stack.length > 0 && (
                                        <div className="card-details__keyword-group">
                                            <h4>{t('card.stack')}</h4>
                                            <div className="card-details__tags">
                                                {stack.map((item, index) => (
                                                    <span key={index} className="card-details__tag">{item}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {skills.length > 0 && (
                                        <div className="card-details__keyword-group">
                                            <h4>{t('card.skills')}</h4>
                                            <div className="card-details__tags">
                                                {skills.map((item, index) => (
                                                    <span key={index} className="card-details__tag">{item}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {content.url && (
                                <a
                                    className="card-details__link"
                                    href={content.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {content.linkLabel || t('card.openProject')} ↗
                                </a>
                            )}
                        </footer>
                    )}

                    <div className="card-details__bottom-rule" aria-hidden="true" />
                </div>
            </article>
        </div>
    );
};

export default CardDetailsOverlay;
