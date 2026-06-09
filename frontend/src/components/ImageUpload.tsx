import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onFile: (file: File) => void;
  loading: boolean;
}

export default function ImageUpload({ onFile, loading }: Props) {
  const [drag,    setDrag]    = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handle(file: File) {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onFile(file);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault(); setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file) handle(file);
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handle(file);
  }

  const box: React.CSSProperties = {
    border:        `2px dashed ${drag ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius:  'var(--radius)',
    background:    drag ? '#6366f108' : 'var(--s2)',
    padding:       '48px 32px',
    textAlign:     'center',
    cursor:        'pointer',
    transition:    'all .2s',
    position:      'relative',
    overflow:      'hidden',
  };

  return (
    <div>
      <div
        style={box}
        onClick={() => !loading && inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16 }}>
            <img
              src={preview} alt="preview"
              style={{ maxHeight:220, maxWidth:'100%', borderRadius:8, boxShadow:'var(--shadow)' }}
            />
            {loading ? (
              <div style={{ display:'flex', alignItems:'center', gap:8, color:'var(--accent)' }}>
                <span style={{ fontSize:18, display:'inline-block', animation:'spin 1s linear infinite' }}>⟳</span>
                <span style={{ fontWeight:600 }}>Analysing with Claude Vision…</span>
              </div>
            ) : (
              <span style={{ color:'var(--muted)', fontSize:12 }}>Click or drop to change image</span>
            )}
          </div>
        ) : (
          <>
            <div style={{ fontSize:48, marginBottom:16 }}>🖼</div>
            <div style={{ fontWeight:700, fontSize:16, marginBottom:8 }}>
              Drop your reference image here
            </div>
            <div style={{ color:'var(--muted)', marginBottom:20, fontSize:13 }}>
              PNG, JPG, WebP, GIF · max 10 MB
            </div>
            <button style={{
              background:'var(--accent)', color:'#fff',
              padding:'10px 24px', borderRadius:8, fontWeight:600, fontSize:14,
              boxShadow:'0 4px 16px #6366f140',
            }}>
              Browse Files
            </button>
          </>
        )}
        <input
          ref={inputRef} type="file" hidden
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={onChange}
        />
      </div>

      {!preview && (
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr 1fr',
          gap:12, marginTop:20,
        }}>
          {['🎨 Extracts colours', '📐 Reads composition', '✨ Generates variations'].map(t => (
            <div key={t} style={{
              background:'var(--s2)', border:'1px solid var(--border)',
              borderRadius:8, padding:'10px 14px', fontSize:12,
              color:'var(--muted)', textAlign:'center',
            }}>{t}</div>
          ))}
        </div>
      )}
    </div>
  );
}
