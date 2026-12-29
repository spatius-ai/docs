export const SpatiusArchitectureDiagram = () => {
  return (
    <div className="spatius-diagram not-prose" aria-label="Spatius on-device rendering architecture">
      <svg viewBox="0 0 1640 520" role="img">
        <defs>
          <marker id="spatius-arch-arrow" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
        </defs>

        <g className="spatius-audio-visualizer" aria-label="user audio">
          <rect className="spatius-audio-bar" x="74" y="264" width="8" height="54" rx="4" />
          <rect className="spatius-audio-bar" x="92" y="250" width="8" height="82" rx="4" />
          <rect className="spatius-audio-bar" x="110" y="272" width="8" height="38" rx="4" />
          <rect className="spatius-audio-bar" x="128" y="244" width="8" height="94" rx="4" />
          <rect className="spatius-audio-bar" x="146" y="260" width="8" height="62" rx="4" />
        </g>
        <text x="114" y="370" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="28" fontWeight="500">user audio</text>

        <g className="spatius-agent-pipeline">
          <polyline points="178,292 265,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />

          <rect x="275" y="242" width="165" height="100" rx="10" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
          <text x="357" y="306" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">ASR</text>
          <polyline points="446,292 510,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />

          <rect x="520" y="242" width="165" height="100" rx="10" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
          <text x="602" y="306" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">LLM</text>
          <polyline points="690,292 755,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />

          <rect x="765" y="242" width="165" height="100" rx="10" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
          <text x="847" y="306" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">TTS</text>
          <text x="1010" y="232" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">
            <tspan x="1010">Agent</tspan>
            <tspan x="1010" dy="38">Audio</tspan>
          </text>
          <polyline points="938,292 1088,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
        </g>

        <g className="spatius-agent-speech">
          <polyline points="178,292 300,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
          <rect x="310" y="242" width="610" height="100" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
          <text x="615" y="300" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">Speech-to-Speech Model</text>
          <text x="615" y="330" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="22" fontWeight="500">direct realtime voice model</text>
          <text x="1010" y="232" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">
            <tspan x="1010">Agent</tspan>
            <tspan x="1010" dy="38">Audio</tspan>
          </text>
          <polyline points="928,292 1088,292" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
        </g>

        <text x="1245" y="48" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="30" fontWeight="500">Spatius Managed</text>
        <rect className="spatius-diagram-zone" x="1100" y="78" width="300" height="400" rx="18" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="3" />
        <rect x="1137" y="115" width="225" height="120" rx="10" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="1249" y="187" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">
          <tspan x="1249">Motion Server</tspan>
        </text>
        <rect x="1137" y="300" width="225" height="120" rx="10" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="1249" y="360" textAnchor="middle" dominantBaseline="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">AvatarKit SDK</text>
        <polyline points="1238,290 1238,246" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="3" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
        <polyline points="1262,246 1262,290" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="3" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
        <polyline points="1365,360 1488,360" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-arch-arrow)" />
        <text x="1510" y="370" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">
          <tspan x="1510">Avatar</tspan>
        </text>
      </svg>
    </div>
  )
}

