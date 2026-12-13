#!/usr/bin/env node
// Syncs the Universal Local AI package versions shown on the site with the
// public registries (pub.dev, crates.io, PyPI, npm).
//
// It only touches release facts: `version`, the `verifiedOn` date and, when a
// prepared package appears on its registry for the first time, its status,
// registry link and install label. Capabilities, platform support and prose
// stay manual: the pull request opened by CI asks for that review.
//
// Usage: node scripts/sync-ula-versions.mjs [--dry-run]
// Writes a Markdown summary of the changes to $ULA_SYNC_SUMMARY when set.

import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const DATA_FILE = fileURLToPath(new URL('../src/lib/data/universal-local-ai.ts', import.meta.url));
const dryRun = process.argv.includes('--dry-run');
const approvalPath = process.env.ULA_APPROVED_README;
const rowName = /^\w[\w_]*$/;

function approvedVersions(readme) {
	const chunks = readme.split('<!-- registry-status:start -->');
	if (chunks.length !== 2) throw new Error('Umbrella registry table start marker missing or duplicated');
	const parts = chunks[1].split('<!-- registry-status:end -->');
	if (parts.length !== 2) throw new Error('Umbrella registry table end marker missing or duplicated');
	const versions = new Map();
	for (const line of parts[0].split('\n')) {
		const cells = line.split('|');
		if (cells.length !== 6) continue;
		const name = cells[2].trim().replace(/^`|`$/g, '');
		if (!rowName.test(name) || !TRACKED.some((p) => p.name === name)) continue;
		if (versions.has(name)) throw new Error('Duplicate approved registry row: ' + name);
		versions.set(name, cells[4].trim());
	}
	for (const p of TRACKED) {
		const version = versions.get(p.name);
		if (!version || (!isStable(version) && !['Planned', 'Prepared'].includes(version))) {
			throw new Error('Missing or invalid approved registry row: ' + p.name);
		}
	}
	return versions;
}

/** Packages tracked on a registry, keyed by their `name` in the data file. */
const TRACKED = [
	{
		name: 'dart_local_ai',
		registry: 'pub.dev',
		url: 'https://pub.dev/packages/dart_local_ai',
		latest: async () => {
			const data = await getJson('https://pub.dev/api/packages/dart_local_ai', { allow404: true });
			if (!data?.latest?.version) return;
			const publisher = await getJson('https://pub.dev/api/packages/dart_local_ai/publisher', {
				allow404: true
			});
			if (publisher?.publisherId !== 'vezz.io') {
				throw new Error('Dart package is not published by the verified vezz.io publisher');
			}
			return data.latest.version;
		}
	},
	{
		name: 'flutter_local_ai',
		registry: 'pub.dev',
		url: 'https://pub.dev/packages/flutter_local_ai',
		latest: async () => (await getJson('https://pub.dev/api/packages/flutter_local_ai')).latest?.version
	},
	{
		name: 'rust_local_ai',
		registry: 'crates.io',
		url: 'https://crates.io/crates/rust_local_ai',
		latest: async () =>
			(await getJson('https://crates.io/api/v1/crates/rust_local_ai')).crate?.max_stable_version
	},
	{
		name: 'python_local_ai',
		registry: 'PyPI',
		url: 'https://pypi.org/project/python-local-ai/',
		latest: async () => (await getJson('https://pypi.org/pypi/python-local-ai/json')).info?.version
	},
	{
		name: 'typescript_local_ai',
		registry: 'npm',
		url: 'https://www.npmjs.com/package/typescript_local_ai',
		latest: async () => {
			const data = await getJson('https://registry.npmjs.org/typescript_local_ai', { allow404: true });
			return data?.['dist-tags']?.latest;
		}
	}
];

async function getJson(url, { allow404 = false } = {}) {
	const response = await fetch(url, {
		headers: { 'User-Agent': 'vezz.io-ula-sync (+https://github.com/kekko7072/vezz.io)', Accept: 'application/json' },
		signal: AbortSignal.timeout(20_000)
	});
	if (allow404 && response.status === 404) return null;
	if (!response.ok) throw new Error(`${url} answered ${response.status}`);
	return response.json();
}

/** Compares two x.y.z versions; prerelease tags rank below the release. */
function compareVersions(a, b) {
	const parse = (v) => {
		const [core, pre = ''] = v.split('-', 2);
		return { parts: core.split('.').map((n) => Number.parseInt(n, 10) || 0), pre };
	};
	const x = parse(a);
	const y = parse(b);
	for (let i = 0; i < Math.max(x.parts.length, y.parts.length); i++) {
		const d = (x.parts[i] ?? 0) - (y.parts[i] ?? 0);
		if (d !== 0) return Math.sign(d);
	}
	if (x.pre === y.pre) return 0;
	if (!x.pre) return 1;
	if (!y.pre) return -1;
	return x.pre < y.pre ? -1 : 1;
}

const isStable = (v) => /^\d+\.\d+\.\d+$/.test(v);

