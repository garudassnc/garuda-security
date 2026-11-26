import { useState } from "react";
import { VIDEO } from "../data/constants";
import "./VideoSection.css";

export default function VideoSection() {
  const [videoRequested, setVideoRequested] = useState(false);
  const [posterAvailable, setPosterAvailable] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section id="video" className="video-section">
      <div className="video-section-inner">
        <div className="text-center video-section-heading">
          <div className="section-label reveal justify-center" style={{ fontSize: 16 }}>
            Company Introduction
          </div>
          <h2 className="reveal font-serif-garuda font-bold">
            Our <span className="gold-text">Clients</span>
          </h2>
          <p className="reveal video-section-subtitle">
            Discover the people, purpose, and protection behind Garuda.
          </p>
        </div>

        <div className="video-frame reveal">
          {videoFailed ? (
            <div className="video-fallback" role="alert">
              <span className="video-fallback-icon" aria-hidden="true">!</span>
              <p>
                This video is unavailable right now. Please check back later.
              </p>
            </div>
          ) : videoRequested ? (
            <video
              aria-label={VIDEO.title}
              title={VIDEO.title}
              controls
              autoPlay
              preload="none"
              playsInline
              poster={posterAvailable ? VIDEO.poster : undefined}
              onError={() => setVideoFailed(true)}
            >
              <source src={VIDEO.src} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          ) : (
            <button
              type="button"
              className="video-facade"
              aria-label={`Play ${VIDEO.title}`}
              onClick={() => setVideoRequested(true)}
            >
              {posterAvailable ? (
                <img
                  src={VIDEO.poster}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  onError={() => setPosterAvailable(false)}
                />
              ) : (
                <span className="video-poster-placeholder" aria-hidden="true">
                  Garuda Security Services
                </span>
              )}
              <span className="video-play-button" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l10-6.5z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
