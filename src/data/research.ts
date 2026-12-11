import type { IndexItem } from "./projects";

const pensezTitle = "Pensez: Moins de données, meilleur raisonnement – Repenser les LLM français";
const emnlpTitle = "Web Search Is Not Enough: LLMs Fail to Account for Paper Retraction Status";
const emnlpPaper = "https://aclanthology.org/2026.findings-emnlp.2070/";

function meddiesLinks(slug: string, repository = `datasets/Meddies/${slug}`) {
	return {
		image: `/assets/heroes/${slug}.webp`,
		source: { href: `https://huggingface.co/${repository}`, label: "View source" },
		article: { href: `/blog/${slug}/`, label: "Read the write-up" },
	};
}

export const research: IndexItem[] = [
	{
		title: emnlpTitle,
		summary: "Huy Hoang Ha, Benoit Favre, Cyril Labbe, and François Portet · Findings of EMNLP 2026",
		detail: "The paper tests whether language models use retrieved evidence about retracted papers when answering questions and recommending citations.",
		tag: "Paper",
		image: "/assets/travel/budapest.webp",
		source: { href: emnlpPaper, label: "Read the paper" },
	},
	{
		title: pensezTitle,
		summary: "Huy Hoang Ha · TALN 2025 · pp. 573–598",
		detail: "A study of how curated bilingual training examples affect mathematical reasoning in a French–English language model.",
		tag: "Paper",
		image: "/assets/heroes/pensez-french-reasoning.webp",
		source: { href: "https://aclanthology.org/2025.jeptalnrecital-taln.35/", label: "Read the paper" },
		article: { href: "/blog/pensez-french-reasoning/", label: "Read the write-up" },
	},
	{
		title: "Meddies PII v2",
		summary: "Multilingual identifier span extraction",
		detail:
			"Identifier span extraction across 17 languages and nine label families. Human review remains required.",
		...meddiesLinks("meddies-pii-v2", "Meddies/meddies-pii-v2"),
	},
	{
		title: "Meddies Embedding Data",
		summary: "Multilingual retrieval pairs",
		detail: "Query and passage pairs for multilingual retrieval research.",
		...meddiesLinks("meddies-embedding-data"),
	},
	{
		title: "Meddies ASR Synthetic Dialog",
		summary: "Clinical speech and aligned text",
		detail: "Synthetic clinical speech and aligned text for speech-recognition research.",
		...meddiesLinks("meddies-asr-synthetic-dialog", "datasets/Meddies/meddies-asr-synth-dialog"),
	},
	{
		title: "Meddies Consultant",
		summary: "Synthetic clinical conversations",
		detail: "Synthetic clinical conversations for research and evaluation.",
		...meddiesLinks("meddies-consultant"),
	},
	{
		title: "Meddies Persona",
		summary: "Vietnamese patient personas",
		detail: "Synthetic Vietnamese patient personas for research use.",
		...meddiesLinks("meddies-persona", "datasets/Meddies/meddies-persona-vie"),
	},
	{
		title: "Meddies Patient Safety",
		summary: "Clinical red-team prompts",
		detail: "Clinical red-team prompts for model safety evaluation.",
		...meddiesLinks("meddies-patient-safety"),
	},
	{
		title: "Meddies QA",
		summary: "Public question-answer data",
		detail: "A public question-answer dataset.",
		...meddiesLinks("meddies-qa"),
	},
];

export const conferences = [
	{
		summary: "EMNLP 2026",
		when: "Budapest, Hungary · October 2026",
		title: emnlpTitle,
		role: "Author",
		href: emnlpPaper,
		image: "/assets/travel/budapest.webp",
	},
	{
		summary: "Event and proceedings",
		when: "Paris, France · 1–2 October 2026",
		title: "Building Commons for Clinical LLMs",
		role: "Attendee",
		href: "https://health-data-hub.fr/page/building-commons-clinical-llms-international-conference",
		image: "/assets/travel/paris.webp",
	},
	{
		summary: "Conference and photo gallery",
		when: "Paris, France · May 2026",
		title: "GOSIM Paris 2026",
		role: "Attendee",
		href: "https://paris2026.gosim.org/",
		image: "/assets/travel/paris.webp",
	},
	{
		summary: "CORIA–TALN 2025",
		when: "Marseille, France · July 2025",
		title: pensezTitle,
		role: "Speaker",
		href: "https://coria-taln-2025.lis-lab.fr/programme-detaille/",
		image: "/assets/france-representative.jpg",
	},
	{
		summary: "GOSIM AI Paris 2025",
		when: "Paris, France · 6 May 2025",
		title: "Spatial Reasoning LLM: Enhancing 2D & 3D Understanding for Robotic Manipulation and Navigation",
		role: "Speaker",
		href: "https://paris2025.gosim.org/speakers/huy-hoang-ha/",
		image: "/assets/travel/paris.webp",
	},
	{
		summary: "Asian Federation for Pharmaceutical Sciences Conference 2023",
		when: "Hanoi, Vietnam · November 2023",
		title: "Developing an AI assistant to support assessment of outpatient prescriptions",
		role: "Speaker",
		href: "https://afps2023.hup.edu.vn/public/doc/7.11.23.ProgramBook.pdf",
		image: "/assets/travel/vietnam.webp",
	},
];
