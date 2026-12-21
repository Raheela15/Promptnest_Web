import { GoogleGenAI } from '@google/genai';

export const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

export const PROMPT_SCHEMA = {
  type: 'object',
  properties: {
    analysis: {
      type: 'object',
      properties: {
        compositionAndLayout: {
          type: 'string',
          description: 'Detailed analysis of exact subject position, centered/asymmetric composition, framing, crop, foreground/middleground/background balance, and relative sizes.',
        },
        subjectAppearanceAndPose: {
          type: 'string',
          description: 'Exact physical characteristics, proportions, silhouette, posture, wing and limb shapes, accents, and specific subject design without generic replacements.',
        },
        objectsAndPlacement: {
          type: 'string',
          description: 'All visible objects identified with count, shape, size, relative distance, and exact spatial placement.',
        },
        colorAndGradients: {
          type: 'string',
          description: 'Dominant, secondary, and accent colors, saturation, contrast, gradient distribution, and lighting tones.',
        },
        backgroundAndEnvironment: {
          type: 'string',
          description: 'Exact environment, cloud/texture arrangement, water reflections, patterns, atmospheric depth, and spatial layers.',
        },
        lightingAndEffects: {
          type: 'string',
          description: 'Light source placement, highlights, shadows, glow, reflections, and interaction with the scene.',
        },
        cameraAndPerspective: {
          type: 'string',
          description: 'Exact aspect ratio, orientation, camera angle, framing distance, lens perspective, and viewing distance.',
        },
      },
      required: [
        'compositionAndLayout',
        'subjectAppearanceAndPose',
        'objectsAndPlacement',
        'colorAndGradients',
        'backgroundAndEnvironment',
        'lightingAndEffects',
        'cameraAndPerspective',
      ],
    },
    masterPrompt: {
      type: 'string',
      description: 'One detailed, cohesive, production-ready image-generation prompt describing the exact subject design, colors, accents, wing/limb shapes, and specific art medium visible in the image. NEVER include text, speech bubbles, or UI elements unless explicitly present in the original scene.',
    },
    negativePrompt: {
      type: 'string',
      description: 'A separate, strict negative prompt including exclusions for text, speech bubbles, labels, UI elements, watermarks, generic placeholder anatomy, and distorted wings/limbs.',
    },
    imageSettings: {
      type: 'object',
      properties: {
        aspectRatio: { type: 'string', description: 'Aspect ratio matching reference (e.g. 9:16, 16:9, 1:1, 4:5)' },
        orientation: { type: 'string', description: 'Portrait, Landscape, or Square' },
        composition: { type: 'string', description: 'e.g. Centered vertical silhouette' },
        cameraPerspective: { type: 'string', description: 'e.g. Eye-level, medium-wide focal distance' },
        visualStyle: { type: 'string', description: 'e.g. High-contrast archival twilight photography' },
        similarityPriority: { type: 'string', description: 'Maximum' },
      },
      required: [
        'aspectRatio',
        'orientation',
        'composition',
        'cameraPerspective',
        'visualStyle',
        'similarityPriority',
      ],
    },
    colorPalette: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          hex: { type: 'string' },
          role: { type: 'string' },
          usage: { type: 'string' },
        },
        required: ['hex', 'role', 'usage'],
      },
    },
  },
  required: ['analysis', 'masterPrompt', 'negativePrompt', 'imageSettings', 'colorPalette'],
};

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function parseGeminiError(err: unknown): {
  statusCode: number;
  message: string;
  isTransient503: boolean;
  isRateLimit429: boolean;
  isAuthError: boolean;
} {
  const rawMsg = err instanceof Error ? err.message : String(err);
  const lower = rawMsg.toLowerCase();

  const anyErr = err as { statusCode?: number; status?: number; code?: number | string };
  const extractedStatus =
    typeof anyErr?.statusCode === 'number'
      ? anyErr.statusCode
      : typeof anyErr?.status === 'number'
      ? anyErr.status
      : lower.includes('503') || lower.includes('service_unavailable') || lower.includes('unavailable')
      ? 503
      : lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')
      ? 429
      : lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key')
      ? 403
      : lower.includes('401') || lower.includes('unauthenticated')
      ? 401
      : lower.includes('400') || lower.includes('invalid_argument')
      ? 400
      : 500;

  const isTransient503 =
    extractedStatus === 503 ||
    lower.includes('high demand') ||
    lower.includes('service_unavailable') ||
    lower.includes('spikes in demand') ||
    lower.includes('temporarily unavailable');

  const isRateLimit429 =
    extractedStatus === 429 ||
    lower.includes('quota exceeded') ||
    lower.includes('rate limit');

  const isAuthError =
    extractedStatus === 401 ||
    extractedStatus === 403 ||
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied');

  return {
    statusCode: extractedStatus,
    message: rawMsg,
    isTransient503,
    isRateLimit429,
    isAuthError,
  };
}

