import { useState } from 'react';
import { DesignVariation } from '../types';

interface Props { variations: DesignVariation[] }

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // silent fail
    }
  };

  return (
    <button
      onClick={handleCopy}
      title="Copy CSS"
      style={{
        padding: '4px 10px', borderRadius: 5, border: '1px solid var(--border)',
        background: copied ? 'var(--accent-dim)' : 'var(--s3)',
        color: copied ? 'var(--accent)' : 'var(--muted)',
        fontSize: 11, cursor: 'pointer', transition: 'all .2s',
      }}
    >
      {copied ? '✓ Copied' : 'Copy CSS'}
    </button>
  );
}

function VariationCard({ v }: { v: DesignVariation }) {
  const [expanded, setExpanded] = useState(false);

  // Build inline CSS background
  const bgStyle: React.CSSProperties = {};
  if (v.css.background)        bgStyle.background        = v.css.background;
  if (v.css.backgroundColor)   bgStyle.backgroundColor   = v.css.backgroundColor;
  if (v.css.backgroundImage)   bgStyle.backgroundImage   = v.css.backgroundImage;
  if (v.css.backgroundSize)    bgStyle.backgroundSize    = v.css.backgroundSize;
  if (v.css.backgroundPosition) bgStyle.backgroundPosition = v.css.backgroundPosition;

  // Stringify CSS for copy
  const cssText = Object.entries(v.css)
    .map(([k, val]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${val};`)
    .join('\n');

  return (
    <div className="fade-up" style={{
      background: 'var(--s2)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Preview */}
      <div
        style={{
          height: 160, ...bgStyle,
          position: 'relative', cursor: 'pointer',
        }}
        onClick={() => setExpanded(x => !x)}
      >
        {/* Overlay on hover indication */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, #0008 0%, transparent 50%)',
          display: 'flex', alignItems: 'flex-end',
          padding: '10px 12px',
          pointerEvents: 'none',
        }}>
          <span style={{ color: '#fff', fontSize: 11, fontWeight: 600, textShadow: '0 1px 4px #000a' }}>
            {expanded ? '▲ Hide CSS' : '▼ View CSS'}
          </span>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: '12px 14px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>{v.name}</div>
            <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 2 }}>{v.description}</div>
          </div>
          <CopyButton text={cssText} />
        </div>

        {/* Palette chips */}
        {v.palette.length > 0 && (
          <div style={{ display: 'flex', gap: 5, marginTop: 10, flexWrap: 'wrap' }}>
            {v.palette.map((c, i) => (
              <div key={i} title={c} style={{
                width: 18, height: 18, borderRadius: 4,
                background: c, border: '1px solid #fff2',
                boxShadow: '0 1px 4px #0003',
              }} />
            ))}
          </div>
        )}

        {/* Tags */}
        {v.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 5, marginTop: 8, flexWrap: 'wrap' }}>
            {v.tags.map((t, i) => (
              <span key={i} style={{
                padding: '2px 7px', borderRadius: 4, fontSize: 10,
                background: 'var(--s3)', color: 'var(--muted)',
              }}>{t}</span>
            ))}
          </div>
        )}
      </div>

      {/* Expandable CSS */}
      {expanded && (
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: '10px 14px', background: 'var(--s3)',
        }}>
          <pre style={{
            fontSize: 10, color: '#a0a0c0',
            margin: 0, overflow: 'auto',
            fontFamily: 'monospace',
          }}>{cssText}</pre>
        </div>
      )}
    </div>
  );
}

export default function VariationsGrid({ variations }: Props) {
  return (
    <div className="fade-up">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <span style={{ fontSize: 20 }}>✨</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Generated Variations</div>
          <div style={{ color: 'var(--muted)', fontSize: 12 }}>
            {variations.length} design{variations.length !== 1 ? 's' : ''} based on your reference
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 16,
      }}>
        {variations.map(v => (
          <VariationCard key={v.id} v={v} />
        ))}
      </div>
    </div>
  );
}
