import { DesignBlueprint } from '../types';

interface Props { blueprint: DesignBlueprint }

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      display: 'inline-block', padding: '3px 8px', borderRadius: 4,
      background: 'var(--accent-dim)', color: 'var(--accent)',
      fontSize: 11, fontWeight: 600,
    }}>{label}</span>
  );
}

function ColorSwatch({ hex, name }: { hex: string; name: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{
        width: 22, height: 22, borderRadius: 5,
        background: hex, border: '1px solid #fff2', flexShrink: 0,
        boxShadow: '0 2px 6px #0003',
      }} />
      <span style={{ color: 'var(--muted)', fontSize: 11, flex: 1, textTransform: 'capitalize' }}>{name}</span>
      <code style={{ fontSize: 10, color: 'var(--accent)' }}>{hex}</code>
    </div>
  );
}

export default function BlueprintPanel({ blueprint }: Props) {
  const { colorScheme } = blueprint;

  return (
    <div className="fade-up" style={{
      background: 'var(--s2)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: 20,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 20 }}>
        <span style={{ fontSize: 20 }}>📐</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{blueprint.name}</div>
          <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 2 }}>{blueprint.description}</div>
        </div>
        <span style={{
          padding: '3px 9px', borderRadius: 5,
          background: 'color-mix(in srgb, var(--accent) 15%, transparent)',
          color: 'var(--accent)', fontSize: 11, fontWeight: 700,
          border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
          flexShrink: 0,
        }}>{blueprint.baseType}</span>
      </div>

      {/* Colour Scheme */}
      <div style={{ marginBottom: 16 }}>
        <div style={{
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
          color: 'var(--muted)', marginBottom: 8,
        }}>Colour Scheme</div>

        {/* Palette strip — built from the 4 named keys */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
          {([colorScheme.primary, colorScheme.secondary, colorScheme.accent, colorScheme.background]).map((c, i) => (
            <div key={i} title={c} style={{
              flex: 1, height: 26, borderRadius: 5, background: c,
              border: '1px solid #fff1', boxShadow: '0 2px 6px #0004',
            }} />
          ))}
        </div>

        {/* Named swatches */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <ColorSwatch hex={colorScheme.primary}    name="primary" />
          <ColorSwatch hex={colorScheme.secondary}  name="secondary" />
          <ColorSwatch hex={colorScheme.accent}     name="accent" />
          <ColorSwatch hex={colorScheme.background} name="background" />
        </div>

      </div>

      {/* Blueprint Attributes */}
      <div style={{ marginBottom: 16 }}>
        <div style={{
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
          color: 'var(--muted)', marginBottom: 8,
        }}>Design Attributes</div>
        {Object.entries(blueprint.attributes).map(([k, v]) => (
          <div key={k} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '5px 0', borderBottom: '1px solid var(--border)', gap: 12,
          }}>
            <span style={{ color: 'var(--muted)', fontSize: 12, textTransform: 'capitalize' }}>
              {k.replace(/_/g, ' ')}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, textAlign: 'right', maxWidth: '60%' }}>
              {Array.isArray(v) ? v.join(', ') : String(v)}
            </span>
          </div>
        ))}
      </div>

      {/* Generation Hints */}
      <div>
        <div style={{
          fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1,
          color: 'var(--muted)', marginBottom: 8,
        }}>Generation Hints</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {blueprint.generationHints.map((h, i) => (
            <Tag key={i} label={h} />
          ))}
        </div>
      </div>
    </div>
  );
}
