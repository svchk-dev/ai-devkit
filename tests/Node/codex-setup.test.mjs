import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
    chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync,
    symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { test } from 'node:test';
import { toolkitRoot } from '../../agent-runtime/resources.mjs';

const reference = 'a'.repeat(40);
const pluginId = 'ai-devkit@svchk-dev';
const cli = join(toolkitRoot, 'bin/devkit.mjs');
const review = 'Trust the project and review the plugin hooks in Codex, then start a new session.';

const commands = `#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const [executable, ...args] = process.argv.slice(1);
const name = basename(executable);
const client = process.env.CODEX_HOME;
const catalogFile = join(client, 'catalog.json');
const pluginFile = join(client, 'plugin.json');
const log = join(client, 'commands.jsonl');
const record = JSON.stringify({ name, args, cwd: process.cwd() });
const argumentsList = args.join(' ');

writeFileSync(log, record + '\\n', { flag: 'a' });

if (process.env.FIXTURE_FAILURE === argumentsList
    || (process.env.FIXTURE_REFRESH_FAILURE && argumentsList === 'plugin marketplace list --json' && existsSync(pluginFile))) {
    console.error('Private inventory error in ' + client);
    process.exit(2);
}

if (name === 'git' && args[0] === 'clone') {
    mkdirSync(args.at(-1));
} else if (name === 'git' && argumentsList === 'rev-parse HEAD') {
    console.log(process.env.FIXTURE_TAG_REFERENCE);
} else if (name === 'git' && args[0] === 'checkout-index') {
    const catalog = args.find((argument) => argument.startsWith('--prefix=')).slice(9);
    mkdirSync(join(catalog, '.agents/plugins'), { recursive: true });
    mkdirSync(join(catalog, 'plugins/ai-devkit'), { recursive: true });
    writeFileSync(join(catalog, '.agents/plugins/marketplace.json'), '{"name":"svchk-dev"}');
} else if (argumentsList === 'plugin list --marketplace svchk-dev --json') {
    const installed = existsSync(pluginFile) ? [JSON.parse(readFileSync(pluginFile, 'utf8'))].flat() : [];
    console.log(JSON.stringify({ installed }));
} else if (argumentsList === 'plugin marketplace list --json') {
    const marketplaces = existsSync(catalogFile) ? [JSON.parse(readFileSync(catalogFile, 'utf8'))].flat() : [];
    console.log(JSON.stringify({ marketplaces }));
} else if (args.slice(0, 3).join(' ') === 'plugin marketplace add' && args.length === 5) {
    if (!existsSync(join(args[3], '.agents/plugins/marketplace.json'))) process.exit(2);
    const catalog = { name: 'svchk-dev', root: args[3], marketplaceSource: { sourceType: 'local', source: args[3] } };
    writeFileSync(catalogFile, JSON.stringify(catalog));
    console.log(JSON.stringify({ marketplaceName: catalog.name }));
} else if (argumentsList === 'plugin add ai-devkit@svchk-dev --json') {
    const { root, marketplaceSource } = JSON.parse(readFileSync(catalogFile, 'utf8'));
    const dedicated = join(root, 'plugins/ai-devkit');
    const plugin = {
        pluginId: 'ai-devkit@svchk-dev', name: 'ai-devkit', marketplaceName: 'svchk-dev',
        version: 'local', enabled: !process.env.FIXTURE_DISABLED, installed: true, marketplaceSource,
        source: { source: 'local', path: existsSync(dedicated) ? dedicated : root },
    };
    writeFileSync(pluginFile, JSON.stringify(plugin));
    console.log(JSON.stringify(plugin));
} else {
    console.error('Fixture command failed.');
    process.exit(2);
}
`;

