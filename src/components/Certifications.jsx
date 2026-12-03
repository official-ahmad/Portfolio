import React, { useCallback, useEffect, useRef, useState } from "react";
import { CERTIFICATIONS } from "../data/certifications";
import "./Certifications.css";

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimeoutRef = useRef(null);
  const modalTriggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeModal = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }

    setIsClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      setSelectedCertificate(null);
      setIsClosing(false);
      closeTimeoutRef.current = null;
      if (modalTriggerRef.current?.isConnected) {
        modalTriggerRef.current.focus();
      }
    }, 220);
  }, []);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = Array.from(
          document.querySelectorAll(
            ".certs-modal-panel button:not([disabled]), .certs-modal-panel a[href]",
          ),
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!focusableElements.includes(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? lastElement : firstElement)?.focus();
        } else if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate, closeModal]);

  useEffect(
    () => () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    },
    [],
  );

  const openModal = (certificate, event) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    modalTriggerRef.current = event.currentTarget;
    setIsClosing(false);
    setSelectedCertificate(certificate);
  };

  return (
    <>
      <section
        id="certifications"
        className="certs-section"
        aria-labelledby="certifications-title"
      >
        <div className="section-title">
          <span className="tag">Certifications</span>
          <h2 id="certifications-title">My Certifications</h2>
        </div>

        <div className="certs-marquee">
          <div
            className={`certs-track${selectedCertificate ? " certs-track--paused" : ""}`}
          >
            {[...CERTIFICATIONS, ...CERTIFICATIONS].map(
              (certificate, index) => {
                const {
                  company,
                  title,
                  year,
                  logo,
                  color,
                  link,
                  image,
                } = certificate;
                const hasImage = Boolean(image);
                const Card = hasImage ? "button" : link ? "a" : "article";
                const detail = [title, year].filter(Boolean).join(" · ");
                const cardProps = hasImage
                  ? {
                      type: "button",
                      onClick: (event) => openModal(certificate, event),
                      "aria-label": `View ${company} certificate${title ? `: ${title}` : ""}`,
                    }
                  : link
                    ? {
                        href: link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": `View ${company} credential${title ? `: ${title}` : ""}`,
                      }
                    : { "aria-label": `${company} certification` };
                const lightLogoBackground =
                  company === "freeCodeCamp" || company === "Ideoversity";

                return (
                  <Card
                    key={`${company}-${index}`}
                    className={`certs-card${link || hasImage ? " certs-card--linked" : ""}${hasImage ? " certs-card--has-image" : ""}`}
                    style={{ "--certs-color": color }}
                    {...cardProps}
                  >
                    <div
                      className={`certs-logo${lightLogoBackground ? " certs-logo--light" : ""}`}
                    >
                      {typeof logo === "string" ? (
                        <img
                          className={
                            company === "Ideoversity"
                              ? "certs-logo-image--ideoversity"
                              : undefined
                          }
                          src={logo}
                          alt={`${company} logo`}
                        />
                      ) : (
                        <span
                          className="certs-logo-mark"
                          role="img"
                          aria-label={`${company} logo`}
                        >
                          {React.createElement(logo, {
                            size: 36,
                            color,
                            "aria-hidden": true,
                            focusable: false,
                          })}
                        </span>
                      )}
                    </div>
                    <span className="certs-company">{company}</span>
                    {detail && <span className="certs-detail">{detail}</span>}
                  </Card>
                );
              },
            )}
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <div
          className={`certs-modal-backdrop${isClosing ? " certs-modal--closing" : ""}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="certs-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certs-modal-title"
          >
            <button
              ref={closeButtonRef}
              className="certs-modal-close"
              type="button"
              aria-label="Close certificate"
              onClick={closeModal}
            >
              ×
            </button>
            <h2 id="certs-modal-title" className="certs-modal-title">
              {selectedCertificate.company}
              {selectedCertificate.title && ` — ${selectedCertificate.title}`}
            </h2>
            <img
              className="certs-modal-image"
              src={selectedCertificate.image}
              alt={`${selectedCertificate.company} ${selectedCertificate.title || "certificate"}`}
              loading="lazy"
            />
            {selectedCertificate.link && (
              <a
                className="certs-modal-link"
                href={selectedCertificate.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open credential
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Certifications;
