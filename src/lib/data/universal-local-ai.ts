// Universal Local AI: the single source of package data for the site.
//
// Every version, status and platform claim here was checked against the
// package's own README, its manifest and its registry. Update this file when a
// package ships; never list a capability its README does not verify.

export const ECOSYSTEM = {
	name: 'Universal Local AI',
	tagline: 'Native AI, any language.',
	motto: 'Write for your language. Run AI locally.',
	description:
		'An open-source ecosystem that makes local and operating-system-native AI accessible from the languages and frameworks developers already use. Instead of learning a different native AI API for every platform, use an idiomatic library for your ecosystem.',
	repoUrl: 'https://github.com/kekko7072/universal_local_ai',
	/** Date the versions and statuses below were last checked against the registries. */
	verifiedOn: '2026-12-25',
	principles: [
		{
			title: 'Universal',
			text: 'One ecosystem across languages and frameworks: shared vocabulary and conformance expectations, without forcing every language into the same syntax.'
		},
		{
			title: 'Local',
			text: 'Inference stays on the device whenever the backend supports it. Availability is a runtime fact, checked on the device.'
		},
		{
			title: 'Native',
			text: 'Prefer the AI the operating system already provides, so apps do not manage model files. Every package reports what the running backend can actually do.'
		},
		{
			title: 'Open',
			text: 'Developed in the open. Each package evolves and releases independently, with its own idiomatic API.'
		}
	]
} as const;

/** Whether a package takes a route today, will once released, or is planned to. */
export type RouteState = 'today' | 'unreleased' | 'planned';

export type Route = {
	name: string;
	role: string;
	reaches: string;
	usedBy: { name: string; state: RouteState }[];
};

/**
 * How packages reach native AI. Mark a package `today` only once a public
 * release takes that route.
 */
export const ROUTES: Route[] = [
	{
		name: 'Rust core',
		role: 'Where shared behaviour lives: sessions, streaming, cancellation, errors and safety rules.',
		reaches: 'macOS, Windows, Ubuntu and local servers',
		usedBy: [
			{ name: 'Rust', state: 'today' },
			{ name: 'Python', state: 'today' },
			{ name: 'Node.js', state: 'unreleased' },
			{ name: 'Dart', state: 'planned' },
			{ name: 'Flutter on Windows and Linux', state: 'planned' }
		]
	},
	{
		name: 'Native bridges',
		role: 'Swift for Apple and Kotlin for Android, where the vendor API only exists in that language.',
		reaches: 'iOS, macOS and Android',
		usedBy: [
			{ name: 'Flutter', state: 'today' },
			{ name: 'One Swift library shared with the Rust core', state: 'planned' }
		]
	},
	{
		name: 'Browser API',
		role: 'Chrome already offers a JavaScript API, so these packages call it directly.',
		reaches: 'Chrome',
		usedBy: [
			{ name: 'TypeScript', state: 'unreleased' },
			{ name: 'Flutter on the web', state: 'today' }
		]
	}
];

export const ROUTE_STATE_LABELS: Record<RouteState, string> = {
	today: 'today',
	unreleased: 'not released yet',
	planned: 'planned'
};

/** How one change reaches every package built on the core. */
export const UPDATE_STEPS = [
	{
		title: 'A platform changes',
		text: 'Windows is replacing Phi Silica with Aion Instruct, for example.'
	},
	{
		title: 'The core changes once',
		text: 'The adapter in Rust is updated and tested on macOS, Windows and Linux.'
	},
	{
		title: 'The bridge carries it',
		text: 'Node.js uses a small JSON bridge that Dart will share, so a new feature needs no new native function there. Python binds the core directly.'
	},
	{
		title: 'Each package ships it',
		text: 'A package moves to the new core, runs its own tests and releases when it is ready.'
	}
];

/** Release state of a package. */
export type PackageStatus = 'published' | 'prepared' | 'planned';

/**
 * How far a backend is verified on a platform.
 * - supported: implemented, tested and documented as working.
 * - beta: implemented and built in CI, not yet run against a real model there.
 * - pending: adapter exists but depends on an unpublished piece, so it reports unavailable.
 * - planned: on the roadmap, nothing implemented.
 */
export type SupportLevel = 'supported' | 'beta' | 'pending' | 'planned';

