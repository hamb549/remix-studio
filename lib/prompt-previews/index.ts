import { SCENES_A } from "./scenes-a";
import { SCENES_B } from "./scenes-b";

const SCENES: Record<string, string> = { ...SCENES_A, ...SCENES_B };

const BASE_CSS = `
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#111}
body{font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.scene{position:relative;width:100%;height:100%;overflow:hidden}
.paused *,.paused *::before,.paused *::after{animation-play-state:paused!important}
`;

const REDUCED_CSS = `
*,*::before,*::after{animation:none!important;transition:none!important}
`;

const PAUSE_SCRIPT = `<script>window.addEventListener("message",function(event){if(event.data==="pause"){document.documentElement.classList.add("paused");}else if(event.data==="play"){document.documentElement.classList.remove("paused");}});</script>`;

const FALLBACK_SCENE = `<style>
.scene{background:#f4f4f1;display:flex;align-items:center;justify-content:center;color:#6f6f68;font-size:13px}
</style><div class="scene">Preview</div>`;

/**
 * Builds a self-contained srcdoc for a prompt preview. No network requests are
 * made: all art is CSS, SVG or a tiny canvas script.
 *
 * When motion is reduced, scripts are removed and all animations/transitions
 * are disabled, so the preview is a static picture of the prompt's look.
 */
export function getPromptPreviewDoc(id: string, reducedMotion: boolean): string {
  const raw = SCENES[id] ?? FALLBACK_SCENE;
  const body = reducedMotion ? raw.replace(/<script>[\s\S]*?<\/script>/g, "") : raw;
  const motionScript = reducedMotion ? "" : PAUSE_SCRIPT;
  const reduced = reducedMotion ? REDUCED_CSS : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${BASE_CSS}${reduced}</style>${motionScript}</head><body>${body}</body></html>`;
}

export function hasPromptPreview(id: string): boolean {
  return Boolean(SCENES[id]);
}
