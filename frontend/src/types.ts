export interface VisualAttributes {
  colors: {
    primary: string; secondary: string; accent: string;
    background: string; palette: string[];
  };
  style:       { name: string; mood: string; energy: string };
  composition: { layout: string; density: string; balance: string };
  visual:      { shapes: string[]; patterns: string[]; textures: string[] };
  typography:  { present: boolean; style: string; weight: string };
  lighting:    { type: string; direction: string; intensity: string };
}

export interface DesignBlueprint {
  name: string; description: string; baseType: string;
  colorScheme: { primary: string; secondary: string; accent: string; background: string };
  attributes:  { style: string; mood: string; density: string; complexity: string };
  generationHints: string[];
}

export interface DesignVariation {
  id: string; name: string; description: string;
  css: Record<string, string>; palette: string[]; tags: string[];
}

export type PipelineStep = 'upload' | 'analyzing' | 'blueprint' | 'variations' | 'done';
