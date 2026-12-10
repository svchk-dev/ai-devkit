import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import test from 'node:test';
import { hash, toolkitRoot } from '../../agent-runtime/resources.mjs';

const catalog = '.agents/plugins/marketplace.json';
const manifest = '.codex-plugin/plugin.json';
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

function inventory(directory) {
    const files = {};

    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
        const path = join(entry.parentPath, entry.name);
        const name = relative(directory, path);
        assert.notEqual(entry.name, '.git', name);
        assert.ok(entry.isFile() || entry.isDirectory(), name);

        if (entry.isFile()) files[name] = [lstatSync(path).mode & 0o111, hash(readFileSync(path))];
    }

    return files;
}

function pluginDirectory(root) {
    const marketplace = readJson(join(root, catalog));
    const plugin = marketplace.plugins.find(({ name }) => name === 'ai-devkit');

    assert.equal(marketplace.name, 'svchk-dev');
    assert.deepEqual(plugin.source, { source: 'local', path: './plugins/ai-devkit' });

    return join(root, plugin.source.path);
}

test('Git and exported catalogs ship the same complete, reproducible Codex plugin', (context) => {
    const base = mkdtempSync(join(tmpdir(), 'devkit-catalog-'));
    context.after(() => rmSync(base, { recursive: true, force: true }));
    const expected = join(base, 'build');
    const checkout = join(base, 'checkout');
    const exported = join(base, 'export');
    const git = (...args) => execFileSync('git', ['-C', checkout, ...args]);

    execFileSync(process.execPath, [join(toolkitRoot, 'tooling/build-codex-plugin.mjs'), expected]);
    cpSync(join(toolkitRoot, catalog), join(checkout, catalog));
    assert.ok(lstatSync(pluginDirectory(toolkitRoot)).isDirectory());
    cpSync(pluginDirectory(toolkitRoot), pluginDirectory(checkout), { recursive: true });
    git('init', '--quiet');
    git('add', '--force', '.');
    git('checkout-index', '--all', '--prefix=' + exported + '/');
    writeFileSync(join(checkout, 'unrelated.txt'), 'local changes');

    for (const root of [checkout, exported]) {
        const plugin = pluginDirectory(root);
        assert.deepEqual(inventory(plugin), inventory(expected));

        const metadata = readJson(join(plugin, manifest));
        assert.equal(metadata.name, 'ai-devkit');
        assert.deepEqual(metadata.skills, [
            './resources/boost/skills/devkit-openspec-push-changes',
            './resources/boost/skills/devkit-update-to-actual-version',
        ]);

        for (const skill of metadata.skills) {
            assert.match(readFileSync(join(plugin, skill, 'SKILL.md'), 'utf8'), /^---/u);
            assert.ok(readFileSync(join(plugin, skill, 'agents/openai.yaml')).length);
        }

        assert.equal(metadata.hooks, './adapters/codex/plugin-hooks.json');
        const { hooks } = readJson(join(plugin, metadata.hooks));
        assert.deepEqual(Object.keys(hooks).sort(), [
            'Interrupt', 'PostToolUse', 'PreToolUse', 'SessionStart', 'Stop', 'SubagentStop', 'UserPromptSubmit',
        ]);

        for (const [hook_event_name, registrations] of Object.entries(hooks)) {
            assert.equal(registrations.length, 1);
            assert.equal(registrations[0].hooks.length, 1);
            assert.equal(registrations[0].hooks[0].command, 'node "${PLUGIN_ROOT}/adapters/codex/plugin.mjs"');

            const input = JSON.stringify({ hook_event_name, cwd: root, session_id: 'fixture' });
            const output = execFileSync(process.execPath, [join(plugin, 'adapters/codex/plugin.mjs')], { cwd: root, input });
            assert.deepEqual(JSON.parse(output), {});
        }
    }
});

test('a Git archive accepts the same synchronized adapter as the source tree', (context) => {
    const base = mkdtempSync(join(tmpdir(), 'devkit-archive-'));
    context.after(() => rmSync(base, { recursive: true, force: true }));
    const source = join(base, 'source');
    const archive = join(base, 'archive');
    const project = join(base, 'project');
    const git = (...args) => execFileSync('git', ['-C', source, ...args]);

    for (const name of ['.gitattributes', catalog, 'plugins/ai-devkit', 'agent-runtime', 'adapters', 'bin']) {
        cpSync(join(toolkitRoot, name), join(source, name), { recursive: true });
    }

    git('init', '--quiet');
    git('add', '--force', '.');
    const tree = git('write-tree').toString().trim();
    mkdirSync(archive);
    execFileSync('tar', ['-xf', '-', '-C', archive], { input: git('archive', tree) });

    mkdirSync(project);
    writeFileSync(join(project, 'composer.json'), '{}');
    writeFileSync(join(project, '.devkit'), JSON.stringify({ schemaVersion: 1, profiles: ['codex'] }));
    execFileSync(process.execPath, [join(source, 'bin/devkit.mjs'), 'sync'], { cwd: project });
    execFileSync(process.execPath, [join(archive, 'bin/devkit.mjs'), 'sync', '--check'], { cwd: project });
});