function fixture(t) {
    const sandbox = mkdtempSync(join(tmpdir(), 'devkit setup '));
    const client = join(sandbox, 'client');
    const executables = join(sandbox, 'bin');

    t.after(() => rmSync(sandbox, { recursive: true, force: true }));
    mkdirSync(executables);
    writeFileSync(join(executables, 'codex'), commands, { mode: 0o700 });
    writeFileSync(join(executables, 'git'), commands, { mode: 0o700 });

    const env = {
        ...process.env,
        CODEX_HOME: client,
        FIXTURE_TAG_REFERENCE: reference,
        PATH: executables + delimiter + process.env.PATH,
    };

    return {
        client,
        log: () => readFileSync(join(client, 'commands.jsonl'), 'utf8').trim().split('\n').map(JSON.parse),
        registerRoot({ pinned = false, enabled = false } = {}) {
            const root = join(client, pinned ? '.tmp/marketplaces/svchk-dev' : 'ai-devkit/catalogs/export');
            const marketplaceSource = pinned
                ? { sourceType: 'git', source: 'https://github.com/svchk-dev/ai-devkit.git' }
                : { sourceType: 'local', source: root };
            const catalog = { name: 'svchk-dev', root, marketplaceSource };
            const plugin = {
                pluginId, name: 'ai-devkit', marketplaceName: 'svchk-dev', version: 'local',
                enabled: true, installed: true, source: { source: 'local', path: root }, marketplaceSource,
            };

            mkdirSync(root, { recursive: true });
            writeFileSync(join(client, 'catalog.json'), JSON.stringify(catalog));
            if (enabled) writeFileSync(join(client, 'plugin.json'), JSON.stringify(plugin));

            return { catalog, plugin };
        },
        project(name, version = 'v0.4.0') {
            const root = join(sandbox, name);
            const selection = { name: 'svchk-dev/ai-devkit', version, source: {
                url: 'https://github.com/svchk-dev/ai-devkit.git', reference,
            } };
            const run = (operation, overrides = {}) => spawnSync(process.execPath, [cli, ...operation.split(' ')], {
                cwd: root, env: { ...env, ...overrides }, encoding: 'utf8',
            });
            const adapter = join(root, '.devkit');

            mkdirSync(join(root, 'vendor/composer'), { recursive: true });
            writeFileSync(join(root, 'composer.json'), JSON.stringify({ 'require-dev': { [selection.name]: version } }));
            writeFileSync(join(root, 'composer.lock'), JSON.stringify({ 'packages-dev': [selection] }));
            writeFileSync(join(root, 'vendor/composer/installed.json'), JSON.stringify({
                packages: [{ ...selection, 'install-path': toolkitRoot }],
            }));
            writeFileSync(adapter, JSON.stringify({ schemaVersion: 1, namespace: 'Example\\Project', profiles: [] }));

            const sync = run('sync');

            assert.equal(sync.status, 0, sync.stderr);

            return { root, run, adapter: () => JSON.parse(readFileSync(adapter, 'utf8')) };
        },
    };
}

test('Codex setup installs one client plugin and opts in each project without repinning the client', (t) => {
    const setup = fixture(t);
    const first = setup.project('first');
    const previous = first.adapter();

    const installed = first.run('add-to-codex');

    assert.equal(installed.status, 0, installed.stderr);
    assert.deepEqual(JSON.parse(installed.stdout), {
        plugin: pluginId, pluginStatus: 'installed', projectUpdated: true,
        next: review,
    });
    const optedIn = first.adapter();

    assert.deepEqual(optedIn.profiles, ['codex']);
    assert.equal(optedIn.namespace, previous.namespace);
    assert.equal(optedIn.toolkit.version, previous.toolkit.version);
    assert.match(optedIn.toolkit.hooks, /plugin-hooks\.json$/u);
    assert.equal(first.run('sync --check').status, 0);
    assert.deepEqual(readdirSync(first.root).sort(), ['.devkit', 'composer.json', 'composer.lock', 'vendor']);
    assert.deepEqual(JSON.parse(first.run('add-to-codex').stdout), {
        plugin: pluginId, pluginStatus: 'reused', projectUpdated: false, next: review,
    });

    const second = setup.project('second', 'v0.3.0');
    const reused = second.run('add-to-codex');

    assert.equal(reused.status, 0, reused.stderr);
    assert.deepEqual(JSON.parse(reused.stdout), {
        plugin: pluginId, pluginStatus: 'reused', projectUpdated: true, next: review,
    });
    assert.deepEqual(second.adapter().profiles, ['codex']);
    const calls = setup.log();

    assert.equal(calls.filter(({ args }) => args[0] === 'clone').length, 1);
    assert.ok(calls.some(({ args }) => args.includes('v0.4.0')));
    assert.equal(calls.filter(({ args }) => args.slice(0, 2).join(' ') === 'plugin add').length, 1);
    assert.ok(calls.every(({ cwd }) => cwd !== first.root && cwd !== second.root));
    const { root: catalog } = JSON.parse(readFileSync(join(setup.client, 'catalog.json'), 'utf8'));

    assert.deepEqual(readdirSync(catalog).sort(), ['.agents', 'plugins']);
});