export type PlatformId = 'apple' | 'android' | 'windows' | 'linux' | 'web' | 'node' | 'server';

export type Platform = {
	id: PlatformId;
	name: string;
	detail: string;
};

export const PLATFORMS: Platform[] = [
	{ id: 'apple', name: 'Apple', detail: 'iOS · macOS' },
	{ id: 'android', name: 'Android', detail: 'Gemini Nano' },
	{ id: 'windows', name: 'Windows', detail: 'Windows 11' },
	{ id: 'linux', name: 'Linux', detail: 'Ubuntu' },
	{ id: 'web', name: 'Web', detail: 'Chrome' },
	{ id: 'node', name: 'Node.js', detail: 'Any OS' },
	{ id: 'server', name: 'Local server', detail: 'Any OS' }
];

export type PlatformSupport = {
	platform: PlatformId;
	level: SupportLevel;
	/** The native API or runtime the package uses on this platform. */
	backend: string;
	/** Short qualification shown next to the level. */
	note?: string;
};

export type CodeSample = {
	language: string;
	/** Label for the code block, e.g. a file name or "Terminal". */
	label: string;
	code: string;
};

export type LocalAiPackage = {
	/** URL segment: /universal-local-ai/<slug>. */
	slug: string;
	name: string;
	ecosystem: string;
	summary: string;
	status: PackageStatus;
	/** Latest version on the registry, or the prepared version when unpublished. */
	version?: string;
	statusNote: string;
	registry: { name: string; url?: string };
	repoUrl?: string;
	docsUrl?: string;
	license?: string;
	requirements?: string;
	install?: CodeSample;
	usage?: CodeSample;
	/** Extra facts for the package page (framework entry points, bindings...). */
	highlights: string[];
	support: PlatformSupport[];
};

