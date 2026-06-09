import Anthropic from '@anthropic-ai/sdk';
import { VisualAttributes, DesignBlueprint, DesignVariation } from '../types';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Helpers ────────────────────────────────────────────────────────────────────

function extractJSON<T>(text: string, arrayMode = false): T {
  const pattern = arrayMode ? /\[[\s\S]*\]/ : /\{[\s\S]*\}/;
  const match = text.match(pattern);
  if (!match) throw new Error('No JSON found in Claude response');
  return JSON.parse(match[0]) as T;
}

async function claudeStream(prompt: string, imageData?: { base64: string; mediaType: string }): Promise<string> {
  const content: Anthropic.MessageParam['content'] = [];

  if (imageData) {
    content.push({
      type: 'image',
      source: {
        type: 'base64',
        media_type: imageData.mediaType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
        data: imageData.base64,
      },
    });
  }
  content.push({ type: 'text', text: prompt });

  const stream = anthropic.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    thinking: { type: 'adaptive' },
    messages: [{ role: 'user', content }],
  });

  const final = await stream.finalMessage();
  const textBlock = final.content.find(b => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') throw new Error('No text in response');
  return textBlock.text;
}

// ── Step 1: Vision Analysis ────────────────────────────────────────────────────

export async function analyzeImage(
  base64: string,
  mediaType: string,
): Promise<VisualAttributes> {
  const prompt = `You are a professional design analyst and colour scientist.
Analyse this image and extract every visual attribute with precision.

Return ONLY valid JSON — no markdown fences, no commentary — matching this schema exactly:
{
  "colors": {
    "primary":    "#hex",
    "secondary":  "#hex",
    "accent":     "#hex",
    "background": "#hex",
    "palette":    ["#hex","#hex","#hex","#hex","#hex","#hex"]
  },
  "style": {
    "name":   "minimalist|maximalist|corporate|playful|luxury|organic|geometric|abstract",
    "mood":   "professional|casual|energetic|calm|dramatic|serene|bold|subtle",
    "energy": "low|medium|high"
  },
  "composition": {
    "layout":  "centered|asymmetric|grid|diagonal|radial|scattered",
    "density": "sparse|moderate|dense",
    "balance": "symmetric|asymmetric|dynamic"
  },
  "visual": {
    "shapes":   ["geometric","organic","circular"],
    "patterns": ["gradient","noise","grid"],
    "textures": ["smooth","flat"]
  },
  "typography": {
    "present": false,
    "style":   "sans-serif|serif|display|monospace|script",
    "weight":  "thin|light|regular|medium|bold|black"
  },
  "lighting": {
    "type":      "flat|directional|ambient|dramatic",
    "direction": "top|bottom|left|right|center|none",
    "intensity": "low|medium|high"
  }
}`;

  const text = await claudeStream(prompt, { base64, mediaType });
  return extractJSON<VisualAttributes>(text);
}

// ── Step 2: Generate Blueprint ─────────────────────────────────────────────────

export async function generateBlueprint(attrs: VisualAttributes): Promise<DesignBlueprint> {
  const prompt = `You are a senior design-system architect.
Using the visual-attribute analysis below, produce a precise design blueprint that captures the essence of the original image.

Visual Attributes:
${JSON.stringify(attrs, null, 2)}

Return ONLY valid JSON — no markdown, no commentary:
{
  "name":        "Creative 2-4 word blueprint name",
  "description": "One sentence describing the aesthetic direction",
  "baseType":    "gradient|noise|geometric|aurora|particles|holographic|circuit|fluid|topographic",
  "colorScheme": {
    "primary":    "${attrs.colors.primary}",
    "secondary":  "${attrs.colors.secondary}",
    "accent":     "${attrs.colors.accent}",
    "background": "${attrs.colors.background}"
  },
  "attributes": {
    "style":      "${attrs.style.name}",
    "mood":       "${attrs.style.mood}",
    "density":    "${attrs.composition.density}",
    "complexity": "low|medium|high"
  },
  "generationHints": [
    "Specific colour-mixing or gradient direction hint",
    "Shape, pattern or texture hint",
    "Mood, energy or lighting hint"
  ]
}`;

  const text = await claudeStream(prompt);
  return extractJSON<DesignBlueprint>(text);
}

// ── Step 3: Generate Variations ────────────────────────────────────────────────

export async function generateVariations(
  blueprint: DesignBlueprint,
  attrs: VisualAttributes,
  count: number = 6,
): Promise<DesignVariation[]> {

  const variationNames = [
    'Closest Match',
    'Dark Mode',
    'Light & Airy',
    'High Contrast',
    'Pastel Soft',
    'Vivid Boost',
    'Monochrome',
    'Warm Tones',
  ].slice(0, count);

  const prompt = `You are a world-class generative-design engineer.
Using the design blueprint and original palette, produce ${count} distinct CSS background variations.

Blueprint:
${JSON.stringify(blueprint, null, 2)}

Original palette: ${attrs.colors.palette.join(', ')}

Rules:
• Each variation must use real CSS that works standalone on a <div> (background, backgroundSize, backgroundPosition etc.)
• Use gradients (linear, radial, conic) and multiple-background stacking for richness
• Variation names: ${variationNames.join(', ')}
• Every variation must look noticeably different from the others
• Keep all colours visually harmonious with the original palette (adapt, don't replace entirely)

Return ONLY a valid JSON array — no markdown, no commentary:
[
  {
    "id":          "v1",
    "name":        "Closest Match",
    "description": "One sentence.",
    "css": {
      "background":           "linear-gradient(135deg, #aaa 0%, #bbb 100%)",
      "backgroundSize":       "100% 100%"
    },
    "palette": ["#hex","#hex"],
    "tags":    ["gradient","dark"]
  }
]

Generate all ${count} objects now.`;

  const text = await claudeStream(prompt);
  return extractJSON<DesignVariation[]>(text, true);
}
