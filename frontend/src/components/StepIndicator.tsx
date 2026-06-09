import { PipelineStep } from '../types';

const STEPS: { key: PipelineStep; label: string; icon: string }[] = [
  { key: 'upload',     label: 'Upload',     icon: '⬆' },
  { key: 'analyzing',  label: 'Analyse',    icon: '🔍' },
  { key: 'blueprint',  label: 'Blueprint',  icon: '📐' },
  { key: 'variations', label: 'Variations', icon: '🎨' },
];

const ORDER: PipelineStep[] = ['upload','analyzing','blueprint','variations','done'];

interface Props { current: PipelineStep }

export default function StepIndicator({ current }: Props) {
  const ci = ORDER.indexOf(current);

  return (
    <div style={{ display:'flex', alignItems:'center', gap:0, marginBottom:32 }}>
      {STEPS.map((s, i) => {
        const si     = ORDER.indexOf(s.key);
        const done   = ci > si;
        const active = ci === si || (s.key === 'analyzing' && current === 'analyzing');

        return (
          <div key={s.key} style={{ display:'flex', alignItems:'center' }}>
            <div style={{
              display:'flex', flexDirection:'column', alignItems:'center', gap:6,
            }}>
              <div style={{
                width:36, height:36, borderRadius:'50%',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:15, fontWeight:700,
                background: done   ? 'var(--success)'
                          : active ? 'var(--accent)'
                          : 'var(--s3)',
                color: done||active ? '#fff' : 'var(--muted)',
                border: `2px solid ${done ? 'var(--success)' : active ? 'var(--accent)' : 'var(--border)'}`,
                transition: 'all .3s',
                boxShadow: active ? '0 0 16px #6366f140' : 'none',
              }}>
                {done ? '✓' : s.icon}
              </div>
              <span style={{
                fontSize:10, fontWeight:600, textTransform:'uppercase', letterSpacing:.5,
                color: done ? 'var(--success)' : active ? 'var(--accent)' : 'var(--muted)',
              }}>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                width:64, height:2, marginBottom:18,
                background: ci > ORDER.indexOf(s.key) ? 'var(--success)' : 'var(--border)',
                transition: 'background .3s',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