export const PACKAGES: LocalAiPackage[] = [
	{
		slug: 'flutter',
		name: 'flutter_local_ai',
		ecosystem: 'Flutter',
		summary:
			'One Dart API for the AI built into iOS, macOS, Android, Windows and Chrome: text generation, streaming, structured output, tool calls and generative UI.',
		status: 'published',
		version: '0.6.1',
		statusNote: 'Published on pub.dev, with automatic GitHub releases.',
		registry: { name: 'pub.dev', url: 'https://pub.dev/packages/flutter_local_ai' },
		repoUrl: 'https://github.com/kekko7072/flutter_local_ai',
		docsUrl: 'https://pub.dev/documentation/flutter_local_ai/latest/',
		license: 'MIT',
		requirements: 'Flutter 3.44+ / Dart 3.12+',
		install: { language: 'bash', label: 'Terminal', code: 'flutter pub add flutter_local_ai' },
		usage: {
			language: 'dart',
			label: 'main.dart',
			code: `await LocalAi.ensureReady(onProgress: (p) => debugPrint('$p%'));

final model = await LocalAiModel.create(maxTokens: 4096);
final session = await model.openSession(systemInstruction: 'Be concise.');

await session.addQueryChunk('Summarize this in one line: ...');
await for (final chunk in session.getResponseAsync()) {
  stdout.write(chunk);
}

await session.close();
await model.close();`
		},
		highlights: [
			'Uses OS-managed models through native APIs: no model checkpoint bundled in the app.',
			'Two surfaces, one implementation: the one-shot FlutterLocalAi API and the LocalAiModel / LocalAiSession session API.',
			'Structured JSON output on Apple, Windows and Chrome; native tool calls on Apple; generative UI with genui on Apple and Android.',
			'Capabilities are runtime facts: ask the device with LocalAi.capabilities().'
		],
		support: [
			{
				platform: 'apple',
				level: 'supported',
				backend: 'Apple Foundation Models',
				note: 'OS 26+, eligible hardware, Apple Intelligence on'
			},
			{
				platform: 'android',
				level: 'supported',
				backend: 'ML Kit GenAI (Gemini Nano)',
				note: 'API 26+, compatible device with AICore'
			},
			{
				platform: 'windows',
				level: 'beta',
				backend: 'Windows language model',
				note: 'Compiles in CI; inference unverified on a qualifying device'
			},
			{
				platform: 'web',
				level: 'supported',
				backend: 'Chrome Prompt API (Gemini Nano)',
				note: 'Stable desktop Chrome 148+'
			}
		]
	},
	{
		slug: 'rust',
		name: 'rust_local_ai',
		ecosystem: 'Rust',
		summary:
			'A unified async Rust interface to the AI provided or managed by the operating system. It never silently downloads a model or starts an inference service.',
		status: 'published',
		version: '0.3.0',
		statusNote: 'Published on crates.io. Native core for the Python bindings.',
		registry: { name: 'crates.io', url: 'https://crates.io/crates/rust_local_ai' },
		repoUrl: 'https://github.com/kekko7072/rust_local_ai',
		docsUrl: 'https://docs.rs/rust_local_ai',
		license: 'MIT or Apache-2.0',
		install: {
			language: 'toml',
			label: 'Cargo.toml',
			code: `[dependencies]
rust_local_ai = "0.3"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
futures-util = "0.3"`
		},
		usage: {
			language: 'rust',
			label: 'main.rs',
			code: `use rust_local_ai::{detect, GenerationConfig};

#[tokio::main]
async fn main() -> rust_local_ai::Result<()> {
    let model = detect().await?;
    let availability = model.availability().await;
    if !availability.available {
        eprintln!("Local AI unavailable: {:?}", availability.reason);
        return Ok(());
    }

    let session = model.open_session(Some("You are a helpful assistant.")).await?;
    session.add_query_chunk("Explain reinforcement learning simply.").await?;
    let response = session.generate(GenerationConfig::default()).await?;
    println!("{}", response.text);
    session.close().await?;
    Ok(())
}`
		},
		highlights: [
			'Prefers OS-native AI, then distribution-managed AI, then an explicitly configured local provider.',
			'model.prepare() is the only call that may start a model download (on Windows), after the user agrees.',
			'Typed errors and capability checks: absent features return UnsupportedCapability instead of failing silently.',
			'Optional features: testing (deterministic FakeBackend), genui and a2ui.'
		],
		support: [
			{
				platform: 'apple',
				level: 'beta',
				backend: 'Apple Foundation Models',
				note: 'macOS 26+ with Apple Intelligence'
			},
			{
				platform: 'windows',
				level: 'beta',
				backend: 'Windows language model (Windows App SDK)',
				note: 'Copilot+ PC or supported GPU, 25H2+, packaged app'
			},
			{
				platform: 'linux',
				level: 'supported',
				backend: 'Ubuntu inference snaps',
				note: 'An installed snap such as qwen3'
			},
			{
				platform: 'server',
				level: 'supported',
				backend: 'OpenAI-compatible server',
				note: 'llama.cpp, Ollama, LM Studio, Foundry Local; this machine only'
			}
		]
	},
	{
		slug: 'python',
		name: 'python_local_ai',
		ecosystem: 'Python',
		summary:
			'Typed async and sync Python bindings over rust_local_ai, built with PyO3. Every backend and safety rule is implemented once, in Rust.',
		status: 'published',
		version: '0.2.1',
		statusNote: 'Published on PyPI, built on rust_local_ai 0.3.',
		registry: { name: 'PyPI', url: 'https://pypi.org/project/python-local-ai/' },
		repoUrl: 'https://github.com/kekko7072/python_local_ai',
		license: 'MIT or Apache-2.0',
		requirements: 'CPython 3.9+ (abi3 wheels for macOS, Linux and Windows)',
		install: { language: 'bash', label: 'Terminal', code: 'pip install python_local_ai' },
		usage: {
			language: 'python',
			label: 'main.py',
			code: `import python_local_ai as lai

model = lai.detect()                     # never raises, never downloads
availability = model.availability_sync()
if not availability:
    print("unavailable:", availability.reason, availability.detail)
else:
    with model.open_session_sync("You are a helpful assistant.") as session:
        print(session.generate_sync("Explain reinforcement learning simply.").text)`
		},
		highlights: [
			'Every I/O method is awaitable, with a _sync twin that releases the GIL.',
			'Streams work with both async for and plain for.',
			'Typed error hierarchy with stable codes; ships py.typed stubs.',
			'Its support is exactly the Rust core: CI tests the fake and OpenAI-compatible backends; Apple, Windows and snap paths have not yet run from Python on real hardware.'
		],
		support: [
			{
				platform: 'apple',
				level: 'beta',
				backend: 'Apple Foundation Models',
				note: 'Through rust_local_ai; macOS 26+'
			},
			{
				platform: 'windows',
				level: 'beta',
				backend: 'Windows language model',
				note: 'Needs package identity: a plain python.exe reports provider_not_installed'
			},
			{
				platform: 'linux',
				level: 'beta',
				backend: 'Ubuntu inference snaps',
				note: 'Through rust_local_ai; not yet run from Python on hardware'
			},
			{
				platform: 'server',
				level: 'supported',
				backend: 'OpenAI-compatible server',
				note: 'Tested end to end in CI against a local server'
			}
		]
	},
	{
		slug: 'typescript',
		name: 'typescript_local_ai',
		ecosystem: 'TypeScript',
		summary:
			'One npm package with an entry point per framework: plain TypeScript, React, Vue, Svelte and Next.js. Frameworks are optional peer dependencies.',
		status: 'prepared',
		version: '0.2.0',
		statusNote: 'Release 0.2.0 prepared; not yet published on npm.',
		registry: { name: 'npm' },
		repoUrl: 'https://github.com/kekko7072/typescript_local_ai',
		license: 'MIT',
		install: { language: 'bash', label: 'Terminal (once published)', code: 'npm install typescript_local_ai' },
		usage: {
			language: 'svelte',
			label: 'Chat.svelte',
			code: `<script lang="ts">
  import { localAi } from 'typescript_local_ai/svelte';
  const ai = localAi();
</script>

<button disabled={$ai.status === 'generating'} on:click={() => ai.stream('Hello!')}>Ask</button>
<p>{$ai.output}</p>`
		},
		highlights: [
			'Entry points: typescript_local_ai, /react, /vue, /svelte, /next (server route handlers) and /testing.',
			'Installing never pulls in React, Vue or Svelte: each subpath imports only its own framework.',
			'Capabilities are reported only when the adapter really bridges them.',
			'On Node, the separate @typescript_local_ai/native addon runs the shared Rust core. Browser apps never download it.',
			'The /next subpath replaces the previously planned next_local_ai package.'
		],
		support: [
			{
				platform: 'web',
				level: 'beta',
				backend: 'Chrome Prompt API',
				note: 'Unit-tested against a simulated LanguageModel; not yet validated in real Chrome'
			},
			{
				platform: 'node',
				level: 'pending',
				backend: 'Node.js native addon over rust_local_ai',
				note: 'Written and tested on macOS against a local server; waiting for its first npm release'
			}
		]
	},
	{
		slug: 'dart',
		name: 'dart_local_ai',
		ecosystem: 'Dart',
		summary:
			'The host-neutral, pure-Dart core that flutter_local_ai will depend on, so Dart programs without Flutter can use the same contracts.',
		status: 'planned',
		statusNote: 'Planned. The repository does not exist yet; no backend is claimed.',
		registry: { name: 'pub.dev (planned)' },
		highlights: [
			'Will hold availability, session lifecycle, capabilities, typed errors and the fake host, moved out of flutter_local_ai.',
			'flutter_local_ai will keep only Flutter integration, native code and plugin packaging.',
			'First step: prototype a pure-Dart host for one backend and validate a plain dart create consumer.'
		],
		support: []
	}
];

export const getPackage = (slug: string): LocalAiPackage | undefined =>
	PACKAGES.find((pkg) => pkg.slug === slug);

export const getSupport = (pkg: LocalAiPackage, platform: PlatformId): PlatformSupport | undefined =>
	pkg.support.find((entry) => entry.platform === platform);

export const STATUS_LABELS: Record<PackageStatus, string> = {
	published: 'Published',
	prepared: 'Release prepared',
	planned: 'Planned'
};

export const SUPPORT_LABELS: Record<SupportLevel, string> = {
	supported: 'Supported',
	beta: 'Beta',
	pending: 'Pending',
	planned: 'Planned'
};

export const SUPPORT_DESCRIPTIONS: Record<SupportLevel, string> = {
	supported: 'Implemented, tested and documented as working.',
	beta: 'Implemented and built in CI, not yet run against a real model on that platform.',
	pending: 'Adapter written, waiting for an unpublished dependency; reports unavailable today.',
	planned: 'On the roadmap; nothing implemented yet.'
};
