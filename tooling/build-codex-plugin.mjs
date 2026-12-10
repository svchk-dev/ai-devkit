import { chmodSync, copyFileSync, lstatSync, mkdirSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const plugin = join(root, 'plugins/ai-devkit');
const destination = resolve(process.argv[2] ?? plugin);
const inputs = [
    'LICENSE',
    'THIRD_PARTY_NOTICES',
    'adapters/codex/native-client.mjs',
    'adapters/codex/plugin-hooks.json',
    'adapters/codex/plugin.mjs',
    'agent-runtime/adapter.mjs',
    'agent-runtime/events.mjs',
    'agent-runtime/protocol.mjs',
    'agent-runtime/repository.mjs',
    'agent-runtime/resources.mjs',
    'resources/boost/skills/devkit-openspec-push-changes',
    'resources/boost/skills/devkit-update-to-actual-version',
];

function copyResource(name, base = root) {
    const source = join(base, name);
    const entry = lstatSync(source);

    if (entry.isDirectory()) {
        for (const child of readdirSync(source)) copyResource(join(name, child), base);

        return;
    }

    if (!entry.isFile()) throw new Error(`Invalid plugin resource: ${name}`);

    const target = join(destination, name);
    mkdirSync(dirname(target), { recursive: true });
    const existing = lstatSync(target, { throwIfNoEntry: false });
    if (realpathSync(dirname(target)) !== dirname(target) || (existing && !existing.isFile())) {
        throw new Error(`Invalid plugin destination: ${name}`);
    }

    copyFileSync(source, target);
    chmodSync(target, entry.mode & 0o111 ? 0o755 : 0o644);
}

if (destination !== plugin) copyResource('.codex-plugin/plugin.json', plugin);
for (const name of inputs) copyResource(name);