export const LiveKitPluginDiagram = () => {
  return (
    <div className="spatius-diagram not-prose" aria-label="LiveKit Agents Integration architecture">
      <svg viewBox="-83 0 1535 800" role="img">
        <defs>
          <marker id="spatius-livekit-rtc" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-livekit)" />
          </marker>
          <marker id="spatius-livekit-ink" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
        </defs>

        <text x="440" y="72" textAnchor="middle" fill="var(--spatius-diagram-red)" fontSize="30" fontWeight="600">Managed by you</text>
        <text x="1000" y="72" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="30" fontWeight="600">Spatius Managed</text>

        <rect x="245" y="118" width="390" height="275" rx="18" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="440" y="148" textAnchor="middle" fill="var(--spatius-diagram-red)" fontSize="21" fontWeight="600">LiveKit Agents Worker</text>
        <rect x="285" y="168" width="310" height="112" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="440" y="204" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="29" fontWeight="500">
          <tspan x="440">AgentSession</tspan>
          <tspan x="440" dy="32" fill="var(--spatius-diagram-muted)" fontSize="21">STT / LLM / TTS</tspan>
          <tspan x="440" dy="27" fill="var(--spatius-diagram-muted)" fontSize="19">VAD / turns / tools</tspan>
        </text>
        <rect x="285" y="302" width="310" height="72" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="440" y="332" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">Spatius Plugin</text>
        <text x="440" y="360" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="19" fontWeight="500">Python or Node.js</text>
        <polyline points="608,338 865,338" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-ink)" />

        <rect x="875" y="118" width="250" height="275" rx="18" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="3" />
        <text x="1000" y="245" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="31" fontWeight="500">
          <tspan x="1000">Motion</tspan>
          <tspan x="1000" dy="44">Server</tspan>
        </text>
        <polyline points="1000,400 1000,442" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-livekit)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-rtc)" />
        <polyline points="440,442 440,405" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-livekit)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-rtc)" />
        <rect x="310" y="452" width="750" height="82" rx="12" fill="var(--spatius-diagram-livekit-surface)" stroke="var(--spatius-diagram-livekit)" strokeWidth="3" />
        <text x="685" y="505" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="32" fontWeight="600">LiveKit room</text>

        <rect x="470" y="570" width="430" height="215" rx="18" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" opacity="0.72" />
        <rect x="500" y="590" width="370" height="78" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="685" y="624" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">Web RTC Adapter</text>
        <text x="685" y="652" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="20" fontWeight="500">LiveKit provider</text>
        <polyline points="665,580 665,548" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-livekit)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-rtc)" />
        <polyline points="705,548 705,580" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-livekit)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-rtc)" />

        <rect x="535" y="705" width="300" height="70" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="685" y="734" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="27" fontWeight="500">AvatarKit SDK</text>
        <text x="685" y="760" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="19" fontWeight="500">client renderer</text>
        <polyline points="685,675 685,696" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-ink)" />

        <g className="spatius-audio-visualizer" aria-label="user audio">
          <rect className="spatius-audio-bar" x="220" y="602" width="8" height="54" rx="4" />
          <rect className="spatius-audio-bar" x="238" y="588" width="8" height="82" rx="4" />
          <rect className="spatius-audio-bar" x="256" y="610" width="8" height="38" rx="4" />
          <rect className="spatius-audio-bar" x="274" y="582" width="8" height="94" rx="4" />
          <rect className="spatius-audio-bar" x="292" y="598" width="8" height="62" rx="4" />
        </g>
        <text x="260" y="696" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="28" fontWeight="500">user audio</text>
        <polyline points="335,630 490,630" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-ink)" />
        <polyline points="847,740 1080,740" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-livekit-ink)" />
        <text x="1102" y="750" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="32" fontWeight="500">Avatar</text>
      </svg>
    </div>
  )
}