for (const [selection, pinned, status] of [
    ['reusing a pinned Git root', true, 'reused'],
    ['installing from a registered root export', false, 'installed'],
]) {
    test('Codex setup warns when ' + selection, (t) => {
        const setup = fixture(t);
        const project = setup.project('newer', 'v0.10.2');
        const { catalog } = setup.registerRoot({ pinned, enabled: pinned });
        const config = join(setup.client, 'config.toml');
        const settings = (pinned ? '[marketplaces.svchk-dev]\nref = "v0.10.0"\n' : '')
            + '[hooks.state.example]\ntrusted_hash = "saved"\n';

        writeFileSync(config, settings);
        const result = project.run('add-to-codex');

        assert.equal(result.status, 0, result.stderr);
        const { next, ...outcome } = JSON.parse(result.stdout);

        assert.deepEqual(outcome, { plugin: pluginId, pluginStatus: status, projectUpdated: true });
        assert.deepEqual(project.adapter().profiles, ['codex']);
        assert.deepEqual(JSON.parse(readFileSync(join(setup.client, 'catalog.json'), 'utf8')), catalog);
        assert.equal(readFileSync(config, 'utf8'), settings);
        const inventory = 'plugin list --marketplace svchk-dev --json';
        const expectedCommands = [inventory, 'plugin marketplace list --json'];

        if (!pinned) expectedCommands.push('plugin add ai-devkit@svchk-dev --json', inventory);

        assert.deepEqual(setup.log().map(({ args }) => args.join(' ')), expectedCommands);
        assert.match(next, /marketplace root.*Modified/u);
        assert.match(next, /v0\.10\.2.*docs\/usage\.md#replace-an-older-codex-plugin/u);
        assert.ok(next.endsWith(review));
    });
}

test('Codex setup resolves aliases of the selected root and dedicated directory', (t) => {
    const setup = fixture(t);
    const project = setup.project('aliases');
    const { catalog, plugin } = setup.registerRoot({ enabled: true });
    const alias = join(setup.client, 'alias');

    symlinkSync(catalog.root, alias, 'dir');
    plugin.source.path = alias;
    writeFileSync(join(setup.client, 'plugin.json'), JSON.stringify(plugin));

    assert.match(JSON.parse(project.run('add-to-codex').stdout).next, /marketplace root/u);

    mkdirSync(join(catalog.root, 'plugins/ai-devkit'), { recursive: true });
    plugin.source.path = join(alias, 'plugins/ai-devkit');
    writeFileSync(join(setup.client, 'plugin.json'), JSON.stringify(plugin));

    assert.equal(JSON.parse(project.run('add-to-codex').stdout).next, review);
});

function assertUnknown(result, project, client, status) {
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, '');
    assert.ok(!result.stdout.includes(client));
    assert.doesNotMatch(result.stdout, /Private inventory error|marketplace root|v0\.10\.2/u);
    const { next, ...outcome } = JSON.parse(result.stdout);

    assert.deepEqual(outcome, { plugin: pluginId, pluginStatus: status, projectUpdated: true });
    assert.match(next, /Could not determine the plugin layout.*Modified.*check the source manually/u);
    assert.ok(next.endsWith(review));
    assert.deepEqual(project.adapter().profiles, ['codex']);
}

