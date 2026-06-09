import { VisualAttributes } from '../types';

interface Props { attrs: VisualAttributes }

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{
        fontSize:9, fontWeight:700, textTransform:'uppercase', letterSpacing:1,
        color:'var(--muted)', marginBottom:8,
      }}>{title}</div>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | string[] | boolean }) {
  const display = Array.isArray(value) ? value.join(', ') : String(value);
  return (
    <div style={{
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'5px 0', borderBottom:'1px solid var(--border)', gap:12,
    }}>
      <span style={{ color:'var(--muted)', fontSize:12 }}>{label}</span>
      <span style={{ fontSize:12, fontWeight:600, textAlign:'right', maxWidth:'60%' }}>{display}</span>
    </div>
  );
}

export default function AnalysisPanel({ attrs }: Props) {
  return (
    <div className="fade-up" style={{
      background:'var(--s2)', border:'1px solid var(--border)',
      borderRadius:'var(--radius)', padding:20,
    }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
        <span style={{ fontSize:20 }}>🔍</span>
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>Vision Analysis Complete</div>
          <div style={{ color:'var(--muted)', fontSize:12 }}>
            {attrs.style.name} · {attrs.style.mood} · {attrs.style.energy} energy
          </div>
        </div>
      </div>

      {/* Colour palette */}
      <Section title="Colour Palette">
        <div style={{ display:'flex', gap:6, marginBottom:10 }}>
          {attrs.colors.palette.map((c, i) => (
            <div key={i} title={c} style={{
              flex:1, height:28, borderRadius:6, background:c,
              border:'1px solid #fff1', cursor:'default',
              boxShadow:'0 2px 6px #0004',
            }} />
          ))}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 16px' }}>
          {(['primary','secondary','accent','background'] as const).map(k => (
            <div key={k} style={{
              display:'flex', alignItems:'center', gap:7,
              padding:'4px 0', borderBottom:'1px solid var(--border)',
            }}>
              <div style={{
                width:14, height:14, borderRadius:3,
                background: attrs.colors[k], border:'1px solid #fff2',
              }} />
              <span style={{ color:'var(--muted)', fontSize:11, flex:1, textTransform:'capitalize' }}>{k}</span>
              <code style={{ fontSize:10, color:'var(--accent)' }}>{attrs.colors[k]}</code>
            </div>
          ))}
        </div>
      </Section>

      {/* Style */}
      <Section title="Style Analysis">
        <Row label="Style"       value={attrs.style.name} />
        <Row label="Mood"        value={attrs.style.mood} />
        <Row label="Energy"      value={attrs.style.energy} />
        <Row label="Layout"      value={attrs.composition.layout} />
        <Row label="Density"     value={attrs.composition.density} />
        <Row label="Balance"     value={attrs.composition.balance} />
      </Section>

      {/* Visual */}
      <Section title="Visual Elements">
        <Row label="Shapes"   value={attrs.visual.shapes} />
        <Row label="Patterns" value={attrs.visual.patterns} />
        <Row label="Textures" value={attrs.visual.textures} />
      </Section>

      {/* Lighting */}
      <Section title="Lighting & Typography">
        <Row label="Light type"  value={attrs.lighting.type} />
        <Row label="Direction"   value={attrs.lighting.direction} />
        <Row label="Intensity"   value={attrs.lighting.intensity} />
        <Row label="Typography"  value={attrs.typography.present ? `${attrs.typography.weight} ${attrs.typography.style}` : 'None detected'} />
      </Section>

      {/* Raw JSON */}
      <details style={{ marginTop:8 }}>
        <summary style={{ cursor:'pointer', color:'var(--muted)', fontSize:11, userSelect:'none' }}>
          View raw JSON
        </summary>
        <pre style={{
          marginTop:8, padding:12, borderRadius:8, background:'var(--s3)',
          fontSize:10, color:'#a0a0c0', overflow:'auto', maxHeight:200,
        }}>
          {JSON.stringify(attrs, null, 2)}
        </pre>
      </details>
    </div>
  );
}
