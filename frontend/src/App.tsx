import { useState } from 'react';
import { VisualAttributes, DesignBlueprint, DesignVariation, PipelineStep } from './types';
import { analyzeImage, generateBlueprint, generateVariations } from './api';
import StepIndicator from './components/StepIndicator';
import ImageUpload from './components/ImageUpload';
import AnalysisPanel from './components/AnalysisPanel';
import BlueprintPanel from './components/BlueprintPanel';
import VariationsGrid from './components/VariationsGrid';

type Stage = 'upload' | 'analyzing' | 'blueprinting' | 'generating' | 'done' | 'error';

function stageToPipelineStep(stage: Stage): PipelineStep {
  switch (stage) {
    case 'upload':       return 'upload';
    case 'analyzing':    return 'analyzing';
    case 'blueprinting': return 'blueprint';
    case 'generating':   return 'variations';
    case 'done':         return 'done';
    default:             return 'upload';
  }
}

function Spinner({ label }: { label: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 14, padding: '40px 20px',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: '50%',
        border: '3px solid var(--border)',
        borderTopColor: 'var(--accent)',
        animation: 'spin 0.8s linear infinite',
      }} />
      <div style={{ color: 'var(--muted)', fontSize: 13 }}>{label}</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function App() {
  const [stage, setStage]             = useState<Stage>('upload');
  const [error, setError]             = useState<string | null>(null);
  const [attrs, setAttrs]             = useState<VisualAttributes | null>(null);
  const [blueprint, setBlueprint]     = useState<DesignBlueprint | null>(null);
  const [variations, setVariations]   = useState<DesignVariation[]>([]);
  const [previewUrl, setPreviewUrl]   = useState<string | null>(null);

  const handleFile = async (file: File) => {
    try {
      setError(null);
      setPreviewUrl(URL.createObjectURL(file));

      // ── Step 1 → Analyse ──────────────────────────────────────
      setStage('analyzing');
      const analysisData = await analyzeImage(file);
      setAttrs(analysisData);

      // ── Step 2 → Blueprint ────────────────────────────────────
      setStage('blueprinting');
      const blueprintData = await generateBlueprint(analysisData);
      setBlueprint(blueprintData);

      // ── Step 3 → Variations ───────────────────────────────────
      setStage('generating');
      const variationsData = await generateVariations(blueprintData, analysisData, 6);
      setVariations(variationsData);

      setStage('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStage('error');
    }
  };

  const handleReset = () => {
    setStage('upload');
    setError(null);
    setAttrs(null);
    setBlueprint(null);
    setVariations([]);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const activeStep = stageToPipelineStep(stage);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <header style={{
        background: 'var(--s1)', borderBottom: '1px solid var(--border)',
        padding: '0 24px', height: 56,
        display: 'flex', alignItems: 'center', gap: 12,
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <span style={{ fontSize: 22 }}>🧠</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: -0.3 }}>
            Reference Image Intelligence
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>
            Vision → Blueprint → Variations
          </div>
        </div>

        {stage !== 'upload' && (
          <button
            onClick={handleReset}
            style={{
              marginLeft: 'auto', padding: '6px 14px',
              border: '1px solid var(--border)', borderRadius: 6,
              background: 'var(--s2)', color: 'var(--fg)',
              fontSize: 12, cursor: 'pointer',
            }}
          >
            ↩ New Image
          </button>
        )}
      </header>

      {/* ── Step Indicator ─────────────────────────────────────── */}
      <div style={{ background: 'var(--s1)', borderBottom: '1px solid var(--border)', padding: '14px 24px' }}>
        <StepIndicator current={activeStep} />
      </div>

      {/* ── Main Content ───────────────────────────────────────── */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>

        {/* Upload stage */}
        {stage === 'upload' && (
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 8px' }}>
                Analyse a Reference Image
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: 14, margin: 0 }}>
                Upload any image — Claude Vision will extract colours, style, composition,
                lighting and typography, then generate new design variations inspired by it.
              </p>
            </div>
            <ImageUpload onFile={handleFile} loading={false} />
          </div>
        )}

        {/* Analyzing spinner */}
        {stage === 'analyzing' && (
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
            {previewUrl && (
              <img src={previewUrl} alt="Reference" style={{
                width: '100%', borderRadius: 12, marginBottom: 16,
                maxHeight: 300, objectFit: 'cover',
                border: '1px solid var(--border)',
              }} />
            )}
            <Spinner label="Claude Vision is analysing your image…" />
          </div>
        )}

        {/* Blueprint generation spinner */}
        {stage === 'blueprinting' && (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {previewUrl && (
              <img src={previewUrl} alt="Reference" style={{
                width: '100%', borderRadius: 12,
                maxHeight: 220, objectFit: 'cover',
                border: '1px solid var(--border)',
              }} />
            )}
            {attrs && <AnalysisPanel attrs={attrs} />}
            <Spinner label="Generating design blueprint…" />
          </div>
        )}

        {/* Variations generation spinner */}
        {stage === 'generating' && (
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {attrs && <AnalysisPanel attrs={attrs} />}
            {blueprint && <BlueprintPanel blueprint={blueprint} />}
            <Spinner label="Generating design variations…" />
          </div>
        )}

        {/* Done — two-column layout */}
        {stage === 'done' && attrs && blueprint && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Reference image + panels row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(260px, 340px) 1fr',
              gap: 20, alignItems: 'start',
            }}>
              {/* Left col: image + analysis + blueprint */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {previewUrl && (
                  <img src={previewUrl} alt="Reference" style={{
                    width: '100%', borderRadius: 10,
                    border: '1px solid var(--border)',
                    maxHeight: 240, objectFit: 'cover',
                  }} />
                )}
                <AnalysisPanel attrs={attrs} />
                <BlueprintPanel blueprint={blueprint} />
              </div>

              {/* Right col: variations */}
              <VariationsGrid variations={variations} />
            </div>
          </div>
        )}

        {/* Error state */}
        {stage === 'error' && (
          <div style={{
            maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '40px 24px',
            background: 'var(--s2)', borderRadius: 'var(--radius)',
            border: '1px solid #ff4d4d44',
          }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Something went wrong</div>
            <div style={{
              color: '#ff6b6b', fontSize: 12, fontFamily: 'monospace',
              background: 'var(--s3)', padding: '10px 14px', borderRadius: 6, marginBottom: 20,
            }}>{error}</div>
            <button
              onClick={handleReset}
              style={{
                padding: '9px 20px', borderRadius: 7,
                background: 'var(--accent)', color: '#fff',
                border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: 13,
              }}
            >
              Try Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
