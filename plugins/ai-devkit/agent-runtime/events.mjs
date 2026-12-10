export const reviewerTools = new Set([
    'Agent', 'spawn_agent', 'collaborationspawn_agent', 'collaboration.spawn_agent',
    'collaborationfollowup_task', 'collaboration.followup_task',
    'collaborationlist_agents', 'collaboration.list_agents', 'list_agents',
]);

function shellCommands(source) {
    const commands = [];
    let words = [];
    let word = '';
    let quote = null;
    let escaped = false;
    let comment = false;
    let writes = false;
    const flushWord = () => { if (word) words.push(word); word = ''; };
    const flushCommand = () => {
        flushWord();
        if (words.length) commands.push({ words, writes });
        words = [];
        writes = false;
    };

    for (const character of source) {
        if (comment) {
            if (character === '\n') { comment = false; flushCommand(); }

            continue;
        }

        if (escaped) {
            word += character;
            escaped = false;

            continue;
        }

        if (character === '\\' && quote !== "'") {
            escaped = true;

            continue;
        }

        if (quote) {
            if (character === quote) quote = null;
            else word += character;

            continue;
        }

        if (character === '#' && !word) { comment = true; continue; }
        if (character === "'" || character === '"') {
            quote = character;

            continue;
        }

        if (character === '>') writes = true;

        if (/[;&|\n]/u.test(character)) {
            flushCommand();

            continue;
        }

        if (/\s/u.test(character)) {
            flushWord();

            continue;
        }

        word += character;
    }

    if (quote || escaped) return [];

    flushCommand();

    return commands;
}

export function supportedWrite(event) {
    if (/(?:apply_patch|Edit|Write)$/u.test(event.tool_name ?? '')) return true;
    if (!/(?:Bash|exec_command)$/u.test(event.tool_name ?? '')) return false;

    const input = event.tool_input;
    const command = typeof input === 'string' ? input : input?.command ?? input?.cmd ?? '';

    return typeof command === 'string' && shellCommands(command).some(({ words, writes }) =>
        writes || ['cp', 'mv', 'rm', 'mkdir', 'touch', 'tee', 'install', 'rsync'].includes(words[0])
        || (['sed', 'perl'].includes(words[0]) && words.slice(1).some((word) => /^-[^-]*i/u.test(word)))
        || (words[0] === 'make' && words.includes('format')));
}

export function relevantEvent(event) {
    if (!['PreToolUse', 'PostToolUse'].includes(event.hook_event_name)) return true;
    if (event.hook_event_name === 'PostToolUse' && reviewerTools.has(event.tool_name)) return true;

    return supportedWrite(event);
}