test('Codex setup reports unknown for ambiguous identities or unrecognized local sources', (t) => {
    const setup = fixture(t);
    const { catalog, plugin } = setup.registerRoot({ enabled: true });
    const custom = join(catalog.root, 'custom');
    const lookalike = join(catalog.root, 'plugins/ai-devkit-backup');
    const file = join(catalog.root, 'file');
    const local = (path) => ({ ...plugin, source: { source: 'local', path } });

    mkdirSync(custom);
    mkdirSync(join(catalog.root, 'plugins/ai-devkit'), { recursive: true });
    mkdirSync(lookalike);
    writeFileSync(file, '');

    for (const [name, installed, registered = catalog] of [
        ['missing-source', { ...plugin, source: undefined }],
        ['missing-root', plugin, { ...catalog, root: undefined }],
        ['relative', local('./plugins/ai-devkit')],
        ['remote', { ...plugin, source: { source: 'git', path: catalog.root } }],
        ['other-name', { ...plugin, name: 'other' }],
        ['other-marketplace', { ...plugin, marketplaceName: 'other' }],
        ['other-origin', { ...plugin, marketplaceSource: { sourceType: 'local', source: custom } }],
        ['missing-catalog', plugin, []],
        ['multiple-catalogs', plugin, [catalog, { ...catalog, root: custom }]],
        ['multiple-plugins', [plugin, local(custom)]],
        ['custom', local(custom)],
        ['prefix', local(lookalike)],
        ['file', local(file)],
        ['unavailable-source', local(join(catalog.root, 'missing'))],
        ['unavailable-root', plugin, { ...catalog, root: join(catalog.root, 'missing') }],
    ]) {
        const project = setup.project(name);

        writeFileSync(join(setup.client, 'plugin.json'), JSON.stringify(installed));
        writeFileSync(join(setup.client, 'catalog.json'), JSON.stringify(registered));

        assertUnknown(project.run('add-to-codex'), project, setup.client, 'reused');
    }
});

test('an inaccessible catalog root cannot establish the plugin layout', {
    skip: !process.getuid?.() && 'Requires an unprivileged POSIX user',
}, (t) => {
    const setup = fixture(t);
    const project = setup.project('inaccessible');
    const { catalog } = setup.registerRoot({ enabled: true });

    chmodSync(catalog.root, 0o000);

    try {
        assertUnknown(project.run('add-to-codex'), project, setup.client, 'reused');
    } finally {
        chmodSync(catalog.root, 0o700);
    }
});

test('Codex setup tolerates only optional marketplace lookup failures on install and reuse', (t) => {
    const setup = fixture(t);

    for (const status of ['installed', 'reused']) {
        const project = setup.project(status);
        const result = project.run('add-to-codex', { FIXTURE_REFRESH_FAILURE: '1' });

        assertUnknown(result, project, setup.client, status);
    }

    assert.equal(setup.log().filter(({ args }) => args.join(' ') === 'plugin marketplace list --json').length, 3);
});

test('failed required inventories and unconfirmed activation leave the project opted out', (t) => {
    const setup = fixture(t);
    const project = setup.project('required');
    const previous = project.adapter();

    for (const command of ['plugin list --marketplace svchk-dev --json', 'plugin marketplace list --json']) {
        const failed = project.run('add-to-codex', { FIXTURE_FAILURE: command });

        assert.equal(failed.status, 1);
        assert.match(failed.stderr, /codex plugin .*failed/u);
        assert.deepEqual(project.adapter(), previous);
    }

    const disabled = project.run('add-to-codex', { FIXTURE_DISABLED: '1' });

    assert.equal(disabled.status, 1);
    assert.match(disabled.stderr, /Enable ai-devkit@svchk-dev/u);
    assert.deepEqual(project.adapter(), previous);
});

test('a failed plugin installation preserves the adapter and retries with the registered catalog', (t) => {
    const setup = fixture(t);
    const project = setup.project('retry');
    const previous = project.adapter();

    const failed = project.run('add-to-codex', { FIXTURE_FAILURE: 'plugin add ai-devkit@svchk-dev --json' });

    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /codex plugin add/u);
    assert.deepEqual(project.adapter(), previous);

    const retried = project.run('add-to-codex');

    assert.equal(retried.status, 0, retried.stderr);
    assert.deepEqual(project.adapter().profiles, ['codex']);
    assert.equal(setup.log().filter(({ args }) => args[0] === 'clone').length, 1);
});

