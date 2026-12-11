export type IndexItem = {
	title: string;
	summary: string;
	detail: string;
	tag?: string;
	image: string;
	source: { href: string; label: string };
	article?: { href: string; label: string };
};

export const meddiesApp = {
	title: "Meddies App",
	summary: "Less paperwork and more time with patients",
	detail:
		"I’m building Meddies App for clinicians in Vietnamese hospitals. The aim is to cut the time they spend writing notes and coordinating care so they can spend more of their day with patients.",
	tag: "In progress",
	image: "/assets/heroes/meddiesai-in-progress.webp",
	source: { href: "/blog/meddiesai-in-progress/", label: "Read the write-up" },
};

export const meddiesResearch = {
	title: "Meddies Research",
	summary: "A group for young scientists working on problems across Southeast Asia",
	detail:
		"Our group brings young researchers together to tackle ambitious problems in Southeast Asia. We’re starting with clinical AI, from protecting patient information to teaching models to understand Vietnamese speech. We want to show that Vietnamese researchers can compete with the world’s best.",
	tag: "Research",
	image: "/assets/heroes/meddies-research-seven-artifacts.webp",
	source: { href: "/research/", label: "Explore the research" },
};

export const phd = {
	title: "Explainable AI for the Correction of Scientific Facts in Large Language Models",
	summary: "How should a model change its answer when a paper is retracted?",
	detail:
		"I study how to correct a language model when the scientific evidence changes, and how to explain what changed and why. Retracted papers give me a way to test both questions.",
	tag: "PhD thesis",
	image: "/assets/heroes/phd-thesis-fact-correction.webp",
	source: { href: "/blog/phd-thesis-fact-correction/", label: "Read the thesis plan" },
};

export const projects: IndexItem[] = [
	meddiesApp,
	meddiesResearch,
	phd,
	{
		title: "SmolDLM",
		summary: "A diffusion language model trained from scratch",
		detail:
			"A 144M-parameter diffusion language model built over two weekends in early 2026. The project documents the practical training and debugging work.",
		tag: "Writing",
		image: "/assets/open-dllm/hero.webp",
		source: { href: "/blog/open-dllm/", label: "Read the build note" },
	},
	{
		title: "Pensez",
		summary: "French-English reasoning LLM",
		detail:
			"A French-English reasoning language model developed from January to May 2025 and presented at TALN 2025.",
		tag: "Research",
		image: "/assets/heroes/pensez-french-reasoning.webp",
		source: { href: "/blog/pensez-french-reasoning/", label: "Read the write-up" },
	},
];