export const AgoraConvoAiDiagram = () => {
  return (
    <div className="spatius-diagram spatius-agora-diagram not-prose" aria-label="Agora Convo AI and TEN Framework Integration architecture">
      <svg viewBox="-83 0 1535 800" role="img">
        <defs>
          <marker id="spatius-agora-rtc" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-agora)" />
          </marker>
          <marker id="spatius-agora-ink" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
        </defs>

        <text x="440" y="72" textAnchor="middle" fill="var(--spatius-diagram-agora)" fontSize="30" fontWeight="600">Agent Runtime</text>
        <text x="1000" y="72" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="30" fontWeight="600">Spatius Managed</text>

        <rect x="245" y="118" width="390" height="275" rx="18" fill="var(--spatius-diagram-agora-surface)" stroke="var(--spatius-diagram-agora-stroke)" strokeWidth="3" />
        <text x="440" y="148" textAnchor="middle" fill="var(--spatius-diagram-agora)" fontSize="21" fontWeight="600">Agora Convo AI / TEN</text>
        <rect x="285" y="168" width="310" height="112" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="440" y="204" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="29" fontWeight="500">
          <tspan x="440">Agent pipeline</tspan>
          <tspan x="440" dy="32" fill="var(--spatius-diagram-muted)" fontSize="21">ASR / LLM / TTS</tspan>
          <tspan x="440" dy="27" fill="var(--spatius-diagram-muted)" fontSize="19">turns / tools / audio</tspan>
        </text>
        <rect x="285" y="302" width="310" height="72" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="440" y="332" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">Spatius avatar</text>
        <text x="440" y="360" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="19" fontWeight="500">provider / extension</text>
        <polyline points="608,338 865,338" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-ink)" />

        <rect x="875" y="118" width="250" height="275" rx="18" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="3" />
        <text x="1000" y="245" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="31" fontWeight="500">
          <tspan x="1000">Motion</tspan>
          <tspan x="1000" dy="44">Server</tspan>
        </text>
        <polyline points="1000,400 1000,442" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-agora)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-rtc)" />
        <polyline points="440,442 440,405" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-agora)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-rtc)" />
        <rect x="310" y="452" width="750" height="82" rx="12" fill="var(--spatius-diagram-agora-surface)" stroke="var(--spatius-diagram-agora)" strokeWidth="3" />
        <text x="685" y="505" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="32" fontWeight="600">Agora channel</text>

        <rect x="470" y="570" width="430" height="215" rx="18" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" opacity="0.72" />
        <rect x="500" y="590" width="370" height="78" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="685" y="624" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="30" fontWeight="500">AvatarKit RTC client</text>
        <text x="685" y="652" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="20" fontWeight="500">packaged Agora provider</text>
        <polyline points="665,580 665,548" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-agora)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-rtc)" />
        <polyline points="705,548 705,580" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-agora)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-rtc)" />

        <rect x="535" y="705" width="300" height="70" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="685" y="734" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="27" fontWeight="500">AvatarKit SDK</text>
        <text x="685" y="760" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="19" fontWeight="500">client renderer</text>
        <polyline points="685,675 685,696" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-ink)" />

        <g className="spatius-audio-visualizer" aria-label="user audio">
          <rect className="spatius-audio-bar" x="220" y="602" width="8" height="54" rx="4" />
          <rect className="spatius-audio-bar" x="238" y="588" width="8" height="82" rx="4" />
          <rect className="spatius-audio-bar" x="256" y="610" width="8" height="38" rx="4" />
          <rect className="spatius-audio-bar" x="274" y="582" width="8" height="94" rx="4" />
          <rect className="spatius-audio-bar" x="292" y="598" width="8" height="62" rx="4" />
        </g>
        <text x="260" y="696" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="28" fontWeight="500">user audio</text>
        <polyline points="335,630 490,630" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-ink)" />
        <polyline points="847,740 1080,740" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-agora-ink)" />
        <text x="1102" y="750" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="32" fontWeight="500">Avatar</text>
      </svg>
    </div>
  )
}