test('Codex setup rejects an unexpected release identity before registering a catalog', (t) => {
    const setup = fixture(t);
    const project = setup.project('mismatch');
    const previous = project.adapter();

    const failed = project.run('add-to-codex', { FIXTURE_TAG_REFERENCE: 'b'.repeat(40) });

    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /tag does not match/u);
    assert.deepEqual(project.adapter(), previous);
    assert.ok(setup.log().every(({ args }) => !args.includes('add')));
});

test('Codex setup uses a temporary path below an empty Git marker', (t) => {
    const setup = fixture(t);
    const project = setup.project('placeholder');
    const temporaryRoot = join(dirname(project.root), 'temporary');
    const temporaryDirectory = join(temporaryRoot, 'sessions');

    mkdirSync(join(temporaryRoot, '.git'), { recursive: true });
    mkdirSync(temporaryDirectory);

    const installed = project.run('add-to-codex', { TMPDIR: temporaryDirectory });

    assert.equal(installed.status, 0, installed.stderr);
    assert.deepEqual(project.adapter().profiles, ['codex']);
    const codexCalls = setup.log().filter(({ name }) => name === 'codex');
    const canonicalTemporaryDirectory = realpathSync(temporaryDirectory);

    assert.ok(codexCalls.length > 0);
    assert.ok(codexCalls.every(({ cwd }) => dirname(cwd) === canonicalTemporaryDirectory));
    assert.deepEqual(readdirSync(temporaryDirectory), []);
});

test('Codex setup keeps the user profile and subprocess working directory outside the project', (t) => {
    const setup = fixture(t);
    const project = setup.project('scope');
    const previous = project.adapter();

    const localClient = project.run('add-to-codex', { CODEX_HOME: join(project.root, '.codex') });
    const localTemporaryDirectory = project.run('add-to-codex', { TMPDIR: project.root });

    assert.equal(localClient.status, 1);
    assert.match(localClient.stderr, /CODEX_HOME must be outside/u);
    assert.equal(localTemporaryDirectory.status, 1);
    assert.match(localTemporaryDirectory.stderr, /temporary directory must be outside/u);

    mkdirSync(setup.client);
    symlinkSync(project.root, join(setup.client, 'ai-devkit'), 'dir');

    const redirectedCatalog = project.run('add-to-codex');

    assert.equal(redirectedCatalog.status, 1);
    assert.match(redirectedCatalog.stderr, /catalog directory must stay inside/u);

    const checkout = dirname(project.root);
    const git = spawnSync('git', ['init', '--quiet', checkout], { encoding: 'utf8' });

    assert.equal(git.status, 0, git.stderr);

    const nestedProject = project.run('add-to-codex');

    assert.equal(nestedProject.status, 1);
    assert.match(nestedProject.stderr, /from the Git repository root/u);
    assert.deepEqual(project.adapter(), previous);
    assert.ok(!existsSync(join(setup.client, 'commands.jsonl')));
    assert.deepEqual(readdirSync(project.root).sort(), ['.devkit', 'composer.json', 'composer.lock', 'vendor']);
});

test('Codex setup refuses a separate checkout despite an empty nested Git marker', (t) => {
    const setup = fixture(t);
    const project = setup.project('consumer');
    const previous = project.adapter();
    const checkout = join(dirname(project.root), 'checkout');
    const gitDirectory = checkout + '-metadata';
    const git = spawnSync('git', [
        'init', '--quiet', '--separate-git-dir=' + gitDirectory, checkout,
    ], { encoding: 'utf8' });

    assert.equal(git.status, 0, git.stderr);

    const temporaryDirectory = join(checkout, 'temporary');

    mkdirSync(join(temporaryDirectory, '.git'), { recursive: true });

    const result = project.run('add-to-codex', { TMPDIR: temporaryDirectory });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /temporary directory must be outside/u);
    assert.deepEqual(project.adapter(), previous);
    assert.ok(!existsSync(setup.client));
});
