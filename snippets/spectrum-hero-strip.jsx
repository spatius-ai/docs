export const SpectrumHeroStrip = () => {
  const groups = [
    {
      key: 'speaking',
      label: 'Speaking emotions',
      items: [
        { id: 'neutral', label: 'Neutral', caption: 'Calm, balanced default expression for general questions', video: '/videos/spectrum/spectrum-neutral.mp4' },
        { id: 'happy', label: 'Happy', caption: 'Warm smile for greetings & positive replies', video: '/videos/spectrum/spectrum-happy.mp4' },
        { id: 'sad', label: 'Sad', caption: 'Empathetic expression for apologies & support', video: '/videos/spectrum/spectrum-sad.mp4' },
        { id: 'anger', label: 'Angry', caption: 'Firm, intense expression for dramatic or high-stakes replies', video: '/videos/spectrum/spectrum-angry.mp4' },
        { id: 'surprise', label: 'Surprised', caption: 'Alert, expressive reaction for unexpected updates', video: '/videos/spectrum/spectrum-surprised.mp4' },
      ],
    },
    {
      key: 'auto',
      label: 'Auto · Listening & idle',
      items: [
        { id: 'listening', label: 'Listening', caption: 'Automatic attentive nods while the user speaks', video: '/videos/spectrum/spectrum-listening-nod.mp4' },
        { id: 'idle', label: 'Natural idle', caption: 'Subtle breathing & micro-expressions between turns', video: '/videos/spectrum/spectrum-idle.mp4' },
      ],
    },
  ];

  const allClips = groups.flatMap((g) => g.items.map((item) => ({ ...item, groupKey: g.key })));
  const [activeId, setActiveId] = useState('happy');
  const active = allClips.find((c) => c.id === activeId) || allClips[0];

  return (
    <div className="spatius-hero-strip not-prose">
      <div className="spatius-hero-video-wrap">
        <video
          key={active.video}
          src={active.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={(e) => {
            const p = e.currentTarget.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          }}
          aria-label={`Spectrum Avatar preview — ${active.label}`}
        />
      </div>
      <div className="spatius-hero-body">
        <span className="spatius-hero-badge">Spectrum · Next-gen Avatar</span>
        <div className="spatius-hero-headline">Lifelike 3D avatars rendered on the user&apos;s device</div>
        <p className="spatius-hero-sub">{active.caption}</p>
        <div className="spatius-hero-groups" role="tablist" aria-label="Spectrum speaking emotions and automatic presence previews">
          {groups.map((group) => (
            <div key={group.key} className={`spatius-hero-group is-${group.key}`}>
              <span className="spatius-hero-group-label">{group.label}</span>
              <div className="spatius-hero-pills">
                {group.items.map((clip) => {
                  const isSelected = clip.id === active.id;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`spatius-hero-pill is-${group.key} ${isSelected ? 'is-active' : ''}`}
                      onClick={() => setActiveId(clip.id)}
                    >
                      {clip.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
