export interface ScenePreset {
  isSoftwareGl: boolean;
  isMobile: boolean;
  pixelRatio: number;
  antialias: boolean;
  shadows: boolean;
  particleCount: number;
  orbCount: number;
  chipCount: number;
}

let cachedSoftwareGl: boolean | null = null;

/**
 * Detect software WebGL rasterizers (SwiftShader, llvmpipe, WARP)
 * from the GPU renderer string instead of user agent.
 */
export function isSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    cachedSoftwareGl = false;
  }
  return cachedSoftwareGl;
}

export function getScenePreset(): ScenePreset {
  const isSoftwareGl = isSoftwareWebGL();
  const width = typeof window !== 'undefined' ? window.innerWidth : 390;
  const isMobile = width < 768;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

  return {
    isSoftwareGl,
    isMobile,
    pixelRatio: isSoftwareGl ? 1 : Math.min(dpr, isMobile ? 1.5 : 2),
    antialias: !isSoftwareGl,
    shadows: !isSoftwareGl && !isMobile,
    particleCount: isMobile ? 110 : 240,
    orbCount: isMobile ? 4 : 6,
    chipCount: isMobile ? 4 : 7,
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