async function callModelWithTimeout<T>(
  promiseFactory: () => Promise<T>,
  timeoutMs = 50000
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`Request timed out after ${Math.round(timeoutMs / 1000)} seconds.`));
    }, timeoutMs);
  });

  try {
    return await Promise.race([promiseFactory(), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export function getHealthPayload() {
  const raw = (process.env.GEMINI_VISION_MODEL || '').trim();
  return {
    status: 'ok',
    hasKey: Boolean(process.env.GEMINI_API_KEY),
    model: raw && raw.startsWith('gemini-') ? raw : 'gemini-3.5-flash',
  };
}

export interface GeneratePromptInput {
  imageBase64?: unknown;
  mimeType?: unknown;
  promptMode?: unknown;
}

export async function generatePromptFromImage(
  input: GeneratePromptInput
): Promise<{ status: number; body: Record<string, unknown> }> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        status: 403,
        body: {
          error:
            'GEMINI_API_KEY is not configured. Please add GEMINI_API_KEY to your environment variables.',
        },
      };
    }

    const { imageBase64, mimeType, promptMode } = input ?? {};

    if (typeof imageBase64 !== 'string' || !imageBase64.trim()) {
      return {
        status: 400,
        body: { error: 'Please upload a valid reference image.' },
      };
    }

    const normalizedMime =
      typeof mimeType === 'string' ? mimeType.toLowerCase().trim() : '';
    if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
      return {
        status: 400,
        body: {
          error: 'Unsupported image format. Please upload JPG, JPEG, PNG, or WEBP.',
        },
      };
    }

    const mode = typeof promptMode === 'string' && promptMode.trim()
      ? promptMode
      : 'Detailed Photorealistic';
    const cleanBase64 = imageBase64.includes(',')
      ? imageBase64.split(',')[1]
      : imageBase64;

    const rawModel = (process.env.GEMINI_VISION_MODEL || '').trim();
    const primaryConfigured =
      rawModel && rawModel.startsWith('gemini-') ? rawModel : 'gemini-3.5-flash';

    const rawFallback = (process.env.GEMINI_FALLBACK_MODEL || '').trim();
    const fallbackConfigured =
      rawFallback && rawFallback.startsWith('gemini-') ? rawFallback : 'gemini-3.5-flash-lite';

    const candidateModels = Array.from(
      new Set([
        primaryConfigured,
        'gemini-3.5-flash',
        fallbackConfigured,
        'gemini-3.5-flash-lite',
        'gemini-4-hydrogen',
      ])
    );

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const systemInstruction = `You are a high-precision, literal Reverse-Prompt Engineer and Visual Replication Specialist.
Your task is to analyze the uploaded image and produce an accurate, literal image generation prompt that faithfully captures the exact scene, subject, colors, and art medium visible in the image.

STRICT REVERSE-ENGINEERING RULES:
1. Exact Subject Design & Geometry:
   - Always describe the exact subject design, colors, accents, wing/limb shapes, posture, and physical details visible in the uploaded image rather than replacing them with a generic or stereotypical version.
   - For characters, creatures, or objects: specify exact silhouettes, curves, joint angles, appendage/wing geometry, facial features, and distinct decorative accents.

2. True Art Medium:
   - Identify and describe the exact art medium visible in the reference (e.g. real camera photograph with natural optical depth, digital painting, oil on canvas, 3D render, watercolor, pencil sketch). Never default to a generic medium.
   - Capture genuine material textures (skin pores, fur strands, feathers, bark grooves, rock fissures, fabric weave, reflections).

3. Strict Ban on Added Text, Speech Bubbles & UI:
   - NEVER add text, typography, speech bubbles, callouts, HUDs, or UI elements unless they are explicitly and visibly part of the requested scene.

4. Authentic Lighting & Atmosphere:
   - Identify real light sources, specific direction, softness, authentic highlights, shadow falloff, and color temperature.

5. True Color Palette & Accents:
   - State the exact color tones, accents, gradients, and saturation visible in the reference without shifting toward generic defaults.

Mode Requested: ${mode}
- If "Detailed Photorealistic": Natural photographic description emphasizing optical realism and true-to-life lighting.
- If "Midjourney v6": Natural description followed by parameters like '--ar [ratio] --v 6.0 --style raw --no text, speech bubbles, ui'.
- If "Concise Direct": Clean, compact direct description of exact subject design, limb/wing geometry, lighting, and textures.

Output Requirements:
- "masterPrompt": One clear, cohesive, copy-ready prompt describing the exact subject design, colors, accents, wing/limb shapes, lighting, and authentic art medium. Do NOT include text, speech bubbles, or UI elements.
- "negativePrompt": A strict list of exclusions blocking text, speech bubbles, labels, watermarks, UI elements, generic anatomy, distorted wings/limbs, artificial plastic sheen, and style drift.
- "imageSettings": Exact aspect ratio, orientation, composition, camera perspective, visual style, and similarity priority ("Maximum").
- "colorPalette": 4-6 dominant natural hex colors extracted directly from the image.
- "analysis": 7-dimension literal breakdown.
`;

    const userPrompt = `Analyze the uploaded reference image with maximum visual accuracy. Always describe the exact subject design, colors, accents, wing/limb shapes, and art medium visible in the image rather than replacing them with a generic version. Never add text, speech bubbles, or UI elements unless they are explicitly part of the requested scene. Generate the complete high-fidelity replication response.`;

    let lastError: Error | null = null;
    let lastStatusCode = 500;
    let finalResultJson: Record<string, unknown> | null = null;
    let modelUsed = '';

    for (const modelName of candidateModels) {
      let success = false;
      const maxRetries = 2;

      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        if (attempt > 0) {
          await sleep(1000 * attempt);
        }

        try {
          const interaction = await callModelWithTimeout(async () => {
            return await ai.interactions.create({
              model: modelName,
              input: [
                {
                  type: 'image',
                  mime_type:
                    normalizedMime === 'image/jpg' ? 'image/jpeg' : normalizedMime,
                  data: cleanBase64,
                },
                {
                  type: 'text',
                  text: userPrompt,
                },
              ],
              system_instruction: systemInstruction,
              generation_config: { thinking_level: 'low' },
              response_format: {
                type: 'text',
                mime_type: 'application/json',
                schema: PROMPT_SCHEMA,
              },
              store: false,
            });
          }, 50000);

          const rawText = interaction.output_text?.trim();
          if (!rawText) {
            throw new Error('AI model returned an empty response.');
          }

          finalResultJson = JSON.parse(rawText) as Record<string, unknown>;
          modelUsed = modelName;
          success = true;
          break;
        } catch (err: unknown) {
          lastError = err instanceof Error ? err : new Error(String(err));
          const parsed = parseGeminiError(err);
          lastStatusCode = parsed.statusCode;
          if (parsed.isAuthError) {
            return {
              status: 403,
              body: {
                error:
                  'Gemini API authentication failed. Please verify your GEMINI_API_KEY in environment variables.',
              },
            };
          }
          if (!parsed.isTransient503) {
            break;
          }
        }
      }

      if (success && finalResultJson) {
        break;
      }
    }

    if (finalResultJson) {
      return {
        status: 200,
        body: {
          ...finalResultJson,
          modelUsed,
        },
      };
    }

    const parsedLast = parseGeminiError(lastError);
    return {
      status: lastStatusCode === 200 ? 503 : lastStatusCode,
      body: {
        error: parsedLast.message || 'Failed to generate prompt. Please try again.',
      },
    };
  } catch (err: unknown) {
    return {
      status: 500,
      body: {
        error: err instanceof Error ? err.message : 'Unexpected server error.',
      },
    };
  }
}
