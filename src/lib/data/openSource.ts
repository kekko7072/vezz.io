export type ContributionStatus = 'merged' | 'proposed' | 'reported';

export type ContributionItem = {
	kind: 'pr' | 'issue';
	number: number;
	title: string;
	url: string;
	status: ContributionStatus;
};

export type Contribution = {
	project: string;
	repo: string;
	url: string;
	summary: string;
	/** Optional role in the upstream project, e.g. package maintainer. */
	role?: string;
	items: ContributionItem[];
};

export type MaintainedPackage = {
	name: string;
	url: string;
	description: string;
};

/** The featured project, which has its own section right after the hero. */
export const mainProject = {
	name: 'Universal Local AI',
	tagline: 'Native AI, any language: on-device inference through the OS APIs, from Flutter, Rust, Python and TypeScript.',
	href: '/universal-local-ai',
	repoUrl: 'https://github.com/kekko7072/universal_local_ai'
};

/**
 * Doppio has its own site, so the home page only links to it. It is
 * source-available (PolyForm Noncommercial 1.0.0), not open source.
 */
export const doppio = {
	name: 'Doppio',
	tagline:
		'The Universal USB: a tiny dongle that turns your phone, or your AI agent, into a real USB keyboard, trackpad or gamepad. In development.',
	license: 'Source-available: free for noncommercial use (PolyForm Noncommercial 1.0.0).',
	href: 'https://doppio.vezz.io/'
};

const pr = (repo: string, number: number, title: string, status: ContributionStatus = 'merged'): ContributionItem => ({
	kind: 'pr',
	number,
	title,
	url: `https://github.com/${repo}/pull/${number}`,
	status
});

const issue = (repo: string, number: number, title: string): ContributionItem => ({
	kind: 'issue',
	number,
	title,
	url: `https://github.com/${repo}/issues/${number}`,
	status: 'reported'
});

/**
 * Upstream contributions, from `gh search prs/issues --author kekko7072`
 * outside Kekko's own repos and orgs. Support questions, friends' and
 * university repos are left out on purpose.
 */
export const contributions: Contribution[] = [
	{
		project: 'flutter_edge_ai · builtin_ai',
		repo: 'DenisovAV/flutter_edge_ai',
		url: 'https://github.com/DenisovAV/flutter_edge_ai',
		role: 'Package maintainer',
		summary:
			'Maintainer of the builtin_ai package: rebuilt it on top of flutter_local_ai, wrote its codelab and keep it in sync with new releases.',
		items: [
			pr('DenisovAV/flutter_edge_ai', 951, 'fix(builtin_ai): track web session context overflow'),
			pr('DenisovAV/flutter_edge_ai', 816, 'chore(builtin_ai): release 0.4.1 with flutter_local_ai 0.4.0'),
			pr('DenisovAV/flutter_edge_ai', 716, 'chore(builtin_ai): support flutter_local_ai 0.3.0'),
			pr('DenisovAV/flutter_edge_ai', 653, 'Add built-in AI Flutter codelab'),
			pr('DenisovAV/flutter_edge_ai', 521, 'refactor(builtin_ai): rebuild on flutter_local_ai, drop the native layer')
		]
	},
	{
		project: 'openvpn_flutter',
		repo: 'nizwar/openvpn_flutter',
		url: 'https://github.com/nizwar/openvpn_flutter',
		summary: 'Brought the OpenVPN plugin to macOS and documented the system extension setup.',
		items: [
			pr('nizwar/openvpn_flutter', 152, 'Document macOS system extension setup'),
			pr('nizwar/openvpn_flutter', 151, 'Add macOS support')
		]
	},
	{
		project: 'Flutter',
		repo: 'flutter/flutter',
		url: 'https://github.com/flutter/flutter',
		summary:
			'Diagnosed a startup freeze of Flutter apps on Raspberry Pi under Wayland and proposed an OpenGL/GTK renderer switch to work around it.',
		items: [
			pr(
				'flutter/flutter',
				196530,
				'[Linux] Add FLUTTER_LINUX_RENDERER=opengl-gtk to opt out of the Wayland subsurface',
				'proposed'
			),
			issue(
				'flutter/flutter',
				196529,
				'[Linux][Wayland] App intermittently freezes at startup on Raspberry Pi (labwc, Mesa V3D)'
			)
		]
	}
];

/** Kekko's own open-source packages, other than the Universal Local AI family. */
export const maintainedPackages: MaintainedPackage[] = [
	{
		name: 'dart_typescript_builder',
		url: 'https://github.com/kekko7072/dart_typescript_builder',
		description: 'Compiles a Dart package into an npm package with TypeScript declarations, like wasm-pack for Dart.'
	},
	{
		name: 'dart_rl',
		url: 'https://pub.dev/packages/dart_rl',
		description:
			'Reinforcement learning in pure Dart: Q-Learning, SARSA, Expected SARSA and Contextual Thompson Sampling for ranking and recommendations.'
	},
	{
		name: 'garld',
		url: 'https://github.com/kekko7072/garld',
		description: 'Local dashboard for self-hosted GitHub Actions runners: CLI, window and menu-bar item.'
	}
];