export const AudioSendTimingDiagram = () => {
  return (
    <div className="spatius-diagram spatius-audio-timing-diagram not-prose" aria-label="Comparison of generated audio and paced audio for client playback buffering">
      <svg viewBox="0 0 980 980" role="img">
        <defs>
          <marker id="spatius-audio-timing-good" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
          <marker id="spatius-audio-timing-bad" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="4.5" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-warning)" />
          </marker>
        </defs>

        <text x="305" y="54" textAnchor="middle" fill="var(--spatius-diagram-red)" fontSize="24" fontWeight="600">Generated Audio Path</text>
        <text x="770" y="54" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="24" fontWeight="600">Inference + Playback</text>

        <rect x="40" y="100" width="530" height="340" rx="18" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="305" y="136" textAnchor="middle" fill="var(--spatius-diagram-red)" fontSize="18" fontWeight="600">Works: send new TTS chunks immediately</text>

        <rect x="80" y="180" width="170" height="102" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="165" y="222" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">TTS</text>
        <text x="165" y="254" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="18" fontWeight="500">new chunks</text>

        <rect x="360" y="180" width="170" height="102" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="445" y="220" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="25" fontWeight="500">SDK send</text>
        <text x="445" y="252" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="18" fontWeight="500">immediate</text>

        <polyline points="262,231 348,231" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-audio-timing-good)" />

        <text x="85" y="334" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="600">generation time</text>
        <line x1="85" y1="360" x2="525" y2="360" stroke="var(--spatius-diagram-stroke)" strokeWidth="4" strokeLinecap="round" />
        <g className="spatius-timing-fast-chunks">
          <rect x="255" y="336" width="48" height="48" rx="8" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
          <text x="279" y="367" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">1</text>
          <rect x="318" y="336" width="48" height="48" rx="8" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
          <text x="342" y="367" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">2</text>
          <rect x="381" y="336" width="48" height="48" rx="8" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
          <text x="405" y="367" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">3</text>
        </g>
        <text x="305" y="416" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="500">chunks arrive ahead of playback</text>

        <rect x="620" y="100" width="300" height="340" rx="18" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="3" />
        <rect x="670" y="158" width="200" height="120" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-brand)" strokeWidth="3" />
        <text x="770" y="203" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">
          <tspan x="770">Motion</tspan>
          <tspan x="770" dy="36">Server</tspan>
        </text>
        <g className="spatius-timing-window-pulse">
          <rect x="682" y="318" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
          <rect x="744" y="318" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
          <rect x="806" y="318" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" />
        </g>
        <text x="770" y="396" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="500">buffer stays ahead</text>

        <polyline points="540,231 658,231" className="spatius-diagram-flow" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-audio-timing-good)" />
        <circle className="spatius-timing-packet spatius-timing-packet-good" cx="550" cy="231" r="9" fill="var(--spatius-diagram-brand)" />
        <circle className="spatius-timing-packet spatius-timing-packet-good spatius-timing-delay-1" cx="550" cy="231" r="9" fill="var(--spatius-diagram-brand)" />
        <circle className="spatius-timing-packet spatius-timing-packet-good spatius-timing-delay-2" cx="550" cy="231" r="9" fill="var(--spatius-diagram-brand)" />
        <text x="600" y="207" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="600">fast</text>

        <text x="305" y="526" textAnchor="middle" fill="var(--spatius-diagram-warning)" fontSize="24" fontWeight="600">Paced Audio Path</text>
        <text x="770" y="526" textAnchor="middle" fill="var(--spatius-diagram-warning)" fontSize="24" fontWeight="600">Playback Buffer</text>

        <rect x="40" y="570" width="530" height="340" rx="18" fill="var(--spatius-diagram-warning-surface)" stroke="var(--spatius-diagram-warning-stroke)" strokeWidth="3" />
        <text x="305" y="606" textAnchor="middle" fill="var(--spatius-diagram-warning)" fontSize="18" fontWeight="600">Avoid: send 1x playback-speed output</text>

        <rect x="80" y="650" width="170" height="102" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="165" y="690" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="24" fontWeight="500">Paced audio</text>
        <text x="165" y="722" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="18" fontWeight="500">already heard</text>

        <rect x="360" y="650" width="170" height="102" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-stroke)" strokeWidth="3" />
        <text x="445" y="690" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="25" fontWeight="500">Decode</text>
        <text x="445" y="722" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="18" fontWeight="500">paced at 1x</text>

        <polyline points="262,701 348,701" className="spatius-diagram-flow spatius-timing-flow-bad" fill="none" stroke="var(--spatius-diagram-warning)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-audio-timing-bad)" />

        <text x="85" y="804" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="600">playback time</text>
        <line x1="85" y1="830" x2="525" y2="830" stroke="var(--spatius-diagram-stroke)" strokeWidth="4" strokeLinecap="round" />
        <g className="spatius-timing-slow-chunks">
          <rect x="225" y="806" width="48" height="48" rx="8" fill="var(--spatius-diagram-warning-surface)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
          <text x="249" y="837" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">1</text>
          <rect x="347" y="806" width="48" height="48" rx="8" fill="var(--spatius-diagram-warning-surface)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
          <text x="371" y="837" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">2</text>
          <rect x="469" y="806" width="48" height="48" rx="8" fill="var(--spatius-diagram-warning-surface)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
          <text x="493" y="837" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="700">3</text>
        </g>
        <text x="305" y="886" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="500">chunks arrive only when listeners hear them</text>

        <rect x="620" y="570" width="300" height="340" rx="18" fill="var(--spatius-diagram-warning-surface)" stroke="var(--spatius-diagram-warning)" strokeWidth="3" />
        <rect x="670" y="625" width="200" height="118" rx="12" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-warning)" strokeWidth="3" />
        <text x="770" y="670" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="28" fontWeight="500">
          <tspan x="770">Motion</tspan>
          <tspan x="770" dy="36">Server</tspan>
        </text>
        <text x="770" y="772" textAnchor="middle" fill="var(--spatius-diagram-warning)" fontSize="20" fontWeight="700">motion returned</text>
        <text x="770" y="884" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="18" fontWeight="500">playback can stall</text>

        <polyline points="540,701 658,701" className="spatius-diagram-flow spatius-timing-flow-bad" fill="none" stroke="var(--spatius-diagram-warning)" strokeWidth="4" strokeLinecap="round" markerEnd="url(#spatius-audio-timing-bad)" />
        <circle className="spatius-timing-packet spatius-timing-packet-bad" cx="550" cy="701" r="9" fill="var(--spatius-diagram-warning)" />
        <text x="600" y="677" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="600">1x</text>

        <g className="spatius-timing-window-pulse">
          <rect x="682" y="802" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
          <rect x="744" y="802" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
          <rect x="806" y="802" width="52" height="46" rx="8" fill="var(--spatius-diagram-node)" stroke="var(--spatius-diagram-warning)" strokeWidth="2.5" />
        </g>
        <g className="spatius-timing-blocker">
          <line x1="742" y1="795" x2="798" y2="855" stroke="var(--spatius-diagram-warning)" strokeWidth="8" strokeLinecap="round" />
          <line x1="798" y1="795" x2="742" y2="855" stroke="var(--spatius-diagram-warning)" strokeWidth="8" strokeLinecap="round" />
        </g>

      </svg>
    </div>
  )
}
export const OverallFlowDiagram = () => {
  return (
    <div className="spatius-diagram not-prose" aria-label="Spatius hybrid cloud-to-device rendering architecture">
      <svg viewBox="0 0 1340 360" role="img">
        <defs>
          <marker id="spatius-of-arrow" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
          <marker id="spatius-of-brand" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-brand)" />
          </marker>
        </defs>

        {/* Left: Speech source (20..286) */}
        <text x="153" y="34" textAnchor="middle" fill="var(--spatius-diagram-green)" fontSize="17" fontWeight="600">1. Speech &amp; Logic</text>
        <rect x="20" y="50" width="266" height="278" rx="16" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-green)" strokeWidth="2" />
        <rect x="40" y="84" width="226" height="90" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="153" y="122" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="19" fontWeight="600">Hosted Persona</text>
        <text x="153" y="148" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="500">Spatius runs STT · LLM · TTS</text>

        <text x="153" y="198" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13" fontWeight="600">OR</text>

        <rect x="40" y="212" width="226" height="90" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="153" y="250" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="19" fontWeight="600">Your Voice Agent</text>
        <text x="153" y="276" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="500">LiveKit · Agora · App Audio</text>

        {/* Arrow 1 -> 2 (generous gap 286..424 = 138px) */}
        <path d="M 288 188 L 414 188" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#spatius-of-arrow)" />
        <text x="355" y="170" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="13.5" fontWeight="600">speech audio</text>
        <text x="355" y="211" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="12.5" fontWeight="500">+ emotions</text>

        {/* Middle: Spatius Cloud (424..744) */}
        <text x="584" y="34" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="17" fontWeight="600">2. Spatius Cloud</text>
        <rect className="spatius-diagram-zone" x="424" y="50" width="320" height="278" rx="16" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2" />

        <rect x="452" y="88" width="264" height="106" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.2" />
        <text x="584" y="132" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="20" fontWeight="600">Motion Server</text>
        <text x="584" y="159" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="500">Generates motion data (~10–15 KB/s)</text>

        <rect x="452" y="220" width="264" height="82" rx="12" fill="var(--spatius-diagram-livekit-surface)" stroke="var(--spatius-diagram-livekit)" strokeWidth="2" />
        <text x="584" y="254" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="17" fontWeight="600">RTC Room / Channel</text>
        <text x="584" y="278" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="12.5" fontWeight="500">LiveKit · Agora (or Direct WS for Prism)</text>

        <path d="M 584 194 L 584 216" fill="none" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#spatius-of-brand)" />

        {/* Arrow 2 -> 3 (generous gap 744..892 = 148px) */}
        <path d="M 746 260 L 882 260" fill="none" stroke="var(--spatius-diagram-brand)" strokeWidth="2.8" strokeLinecap="round" markerEnd="url(#spatius-of-brand)" />
        <text x="818" y="241" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="13.5" fontWeight="600">synced audio</text>
        <text x="818" y="283" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="13.5" fontWeight="600">+ motion data</text>

        {/* Right: User's Device (892..1320) */}
        <text x="1106" y="34" textAnchor="middle" fill="var(--spatius-diagram-green)" fontSize="17" fontWeight="600">3. User&apos;s Device (Local Render)</text>
        <rect x="892" y="50" width="428" height="278" rx="16" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-green)" strokeWidth="2" />

        <rect x="918" y="198" width="204" height="106" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.2" />
        <text x="1020" y="238" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="19" fontWeight="600">AvatarKit SDK</text>
        <text x="1020" y="264" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="500">3D Gaussian renderer</text>
        <text x="1020" y="284" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="500">Web · iOS · Android</text>

        <rect x="1152" y="88" width="144" height="92" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="1224" y="128" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="600">Your App UI</text>
        <text x="1224" y="154" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13" fontWeight="500">Live Avatar &amp; events</text>

        <rect x="918" y="88" width="204" height="82" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="1020" y="122" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="17" fontWeight="600">Hosted Call UI</text>
        <text x="1020" y="146" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13" fontWeight="500">Zero-SDK Persona iframe</text>

        <path d="M 1122 244 L 1224 244 L 1224 186" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="2.4" strokeLinecap="round" markerEnd="url(#spatius-of-arrow)" />
        <text x="1224" y="270" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13" fontWeight="500">canvas + callbacks</text>

        <path d="M 1020 198 L 1020 174" fill="none" stroke="var(--spatius-diagram-muted)" strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#spatius-of-arrow)" />
      </svg>
    </div>
  )
}

