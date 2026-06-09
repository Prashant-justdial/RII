import { VisualAttributes, DesignBlueprint, DesignVariation } from './types';

const BASE = '/api';

export async function analyzeImage(file: File): Promise<VisualAttributes> {
  const form = new FormData();
  form.append('image', file);

  const res = await fetch(`${BASE}/analyze`, { method: 'POST', body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Analysis failed');
  return data.attributes as VisualAttributes;
}

export async function generateBlueprint(attributes: VisualAttributes): Promise<DesignBlueprint> {
  const res = await fetch(`${BASE}/blueprint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ attributes }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Blueprint failed');
  return data.blueprint as DesignBlueprint;
}

export async function generateVariations(
  blueprint: DesignBlueprint,
  attributes: VisualAttributes,
  count = 6,
): Promise<DesignVariation[]> {
  const res = await fetch(`${BASE}/variations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ blueprint, attributes, count }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Variations failed');
  return data.variations as DesignVariation[];
}
