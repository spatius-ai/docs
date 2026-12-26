export const SpectrumLaunchFilm = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="spatius-launch-film not-prose">
      <div className="spatius-launch-film-frame">
        {playing ? (
          <video
            src="/videos/spectrum/spectrum-launch-film.mp4"
            poster="/images/spectrum-launch-poster.jpg"
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label="Spectrum overview launch film"
          />
        ) : (
          <button
            type="button"
            className="spatius-launch-film-poster-btn"
            onClick={() => setPlaying(true)}
            aria-label="Play Spectrum launch film (1 minute 52 seconds, with sound)"
          >
            <img
              src="/images/spectrum-launch-poster.jpg"
              alt="Spectrum Avatar emotions and listening overview"
              loading="lazy"
            />
            <span className="spatius-launch-film-scrim" aria-hidden="true" />
            <span className="spatius-launch-film-play">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
              <span>Watch Spectrum overview</span>
              <span className="spatius-launch-film-duration">1:52 · with audio</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="spatius-launch-film-caption">
        Product overview film highlighting Spectrum scenarios, five official emotions, and automatic listening. Some scenes show concept characters—browse Studio for currently available public Avatars.
      </figcaption>
    </figure>
  );
};