/** Returns [start, end) of the object literal that declares `name: '<pkg>'`. */
function packageBlock(source, pkg) {
	const marker = source.indexOf(`name: '${pkg}'`);
	if (marker === -1) throw new Error(`Package ${pkg} not found in ${DATA_FILE}`);
	const start = source.lastIndexOf('\n\t{', marker);
	const next = source.indexOf('\n\t{', marker);
	const end = next === -1 ? source.indexOf('\n];', marker) : next;
	return [start, end];
}

function replaceOnce(block, pattern, replacement, what) {
	if (!pattern.test(block)) throw new Error(`Could not find ${what}`);
	return block.replace(pattern, replacement);
}

async function main() {
	let source = await readFile(DATA_FILE, 'utf8');
	const changes = [];
	const approved = approvalPath ? approvedVersions(await readFile(approvalPath, 'utf8')) : null;
	const warnings = [];

	for (const pkg of TRACKED) {
		let latest;
		try {
			latest = await pkg.latest();
		} catch (error) {
			warnings.push(`${pkg.name}: ${pkg.registry} lookup failed (${error.message})`);
			continue;
		}
		if (!latest) continue; // Not published yet.
		if (!isStable(latest)) {
			warnings.push(`${pkg.name}: ignoring non-stable ${latest}`);
			continue;
		}

		if (approved && latest !== approved.get(pkg.name)) {
			warnings.push(pkg.name + ': ' + latest + ' is not the version approved in the umbrella README');
			continue;
		}

		const [start, end] = packageBlock(source, pkg.name);
		let block = source.slice(start, end);
		const current = block.match(/\n\t\tversion: '([^']+)'/)?.[1];
		const status = block.match(/\n\t\tstatus: '([^']+)'/)?.[1];
		const firstPublish = status !== 'published';

		if (!firstPublish && current && compareVersions(latest, current) <= 0) continue;

		if (current) {
			block = replaceOnce(block, /(\n\t\tversion: ')[^']+(')/, `$1${latest}$2`, `${pkg.name} version`);
		} else if (firstPublish && pkg.name === 'dart_local_ai') {
			block = replaceOnce(
				block,
				/(\n\t\tstatus: '[^']+',)/,
				() => "\n\t\tstatus: 'planned',\n\t\tversion: '" + latest + "',",
				"planned Dart status"
			);
		} else {
			throw new Error("Missing version field for " + pkg.name);
		}

		if (pkg.name === 'rust_local_ai') {
			const minor = latest.split('.').slice(0, 2).join('.');
			block = block.replace(/(rust_local_ai = ")[^"]+(")/, `$1${minor}$2`);
		}

		if (firstPublish) {
			block = replaceOnce(block, /(\n\t\tstatus: ')[^']+(')/, `$1published$2`, `${pkg.name} status`);
			block = replaceOnce(
				block,
				/(\n\t\tstatusNote: ')[^']*(')/,
				`$1Published on ${pkg.registry}.$2`,
				`${pkg.name} statusNote`
			);
			block = replaceOnce(
				block,
				/(\n\t\tregistry: )\{[^}]*\}/,
				`$1{ name: '${pkg.registry}', url: '${pkg.url}' }`,
				`${pkg.name} registry`
			);
			block = block.replace(/label: 'Terminal \(once published\)'/, `label: 'Terminal'`);
		}

		source = source.slice(0, start) + block + source.slice(end);
		changes.push({
			name: pkg.name,
			registry: pkg.registry,
			url: pkg.url,
			from: firstPublish ? `${current ?? '–'} (${status})` : current,
			to: latest,
			firstPublish
		});
	}

	if (changes.length > 0) {
		const today = new Date().toISOString().slice(0, 10);
		source = source.replace(/(verifiedOn: ')[^']+(')/, `$1${today}$2`);
		if (!dryRun) await writeFile(DATA_FILE, source);
	}

	const lines = [];
	if (changes.length === 0) {
		lines.push(warnings.length ? 'Universal Local AI: no eligible site updates.' : 'Universal Local AI: the site already shows the latest registry versions.');
	} else {
		lines.push('| Package | Registry | Site | Registry latest |', '|---|---|---|---|');
		for (const c of changes) {
			lines.push(`| \`${c.name}\` | [${c.registry}](${c.url}) | ${c.from} | **${c.to}**${c.firstPublish ? ' (first publish)' : ''} |`);
		}
	}
	for (const w of warnings) lines.push('', `> ⚠️ ${w}`);
	const text = lines.join('\n') + '\n';
	console.log(text);

	if (process.env.ULA_SYNC_SUMMARY) await appendFile(process.env.ULA_SYNC_SUMMARY, text);
	if (process.env.GITHUB_OUTPUT) {
		const names = changes.map((c) => `${c.name} ${c.to}`).join(', ');
		await appendFile(process.env.GITHUB_OUTPUT, `changed=${changes.length > 0}\npackages=${names}\n`);
	}
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
