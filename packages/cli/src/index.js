import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { logEvent } from './events.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const TEMPLATES = join(ROOT, 'packages/templates');
const STACKS_PATH = join(TEMPLATES, 'stacks.json');
const LAYER_ORDER = ['frontend', 'backend', 'database', 'orm', 'unitTest', 'e2e'];

function loadStacks() {
  return JSON.parse(readFileSync(STACKS_PATH, 'utf8'));
}

function layerKey(layers) {
  return LAYER_ORDER.map((k) => layers[k]?.id ?? layers[k]).join('+');
}

function isMonolith(layers) {
  const fe = layers.frontend?.id ?? layers.frontend;
  const be = layers.backend?.id ?? layers.backend;
  return fe === 'nextjs' || be === 'next-api';
}

function hasCustomLayer(layers) {
  return LAYER_ORDER.some((k) => layers[k]?.custom);
}

export function resolveStack(layers) {
  const stacks = loadStacks();
  const key = typeof layers === 'string' ? layers : layerKey(layers);

  const hit = stacks.templateMatrix[key];
  if (hit) return { ...hit, key, resolveMode: 'exact' };

  for (const [presetId, preset] of Object.entries(stacks.presets)) {
    const presetKey = Object.values(preset.layers).join('+');
    if (presetKey === key) {
      const mapped = stacks.templateMatrix[presetKey];
      if (mapped) return { ...mapped, key: presetKey, resolveMode: 'exact', presetId };
    }
  }

  if (hasCustomLayer(layers)) {
    const base = isMonolith(layers)
      ? stacks.composeRules.baseTemplates.monolith
      : stacks.composeRules.baseTemplates.split;
    return { templateDir: base, resolveMode: 'custom', key, warningVi: 'Combo tùy chỉnh — chưa có smoke test đảm bảo' };
  }

  const base = isMonolith(layers)
    ? stacks.composeRules.baseTemplates.monolith
    : stacks.composeRules.baseTemplates.split;
  return {
    templateDir: base,
    resolveMode: 'compose',
    key,
    warningVi: 'Combo gần đúng — có thể cần chỉnh thêm sau scaffold',
  };
}

function copyDir(src, dest) {
  cpSync(src, dest, {
    recursive: true,
    filter: (p) =>
      !p.includes('node_modules')
      && !p.endsWith('.db')
      && !p.includes('test-results')
      && !p.includes('.vite'),
  });
}

function seedState(dest, appName, stack) {
  const state = {
    mode: 'bootstrap',
    phase: 'scaffold',
    bootstrapComplete: false,
    appName,
    stack,
    currentFeature: null,
    features: [],
    slices: [],
    gates: { stackConfirmed: true, planApproved: false },
    history: [{ phase: 'scaffold', at: new Date().toISOString(), note: 'vibe init' }],
  };
  mkdirSync(join(dest, '.cursor'), { recursive: true });
  writeFileSync(join(dest, '.cursor/vibe-state.json'), JSON.stringify(state, null, 2));
}

export function initApp(appName, options = {}) {
  const dest = resolve(process.cwd(), appName);
  if (existsSync(dest)) throw new Error(`Đã tồn tại: ${dest}`);

  const stacks = loadStacks();
  let layers;

  if (options.preset) {
    const preset = stacks.presets[options.preset];
    if (!preset) throw new Error(`Preset không tồn tại: ${options.preset}`);
    layers = Object.fromEntries(
      Object.entries(preset.layers).map(([k, v]) => [k, { id: v, labelVi: v, custom: null }]),
    );
  } else if (options.fromState) {
    const state = JSON.parse(readFileSync(options.fromState, 'utf8'));
    layers = state.stack.layers;
  } else {
    throw new Error('Cần --preset hoặc --from-state');
  }

  const resolved = resolveStack(layers);
  const templateSrc = join(TEMPLATES, resolved.templateDir);
  copyDir(templateSrc, dest);

  const kitSrc = join(ROOT, '.cursor');
  if (existsSync(kitSrc)) copyDir(kitSrc, join(dest, '.cursor'));

  const stack = {
    layers,
    presetId: options.preset ?? null,
    resolvedTemplate: resolved.templateDir,
    resolveMode: resolved.resolveMode,
    displayName: Object.values(layers)
      .map((l) => l.labelVi ?? l.id)
      .join(' + '),
    confirmed: true,
    lockedAt: 'discover',
  };

  seedState(dest, appName, stack);
  logEvent(dest, { type: 'scaffold', template: resolved.templateDir, resolveMode: resolved.resolveMode });
  console.log(`✓ ${appName} ← ${resolved.templateDir} (${resolved.resolveMode})`);
  if (resolved.warningVi) console.log(`  ⚠ ${resolved.warningVi}`);
  return dest;
}

export function run(argv) {
  const [cmd, ...rest] = argv;

  if (cmd === 'init') {
    const appName = rest.find((a) => !a.startsWith('--'));
    const preset = rest.find((a) => a.startsWith('--preset='))?.split('=')[1]
      ?? (rest.includes('--preset') ? rest[rest.indexOf('--preset') + 1] : null);
    const fromState = rest.find((a) => a.startsWith('--from-state='))?.split('=')[1]
      ?? (rest.includes('--from-state') ? rest[rest.indexOf('--from-state') + 1] : null);

    if (!appName) {
      console.error('Usage: vibe init <app-name> --preset <id>');
      process.exit(1);
    }
    initApp(appName, { preset, fromState });
    return;
  }

  if (cmd === 'resolve-stack') {
    const fromIdx = rest.indexOf('--from');
    const fromPath = fromIdx >= 0 ? rest[fromIdx + 1] : '.cursor/vibe-state.json';
    const state = JSON.parse(readFileSync(resolve(process.cwd(), fromPath), 'utf8'));
    const result = resolveStack(state.stack.layers);
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (cmd === 'log') {
    const type = rest[0] ?? 'note';
    const message = rest.slice(1).join(' ') || '';
    logEvent(process.cwd(), { type, message });
    return;
  }

  console.log(`Vibe CLI

  vibe init <name> --preset vue-hono|react-express|nextjs-fullstack
  vibe resolve-stack --from .cursor/vibe-state.json
  vibe log <type> <message>
`);
}
