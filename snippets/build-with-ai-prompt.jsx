export const BuildWithAiPrompt = ({
  title = 'Build with a coding agent',
  subtitle = 'Paste into Cursor, Claude Code, or Codex — reads /llms.txt and /skill.md automatically.',
  prompt = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [siteOrigin, setSiteOrigin] = useState('https://docs.spatius.ai');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location && window.location.origin) {
      setSiteOrigin(window.location.origin);
    }
  }, []);

  const resolvedPrompt = prompt.replaceAll('https://docs.spatius.ai', siteOrigin);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(resolvedPrompt).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  return (
    <div className="spatius-ai-banner not-prose">
      <div className="spatius-ai-banner-row">
        <div className="spatius-ai-banner-copy">
          <div className="spatius-ai-banner-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            </svg>
            <span>{title}</span>
          </div>
          <p className="spatius-ai-banner-sub">{subtitle}</p>
        </div>
        <div className="spatius-ai-banner-actions">
          <button
            type="button"
            className="spatius-ai-btn-ghost"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
          >
            {expanded ? 'Hide' : 'Preview'}
          </button>
          <button type="button" className="spatius-ai-btn-primary" onClick={handleCopy}>
            {copied ? 'Copied' : 'Copy prompt'}
          </button>
        </div>
      </div>
      {expanded && (
        <pre className="spatius-ai-banner-pre"><code>{resolvedPrompt}</code></pre>
      )}
    </div>
  );
};