export const LifecycleFlowDiagram = () => {
  const steps = [
    { n: '1', title: 'Initialize', sub: 'Configure AvatarKit once', x: 40, y: 32 },
    { n: '2', title: 'Load', sub: 'Download & cache avatar', x: 430, y: 32 },
    { n: '3', title: 'Render', sub: 'Mount view · wait first frame', x: 820, y: 32, accent: true },
    { n: '4', title: 'Connect', sub: 'Start or join data path', x: 40, y: 204 },
    { n: '5', title: 'Interact', sub: 'Play, pause, interrupt', x: 430, y: 204 },
    { n: '6', title: 'Cleanup', sub: 'Close & dispose resources', x: 820, y: 204 },
  ]
  return (
    <div className="spatius-diagram not-prose" aria-label="AvatarKit client lifecycle: Initialize, Load, Render, Connect, Interact, Cleanup">
      <svg viewBox="0 0 1200 344" role="img">
        <defs>
          <marker id="spatius-lc-arrow" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
          <marker id="spatius-lc-brand" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-brand)" />
          </marker>
        </defs>

        <line x1="380" y1="88" x2="420" y2="88" stroke="var(--spatius-diagram-ink)" strokeWidth="2.5" markerEnd="url(#spatius-lc-arrow)" />
        <line x1="770" y1="88" x2="810" y2="88" stroke="var(--spatius-diagram-ink)" strokeWidth="2.5" markerEnd="url(#spatius-lc-arrow)" />
        <path d="M 990 144 L 990 174 L 210 174 L 210 194" fill="none" stroke="var(--spatius-diagram-brand)" strokeWidth="2.5" strokeDasharray="6 5" markerEnd="url(#spatius-lc-brand)" />
        <line x1="380" y1="260" x2="420" y2="260" stroke="var(--spatius-diagram-ink)" strokeWidth="2.5" markerEnd="url(#spatius-lc-arrow)" />
        <line x1="770" y1="260" x2="810" y2="260" stroke="var(--spatius-diagram-ink)" strokeWidth="2.5" markerEnd="url(#spatius-lc-arrow)" />

        {steps.map((s) => (
          <g key={s.n}>
            <rect
              x={s.x}
              y={s.y}
              width="340"
              height="112"
              rx="14"
              fill={s.accent ? 'var(--spatius-diagram-managed)' : 'var(--spatius-diagram-box)'}
              stroke={s.accent ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-stroke)'}
              strokeWidth={s.accent ? '2.4' : '2'}
            />
            <circle cx={s.x + 34} cy={s.y + 42} r="16" fill="var(--spatius-diagram-brand)" />
            <text x={s.x + 34} y={s.y + 48} textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">{s.n}</text>
            <text x={s.x + 64} y={s.y + 49} textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="22" fontWeight="650">{s.title}</text>
            <text x={s.x + 64} y={s.y + 82} textAnchor="start" fill={s.accent ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-muted)'} fontSize="15.5" fontWeight="500">{s.sub}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export const SessionTokenFlowDiagram = () => {
  const lanes = [
    { x: 115, title: 'Client', sub: 'Your app', brand: false },
    { x: 355, title: 'Your Backend', sub: 'Holds API Key', brand: false },
    { x: 600, title: 'Console API', sub: 'Spatius', brand: true },
    { x: 845, title: 'AvatarKit', sub: 'Client SDK', brand: true },
    { x: 1085, title: 'Motion Server', sub: 'Spatius', brand: true },
  ]
  const msgs = [
    { y: 146, x1: 115, x2: 355, label: '1. Authentication request', dash: false },
    { y: 204, x1: 355, x2: 600, label: '2. POST /session-tokens (X-API-Key + expireAt)', dash: false },
    { y: 262, x1: 600, x2: 355, label: '3. Session Token', dash: true },
    { y: 318, x1: 355, x2: 115, label: '4. Return Session Token', dash: true },
    { y: 376, x1: 115, x2: 845, label: '5. setSessionToken() + controller.start()', dash: false },
    { y: 434, x1: 845, x2: 1085, label: '6. Open WebSocket (Session Token)', dash: false, brand: true },
  ]
  return (
    <div className="spatius-diagram not-prose" aria-label="Direct Mode Session Token sequence diagram">
      <svg viewBox="0 0 1200 548" role="img">
        <defs>
          <marker id="spatius-st-arrow" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
          <marker id="spatius-st-brand" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-brand)" />
          </marker>
        </defs>

        {lanes.map((l) => (
          <g key={l.title}>
            <line x1={l.x} y1="92" x2={l.x} y2="466" stroke="var(--spatius-diagram-stroke)" strokeWidth="1.8" strokeDasharray="5 5" />
            <rect
              x={l.x - 95}
              y="24"
              width="190"
              height="68"
              rx="12"
              fill={l.brand ? 'var(--spatius-diagram-managed)' : 'var(--spatius-diagram-box)'}
              stroke={l.brand ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-stroke)'}
              strokeWidth="2"
            />
            <text x={l.x} y="54" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="650">{l.title}</text>
            <text x={l.x} y="76" textAnchor="middle" fill={l.brand ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-muted)'} fontSize="13.5" fontWeight="500">{l.sub}</text>
          </g>
        ))}

        {msgs.map((m) => {
          const mid = (m.x1 + m.x2) / 2
          const endX = m.x2 > m.x1 ? m.x2 - 8 : m.x2 + 8
          return (
            <g key={m.label}>
              <line
                x1={m.x1}
                y1={m.y}
                x2={endX}
                y2={m.y}
                stroke={m.brand ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-ink)'}
                strokeWidth="2.3"
                strokeDasharray={m.dash ? '6 5' : undefined}
                markerEnd={m.brand ? 'url(#spatius-st-brand)' : 'url(#spatius-st-arrow)'}
              />
              <text x={mid} y={m.y - 10} textAnchor="middle" fill={m.brand ? 'var(--spatius-diagram-brand)' : 'var(--spatius-diagram-ink)'} fontSize="14.5" fontWeight="600">{m.label}</text>
            </g>
          )
        })}

        <rect x="650" y="476" width="520" height="48" rx="10" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="1.6" />
        <text x="910" y="505" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="14.5" fontWeight="550">Expiry rejects new connections; active sessions stay open</text>
      </svg>
    </div>
  )
}

export const AvatarBackgroundLayersDiagram = () => {
  return (
    <div className="spatius-diagram not-prose" aria-label="Avatar background two-layer stage composition">
      <svg viewBox="0 0 1200 320" role="img">
        <rect x="44" y="28" width="1112" height="264" rx="18" fill="none" stroke="var(--spatius-diagram-stroke)" strokeWidth="2.2" strokeDasharray="8 6" />
        <text x="72" y="62" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="17" fontWeight="600">Display window (clips overflow for square, portrait, or custom aspect ratios)</text>

        <rect x="96" y="84" width="1008" height="182" rx="14" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.2" />
        <text x="124" y="118" textAnchor="start" fill="var(--spatius-diagram-brand)" fontSize="18" fontWeight="650">16:9 Stage (shared coordinate system — scale and pan both layers together)</text>

        <rect x="132" y="138" width="440" height="104" rx="12" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-green)" strokeWidth="2" />
        <text x="352" y="182" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="20" fontWeight="650">Layer 1 · Background image</text>
        <text x="352" y="212" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="15.5" fontWeight="500">16:9 asset downloaded from Studio</text>

        <text x="600" y="198" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="28" fontWeight="700">+</text>

        <rect x="628" y="138" width="440" height="104" rx="12" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2" />
        <text x="848" y="182" textAnchor="middle" fill="var(--spatius-diagram-ink)" fontSize="20" fontWeight="650">Layer 2 · Transparent Avatar view</text>
        <text x="848" y="212" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="15.5" fontWeight="500">AvatarKit view rendered directly above</text>
      </svg>
    </div>
  )
}
export const PersonaArchitectureDiagram = () => {
  return (
    <div className="spatius-diagram not-prose" aria-label="Persona architecture: Avatar, Intelligence, and Background published to hosted web channels or reused via Avatar ID">
      <svg viewBox="0 0 1200 350" role="img">
        <defs>
          <marker id="spatius-pa-arrow" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-ink)" />
          </marker>
          <marker id="spatius-pa-brand" viewBox="0 0 12 10" refX="10.5" refY="5" markerWidth="5.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0L12 5L0 10Z" fill="var(--spatius-diagram-brand)" />
          </marker>
        </defs>

        <text x="270" y="36" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="18" fontWeight="650">Persona in Studio (psn_...)</text>
        <rect className="spatius-diagram-zone" x="36" y="54" width="468" height="262" rx="16" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2.2" />

        <rect x="64" y="78" width="412" height="64" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="88" y="106" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="650">1. Avatar</text>
        <text x="88" y="128" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="14" fontWeight="500">Reusable face, framing &amp; expression (Avatar ID · UUID)</text>

        <rect x="64" y="156" width="412" height="64" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-brand)" strokeWidth="2" />
        <text x="88" y="184" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="650">2. Intelligence (optional)</text>
        <text x="88" y="206" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="14" fontWeight="500">Instructions, voice/cloning, 40k-char context &amp; chat history</text>

        <rect x="64" y="234" width="412" height="64" rx="12" fill="var(--spatius-diagram-box)" stroke="var(--spatius-diagram-stroke)" strokeWidth="2" />
        <text x="88" y="262" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="18" fontWeight="650">3. Background</text>
        <text x="88" y="284" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="14" fontWeight="500">Scene behind the Avatar (stored per Persona)</text>

        <text x="900" y="36" textAnchor="middle" fill="var(--spatius-diagram-green)" fontSize="18" fontWeight="650">Publish &amp; integrate</text>

        <rect x="636" y="58" width="528" height="114" rx="14" fill="var(--spatius-diagram-managed)" stroke="var(--spatius-diagram-brand)" strokeWidth="2" />
        <text x="664" y="92" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="19" fontWeight="650">Hosted web channels (Persona ID · no SDK)</text>
        <text x="664" y="122" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="15" fontWeight="500">• Share link (/p/...) &amp; QR code — zero code</text>
        <text x="664" y="148" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="15" fontWeight="500">• Website iframe (/embed/...) — Allowed websites &amp; mic allow</text>

        <rect x="636" y="198" width="528" height="114" rx="14" fill="var(--spatius-diagram-owned)" stroke="var(--spatius-diagram-green)" strokeWidth="2" />
        <text x="664" y="232" textAnchor="start" fill="var(--spatius-diagram-ink)" fontSize="19" fontWeight="650">Reuse the same face with your own agent</text>
        <text x="664" y="262" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="15" fontWeight="500">• Pass its Avatar ID (UUID) to LiveKit, Agora, Direct, or Video API</text>
        <text x="664" y="288" textAnchor="start" fill="var(--spatius-diagram-muted)" fontSize="15" fontWeight="500">• Original Avatar ID stays compatible across apps</text>

        <path d="M 504 115 L 626 115" fill="none" stroke="var(--spatius-diagram-brand)" strokeWidth="2.8" strokeLinecap="round" markerEnd="url(#spatius-pa-brand)" />
        <text x="566" y="102" textAnchor="middle" fill="var(--spatius-diagram-brand)" fontSize="14" fontWeight="650">Publish</text>

        <path d="M 504 255 L 626 255" fill="none" stroke="var(--spatius-diagram-ink)" strokeWidth="2.2" strokeDasharray="6 5" markerEnd="url(#spatius-pa-arrow)" />
        <text x="566" y="242" textAnchor="middle" fill="var(--spatius-diagram-muted)" fontSize="13.5" fontWeight="600">Avatar ID</text>
      </svg>
    </div>
  )
}
