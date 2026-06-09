// ── Visual attributes extracted by Claude Vision ──────────────────────────────
export interface VisualAttributes {
  colors: {
    primary:    string;
    secondary:  string;
    accent:     string;
    background: string;
    palette:    string[];   // up to 8 distinct hex codes
  };
  style: {
    name:   string;   // minimalist | maximalist | corporate | playful | luxury | organic | geometric | abstract
    mood:   string;   // professional | casual | energetic | calm | dramatic | serene | bold | subtle
    energy: string;   // low | medium | high
  };
  composition: {
    layout:  string;  // centered | asymmetric | grid | diagonal | radial | scattered
    density: string;  // sparse | moderate | dense
    balance: string;  // symmetric | asymmetric | dynamic
  };
  visual: {
    shapes:   string[];   // geometric | organic | abstract | circular | angular | fluid
    patterns: string[];   // solid | gradient | radial | noise | grid | dots | stripes | organic
    textures: string[];   // smooth | rough | metallic | matte | glossy | flat
  };
  typography: {
    present: boolean;
    style:   string;   // serif | sans-serif | display | monospace | script
    weight:  string;   // thin | light | regular | medium | bold | black
  };
  lighting: {
    type:      string;  // flat | directional | ambient | dramatic
    direction: string;  // top | bottom | left | right | center | none
    intensity: string;  // low | medium | high
  };
}

// ── Design blueprint derived from attributes ───────────────────────────────────
export interface DesignBlueprint {
  name:        string;
  description: string;
  baseType:    string;   // gradient | noise | geometric | aurora | particles | holographic | circuit | fluid | topographic
  colorScheme: {
    primary:    string;
    secondary:  string;
    accent:     string;
    background: string;
  };
  attributes: {
    style:      string;
    mood:       string;
    density:    string;
    complexity: string;   // low | medium | high
  };
  generationHints: string[];
}

// ── A single generated design variation ───────────────────────────────────────
export interface DesignVariation {
  id:          string;
  name:        string;
  description: string;
  css:         Record<string, string>;   // CSS properties as key-value pairs
  palette:     string[];
  tags:        string[];
}

// ── API response shapes ────────────────────────────────────────────────────────
export interface AnalyzeResponse {
  success:    boolean;
  attributes: VisualAttributes;
}

export interface BlueprintResponse {
  success:   boolean;
  blueprint: DesignBlueprint;
}

export interface VariationsResponse {
  success:    boolean;
  variations: DesignVariation[];
}
