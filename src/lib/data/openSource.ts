export type PullRequestStatus = 'merged' | 'proposed';

export type PullRequest = {
	number: number;
	title: string;
	url: string;
	status: PullRequestStatus;
};

export type Contribution = {
	project: string;
	repo: string;
	url: string;
	summary: string;
	pullRequests: PullRequest[];
};

export type MaintainedPackage = {
	name: string;
	url: string;
	description: string;
};

const pr = (repo: string, number: number, title: string, status: PullRequestStatus = 'merged'): PullRequest => ({
	number,
	title,
	url: `https://github.com/${repo}/pull/${number}`,
	status
});

export const contributions: Contribution[] = [
	{
		project: 'flutter_edge_ai · builtin_ai',
		repo: 'DenisovAV/flutter_edge_ai',
		url: 'https://github.com/DenisovAV/flutter_edge_ai',
		summary:
			'Rebuilt the builtin_ai package on top of flutter_local_ai, wrote its codelab and keep it in sync with new releases.',
		pullRequests: [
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
		pullRequests: [
			pr('nizwar/openvpn_flutter', 152, 'Document macOS system extension setup'),
			pr('nizwar/openvpn_flutter', 151, 'Add macOS support')
		]
	},
	{
		project: 'Flutter',
		repo: 'flutter/flutter',
		url: 'https://github.com/flutter/flutter',
		summary: 'Proposed an OpenGL/GTK renderer switch to opt out of the Wayland subsurface on Linux.',
		pullRequests: [
			pr(
				'flutter/flutter',
				196530,
				'[Linux] Add FLUTTER_LINUX_RENDERER=opengl-gtk to opt out of the Wayland subsurface',
				'proposed'
			)
		]
	}
];

export const maintainedPackages: MaintainedPackage[] = [
	{
		name: 'flutter_local_ai',
		url: 'https://github.com/kekko7072/flutter_local_ai',
		description: 'On-device AI for Flutter through native OS APIs, with zero model downloads.'
	},
	{
		name: 'dart_rl',
		url: 'https://github.com/kekko7072/dart_rl',
		description: 'Reinforcement learning algorithms (Q-Learning, SARSA, Expected SARSA) in pure Dart.'
	},
	{
		name: 'garld',
		url: 'https://github.com/kekko7072/garld',
		description: 'Local dashboard for self-hosted GitHub Actions runners: CLI, window and menu-bar item.'
	}
];
