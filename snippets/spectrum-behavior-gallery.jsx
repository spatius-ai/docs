export const SpectrumBehaviorGallery = () => {
  const demos = [
    {
      id: 'neutral',
      group: 'Emotions',
      label: 'neutral',
      title: 'Neutral',
      description: 'Calm, balanced default expression for general questions and steady pacing.',
      scope: 'Always enabled (default fallback)',
      bestFor: 'General Q&A, baseline replies',
      video: '/videos/spectrum/spectrum-neutral.mp4',
    },
    {
      id: 'happy',
      group: 'Emotions',
      label: 'happy',
      title: 'Happy',
      description: 'Warm, upbeat expression with a natural smile for welcomes and positive news.',
      scope: 'Studio toggle · Server SDK begin_reply()',
      bestFor: 'Greetings, confirmations, celebrations',
      video: '/videos/spectrum/spectrum-happy.mp4',
    },
    {
      id: 'sad',
      group: 'Emotions',
      label: 'sad',
      title: 'Sad',
      description: 'Soft, empathetic expression for apologies, setbacks, or sensitive topics.',
      scope: 'Studio toggle · Server SDK begin_reply()',
      bestFor: 'Apologies, empathetic support',
      video: '/videos/spectrum/spectrum-sad.mp4',
    },
    {
      id: 'anger',
      group: 'Emotions',
      label: 'anger',
      title: 'Angry',
      description: 'Firm, intense expression for dramatic storytelling, roleplay, or high-stakes warnings.',
      scope: 'Studio toggle · Server SDK begin_reply()',
      bestFor: 'Roleplay, character scenarios',
      video: '/videos/spectrum/spectrum-angry.mp4',
    },
    {
      id: 'surprise',
      group: 'Emotions',
      label: 'surprise',
      title: 'Surprised',
      description: 'Lifted brows and alert reaction for unexpected updates or playful reveals.',
      scope: 'Studio toggle · Server SDK begin_reply()',
      bestFor: 'Unexpected news, interactive demos',
      video: '/videos/spectrum/spectrum-surprised.mp4',
    },
    {
      id: 'listening-nod',
      group: 'Listening & Idle',
      label: 'listening · nod',
      title: 'Acknowledging nod',
      description: 'Gentle confirming nods while the visitor speaks so the conversation feels responsive.',
      scope: 'Automatic during visitor voice input (silent turns)',
      bestFor: 'While visitor is speaking',
      video: '/videos/spectrum/spectrum-listening-nod.mp4',
    },
    {
      id: 'listening-attentive',
      group: 'Listening & Idle',
      label: 'listening · attentive',
      title: 'Attentive listening',
      description: 'Focused, steady gaze without excessive smiling for serious or detailed questions.',
      scope: 'Automatic during visitor voice input (silent turns)',
      bestFor: 'While visitor is speaking',
      video: '/videos/spectrum/spectrum-listening-attentive.mp4',
    },
    {
      id: 'idle-smile',
      group: 'Listening & Idle',
      label: 'idle · natural breath',
      title: 'Natural idle presence',
      description: 'Subtle breathing, blinks, and soft micro-expressions between spoken turns.',
      scope: 'Automatic whenever the Avatar is idle',
      bestFor: 'Between turns and wait states',
      video: '/videos/spectrum/spectrum-idle.mp4',
    },
  ];

  const [activeId, setActiveId] = useState('happy');
  const active = demos.find((item) => item.id === activeId) || demos[0];

  const handleSelect = (id) => {
    setActiveId(id);
    if (typeof document !== 'undefined') {
      const stage = document.getElementById('spatius-behavior-stage');
      if (stage && stage.getBoundingClientRect().top < 88) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="spatius-behavior-gallery not-prose">
      <div id="spatius-behavior-stage" className="spatius-behavior-stage" style={{ scrollMarginTop: '96px' }}>
        <div className="spatius-behavior-player">
          <video
            key={active.video}
            src={active.video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              const playPromise = e.currentTarget.play();
              if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => {});
              }
            }}
            aria-label={`Spectrum ${active.title} example`}
          />
        </div>
        <div className="spatius-behavior-meta">
          <div className="spatius-behavior-pill-row">
            <span className="spatius-behavior-group-tag">{active.group}</span>
            <code className="spatius-behavior-code">{active.label}</code>
          </div>
          <div className="spatius-behavior-title">{active.title}</div>
          <p className="spatius-behavior-desc">{active.description}</p>
          <dl className="spatius-behavior-facts">
            <div>
              <dt>How it triggers</dt>
              <dd>{active.scope}</dd>
            </div>
            <div>
              <dt>Best used for</dt>
              <dd>{active.bestFor}</dd>
            </div>
          </dl>
          <p className="spatius-behavior-caption">
            Silent looping preview rendered live with a public Spectrum Avatar on Web SDK 2.x.
          </p>
        </div>
      </div>

      <div className="spatius-behavior-table-wrap">
        <table className="spatius-behavior-table">
          <thead>
            <tr>
              <th>Runtime label &amp; preview</th>
              <th>Visual behavior</th>
              <th>Trigger &amp; scope</th>
            </tr>
          </thead>
          <tbody>
            {[
              { group: 'Emotions', heading: 'Speaking emotions · Selectable per reply (5)' },
              { group: 'Listening & Idle', heading: 'Listening & idle · Automatic when not speaking' },
            ].map((section) => [
              <tr key={`group-${section.group}`} className="spatius-behavior-group-row">
                <td colSpan={3}>{section.heading}</td>
              </tr>,
              ...demos
                .filter((item) => item.group === section.group)
                .map((item) => {
                  const isSelected = item.id === active.id;
                  return (
                    <tr key={item.id} className={isSelected ? 'is-active' : ''}>
                      <td>
                        <div className="spatius-behavior-label-cell">
                          <code>{item.label}</code>
                          <button
                            type="button"
                            className={`spatius-eye-btn ${isSelected ? 'is-active' : ''}`}
                            onClick={() => handleSelect(item.id)}
                            aria-pressed={isSelected}
                            aria-label={`Watch example of ${item.label}`}
                            title={`Watch example of ${item.label}`}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                            <span>{isSelected ? 'Playing' : 'Preview'}</span>
                          </button>
                        </div>
                      </td>
                      <td>{item.description}</td>
                      <td>{item.scope}</td>
                    </tr>
                  );
                }),
            ])}
          </tbody>
        </table>
      </div>
    </div>
  );
};
