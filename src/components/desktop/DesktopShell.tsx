import {
	lazy,
	Suspense,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type ReactNode,
} from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router";
import {
	BookOpen,
	Folder,
	Mail,
	MapPinned,
	Microscope,
	Mic,
	UserRound,
} from "lucide-react";
const BlogPostContent = lazy(() => import("@/components/blog/BlogPostContent"));
import cityPhotos from "@/data/travel-photos.json";
import SEO from "@/components/SEO";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema, personSchema } from "@/data/schema";
import { blogSlugFromPath, canonicalPath, normalizeRoutePath } from "@/data/site";
import { getBlogPost, getBlogPosts, type BlogPost } from "@/utils/blogUtils";
import { cleanContent } from "@/utils/markdownUtils";
import StickerWall from "./StickerWall";
import CareerExplorer from "./CareerExplorer";
import WindowFrame from "./WindowFrame";
import WindowNavigation from "./WindowNavigation";
import {
	appForRoute,
	activeWindow,
	clampRect,
	dismissAndReveal,
	focusWindow,
	openWindow,
	updateWindow,
	type AppId,
	type Bounds,
	type DesktopWindow,
	type Rect,
} from "./model";
import "./desktop.css";

const DESKTOP_RAIL_WIDTH = 110;
const isMobileViewport = () => window.innerWidth < 700;
const desktopBounds = (): Bounds => {
	const mobile = isMobileViewport();
	return {
		width: window.innerWidth - (mobile ? 0 : DESKTOP_RAIL_WIDTH),
		height: window.innerHeight - (mobile ? 106 : 35),
	};
};

const apps = [
	{ id: "about", label: "About", route: "/", Icon: UserRound },
	{ id: "conferences", label: "Conferences", route: "/conferences", Icon: Mic },
	{ id: "contact", label: "Contact", route: "/contact", Icon: Mail },
	{ id: "projects", label: "Projects", route: "/projects", Icon: Folder },
	{ id: "research", label: "Research", route: "/research", Icon: Microscope },
	{ id: "travel", label: "Travel", route: "/travel", Icon: MapPinned },
	{ id: "writing", label: "Writing", route: "/blog", Icon: BookOpen },
] as const;

function AboutPanel({
	open,
	onOpenCareer,
}: {
	open: (route: string) => void;
	onOpenCareer: () => void;
}) {
	return (
		<div className="about-panel">
			<div>
				<p className="eyebrow">WELCOME / 2026</p>
				<h1>
					A personal computer for <i>curious work.</i>
				</h1>
				<p className="lede">
					I am Hoang Ha, a pharmacist and LLM researcher building trustworthy
					clinical intelligence for Vietnamese hospitals.
				</p>
				<div className="panel-actions">
					<a
						className="primary-action"
						href={canonicalPath("/projects")}
						onClick={(event) => {
							if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
							event.preventDefault();
							open("/projects");
						}}
					>
						View selected work <span>↗</span>
					</a>
					<button type="button" onClick={onOpenCareer}>Career and education</button>
				</div>
				<p className="about-quote">
					Talent is a gift. Relentlessness is a choice.
				</p>
			</div>
			<aside>
				<p>NOW EXPLORING</p>
				<b>Trustworthy clinical intelligence</b>
				<hr />
				<p>BASE</p>
				<b>Ho Chi Minh</b>
				<hr />
			</aside>
			<footer>
				Personal index <span>Available for thoughtful collaborations</span>
			</footer>
		</div>
	);
}
type IndexItem = {

	title: string;
	summary: string;
	detail: string;
	tag?: string;
	image: string;
	source?: { href: string; label: string };
	article?: { href: string; label: string };
};

const projects: IndexItem[] = [
	{

		title: "MeddiesAI",
		summary: "Clinical intelligence for the hospital",
		detail:
			"A clinical intelligence system for Vietnamese hospitals. The work brings clinical decision support, medication safety, documentation, and coordination into the seams where care teams work.",
		tag: "In progress",
		image: "/assets/heroes/meddiesai-in-progress.webp",
		source: { href: "/blog/meddiesai-in-progress/", label: "Read the write-up" },
	},
	{

		title: "Meddies Research",
		summary: "Vietnamese clinical AI infrastructure",
		detail:
			"Research infrastructure for Vietnamese clinical AI across clinical data, personal-data protection, OCR, speech recognition, embedding, and simulation.",
		tag: "Research",
		image: "/assets/heroes/meddies-research-seven-artifacts.webp",
		source: { href: "/blog/meddies-research-seven-artifacts/", label: "Read the overview" },
	},
	{

		title: "PhD thesis",
		summary: "Correcting scientific facts in language models",
		detail:
			"Research direction: explainable methods for correcting scientific facts in large language models.",
		tag: "Study",
		image: "/assets/heroes/phd-thesis-fact-correction.webp",
		source: { href: "/blog/phd-thesis-fact-correction/", label: "Read the direction note" },
	},
	{

		title: "SmolDLM",
		summary: "A diffusion language model trained from scratch",
		detail:
			"A 144M-parameter diffusion language model built over two weekends in early 2026. The project documents the practical training and debugging work.",
		tag: "Writing",
		image: "/assets/travel/como.webp",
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
const googleScholar = "https://scholar.google.com/citations?user=3voc4NEAAAAJ&hl=en";
const pensezTitle = "Pensez: Moins de données, meilleur raisonnement – Repenser les LLM français";
const emnlpTitle = "Web Search Is Not Enough: LLMs Fail to Account for Paper Retraction Status";
const emnlpPaper = "https://aclanthology.org/2026.findings-emnlp.2070/";


const research: IndexItem[] = [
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
		image: "/assets/heroes/meddies-pii-v2.webp",
		source: { href: "https://huggingface.co/Meddies/meddies-pii-v2", label: "View source" },
		article: { href: "/blog/meddies-pii-v2/", label: "Read the write-up" },
	},
	{

		title: "Meddies Embedding Data",
		summary: "Multilingual retrieval pairs",
		detail: "Query and passage pairs for multilingual retrieval research.",
		image: "/assets/heroes/meddies-embedding-data.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-embedding-data", label: "View source" },
		article: { href: "/blog/meddies-embedding-data/", label: "Read the write-up" },
	},
	{

		title: "Meddies ASR Synthetic Dialog",
		summary: "Clinical speech and aligned text",
		detail: "Synthetic clinical speech and aligned text for speech-recognition research.",
		image: "/assets/heroes/meddies-asr-synthetic-dialog.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-asr-synth-dialog", label: "View source" },
		article: { href: "/blog/meddies-asr-synthetic-dialog/", label: "Read the write-up" },
	},
	{

		title: "Meddies Consultant",
		summary: "Synthetic clinical conversations",
		detail: "Synthetic clinical conversations for research and evaluation.",
		image: "/assets/heroes/meddies-consultant.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-consultant", label: "View source" },
		article: { href: "/blog/meddies-consultant/", label: "Read the write-up" },
	},
	{

		title: "Meddies Persona",
		summary: "Vietnamese patient personas",
		detail: "Synthetic Vietnamese patient personas for research use.",
		image: "/assets/heroes/meddies-persona.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-persona-vie", label: "View source" },
		article: { href: "/blog/meddies-persona/", label: "Read the write-up" },
	},
	{

		title: "Meddies Patient Safety",
		summary: "Clinical red-team prompts",
		detail: "Clinical red-team prompts for model safety evaluation.",
		image: "/assets/heroes/meddies-patient-safety.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-patient-safety", label: "View source" },
		article: { href: "/blog/meddies-patient-safety/", label: "Read the write-up" },
	},
	{

		title: "Meddies QA",
		summary: "Public question-answer data",
		detail: "A public question-answer dataset.",
		image: "/assets/heroes/meddies-qa.webp",
		source: { href: "https://huggingface.co/datasets/Meddies/meddies-qa", label: "View source" },
		article: { href: "/blog/meddies-qa/", label: "Read the write-up" },
	},
];

function CardHeading({ title, children }: { title: string; children?: ReactNode }) {
	return <header className="card-heading"><h1>{title}</h1>{children}</header>;
}

function CardContent({ image, title, summary, label }: {
	image?: string;
	title: string;
	summary: string;
	label?: string;
}) {
	return (
		<>
			{image && <span className="post-cover"><img src={image} alt="" loading="lazy" /></span>}
			<span className="card-copy">
				{label && <small>{label}</small>}
				<b>{title}</b>
				<span>{summary}</span>
			</span>
			<span className="card-arrow" aria-hidden="true">→</span>
		</>
	);
}

function IndexPanel({
	title,
	items,
	open,
	profileHref,
}: {
	title: string;
	items: IndexItem[];
	open: (route: string) => void;
	profileHref?: string;
}) {
	const [history, setHistory] = useState<IndexItem[]>([]);
	const [historyIndex, setHistoryIndex] = useState(-1);
	const selected = historyIndex >= 0 ? history[historyIndex] : null;
	const source = selected?.source;
	const article = selected?.article;
	const sourceIsExternal = source?.href.startsWith("https://") ?? false;
	const select = (item: IndexItem) => {
		setHistory((current) => [...current.slice(0, historyIndex + 1), item]);
		setHistoryIndex((current) => current + 1);
	};
	const goBack = () => setHistoryIndex((current) => Math.max(-1, current - 1));
	const goForward = () =>
		setHistoryIndex((current) => Math.min(history.length - 1, current + 1));
	return (
		<div className="index-panel">
			<WindowNavigation
				canGoBack={historyIndex >= 0}
				canGoForward={historyIndex + 1 < history.length}
				onBack={goBack}
				onForward={goForward}
			/>
			{selected ? (
				<div className="detail-panel">
					{selected.image && (
						<img
							className="detail-image"
							src={selected.image}
							alt={`${selected.title} artwork`}
							loading="lazy"
						/>
					)}
					<h1>{selected.title}</h1>
					<p>{selected.detail}</p>
					{source && (
						<a
							className="source-link"
							href={source.href}
							target={sourceIsExternal ? "_blank" : undefined}
							rel={sourceIsExternal ? "noopener noreferrer" : undefined}
							onClick={(event) => {
								if (
									sourceIsExternal ||
									event.button !== 0 ||
									event.metaKey ||
									event.ctrlKey ||
									event.shiftKey ||
									event.altKey
								)
									return;
								event.preventDefault();
								open(source.href);
							}}
						>
							{source.label} ↗
						</a>
					)}
					{article && (
						<a
							className="source-link"
							href={article.href}
							onClick={(event) => {
								if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
									return;
								event.preventDefault();
								open(article.href);
							}}
						>
							{article.label} →
						</a>
					)}
				</div>
			) : (
				<div className="list-panel">
					<CardHeading title={title}>
						{profileHref && <a className="source-link" href={profileHref}>Google Scholar ↗</a>}
					</CardHeading>
					<div className="card-list">
						{items.map((item) => (
							<button type="button" className="index-entry" key={item.title} onClick={() => select(item)}>
								<CardContent image={item.image} title={item.title} summary={item.summary} label={item.tag} />
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
function ProjectsPanel({ open }: { open: (route: string) => void }) {
	return <IndexPanel title="Projects" items={projects} open={open} />;
}
function ResearchPanel({ open }: { open: (route: string) => void }) {
	return (
		<IndexPanel title="Research" items={research} open={open} profileHref={googleScholar} />
	);
}
const travelRegions = ["All", "Asia", "Europe"] as const;
const travelGroups = [
	["Austria","🇦🇹","Europe",["Vienna"]],
	["Hungary","🇭🇺","Europe",["Budapest"]],
	["Belgium","🇧🇪","Europe",["Antwerp","Ghent","Bruges","Brussels"]],
	["France","🇫🇷","Europe",["Paris","Grenoble","Lyon","French Alps","Rouen","Étretat","Strasbourg","Colmar","Annecy","Aussois","Chambéry","Chamonix","Aix-les-Bains"]],
	["Italy","🇮🇹","Europe",["Rome","Milan","Como","Florence","Pisa"]],
	["Vatican City","🇻🇦","Europe",["Vatican City"]],
	["Spain","🇪🇸","Europe",["Barcelona"]],
	["Switzerland","🇨🇭","Europe",["Geneva"]],
	["Germany","🇩🇪","Europe",["Düsseldorf","Berlin","Cologne"]],
	["Netherlands","🇳🇱","Europe",["Amsterdam"]],
	["Czechia","🇨🇿","Europe",["Prague"]],
	["Greece","🇬🇷","Europe",["Athens","Santorini"]],
	["Vietnam", "🇻🇳", "Asia", ["Vietnam"]],
	["Thailand", "🇹🇭", "Asia", ["Thailand"]],
	["Singapore", "🇸🇬", "Asia", ["Singapore"]],
	["Myanmar", "🇲🇲", "Asia", ["Myanmar"]],
	["Malaysia", "🇲🇾", "Asia", ["Malaysia"]],
	["China", "🇨🇳", "Asia", ["China"]],
	["Taiwan", "🇹🇼", "Asia", ["Taiwan"]],
	["South Korea", "🇰🇷", "Asia", ["South Korea"]],
	["Qatar", "🇶🇦", "Asia", ["Qatar"]],
] as const;
const photosByCity = new Map(cityPhotos.map((photo) => [photo.subject, photo]));

const conferences = [
	{
		event: "EMNLP 2026",
		when: "Budapest, Hungary · October 2026",
		title: emnlpTitle,
		role: "Author",
		href: emnlpPaper,
		image: "/assets/travel/budapest.webp",
	},
	{
		event: "Building Commons for Clinical LLMs",
		when: "Paris, France · 1–2 October 2026",
		title: "Building Commons for Clinical LLMs",
		role: "Attendee",
		href: "https://health-data-hub.fr/page/building-commons-clinical-llms-international-conference",
		image: "/assets/travel/french-alps.webp",
	},
	{
		event: "GOSIM Paris 2026",
		when: "Paris, France · May 2026",
		title: "GOSIM Paris 2026",
		role: "Attendee",
		href: "https://paris2026.gosim.org/",
		image: "/assets/travel/paris.webp",
	},
	{
		event: "CORIA–TALN 2025",
		when: "Marseille, France · July 2025",
		title: pensezTitle,
		role: "Speaker",
		href: "https://coria-taln-2025.lis-lab.fr/programme-detaille/",
		image: "/assets/travel/etretat.webp",
	},
	{
		event: "GOSIM AI Paris 2025",
		when: "Paris, France · 6 May 2025",
		title: "Spatial Reasoning LLM: Enhancing 2D & 3D Understanding for Robotic Manipulation and Navigation",
		role: "Speaker",
		href: "https://paris2025.gosim.org/speakers/huy-hoang-ha/",
		image: "/assets/travel/paris.webp",
	},
	{
		event: "Asian Federation for Pharmaceutical Sciences Conference 2023",
		when: "Hanoi, Vietnam · November 2023",
		title: "Developing an AI assistant to support assessment of outpatient prescriptions",
		role: "Speaker",
		href: "https://afps2023.hup.edu.vn/public/doc/7.11.23.ProgramBook.pdf",
		image: "/assets/travel/vietnam.webp",
	},
];

function ConferencesPanel() {
	return (
		<section className="list-panel catalog-panel" aria-label="Conferences">
			<CardHeading title="Conferences" />
			<div className="card-list">
				{conferences.map(({ event, when, title, role, href, image }) => (
					<a className="index-entry conference-entry" href={href} key={event}>
						<CardContent image={image} title={title} label={`${role} · ${when}`} summary={title !== event ? event : event.startsWith("GOSIM") ? "Conference and photo gallery" : "Event and proceedings"} />
					</a>
				))}
			</div>
		</section>
	);
}

function TravelPanel() {
	const [filter, setFilter] = useState<(typeof travelRegions)[number]>("All");
	return (
		<section className="travel-panel" aria-labelledby="travel-title">
			<div className="travel-heading">
				<div>
					<p className="eyebrow">PERSONAL INDEX</p>
					<h1 id="travel-title">Places I&apos;ve been</h1>
				</div>
				<div className="travel-filter" aria-label="Filter destinations">
					{travelRegions.map((item) => (
						<button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
							{item}
						</button>
					))}
				</div>
			</div>
			{travelGroups.filter(([, , region]) => filter === "All" || filter === region).map(([country, flag, region, cities]) => (
				<section className="travel-group" key={country}>
					<h2><span aria-hidden="true">{flag}</span> {country}</h2>
					<div className="destination-grid">
						{cities.map((city) => {
							const photo = photosByCity.get(city);
							const photoPath = photo
								? `/assets/travel/${photo.file}`
								: region === "Asia" ? `/assets/travel/${city.toLowerCase().replaceAll(" ", "-")}.webp` : null;
							return (
								<article className="destination-card" key={city}>
									{photoPath && (
										<div className="destination-photo">
											<img src={photoPath} alt="" loading="lazy" />
										</div>
									)}
									<p>{city}</p>
								</article>
							);
						})}
					</div>
				</section>
			))}
		</section>
	);
}
function ContactPanel() {
	return (
		<div className="contact-panel">
			<h1>Start with a thoughtful note.</h1>
			<p>For research, healthcare AI, and collaboration.</p>
			<a className="primary-action" href="mailto:hahuyhoanghhh41@gmail.com">
				Email Hoang Ha <span>↗</span>
			</a>
			<nav className="contact-links" aria-label="Related profiles">
				<a href="https://github.com/hahuyhoang411" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
				<a href="https://www.linkedin.com/in/hoanghavn/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
				<a href="https://x.com/HaHoang411" target="_blank" rel="noopener noreferrer">X ↗</a>
				<a href={googleScholar} target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
				<a href="https://www.threads.com/@hahuyhoanghhh" target="_blank" rel="noopener noreferrer">Threads ↗</a>
			</nav>
		</div>
	);
}
function WritingPanel({ open }: { open: (route: string) => void }) {
	const [posts, setPosts] = useState<BlogPost[] | null>(null);
	const [query, setQuery] = useState("");
	useEffect(() => {
		getBlogPosts().then(setPosts);
	}, []);
	const results = useMemo(
		() =>
			posts?.filter((post) =>
				`${post.title} ${post.excerpt} ${post.tags.join(" ")}`
					.toLowerCase()
					.includes(query.toLowerCase()),
			) ?? [],
		[posts, query],
	);
	return (
		<div className="list-panel catalog-panel">
			<CardHeading title="Writing">
				<label>
					Search writing
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="Topics, tags, titles"
					/>
				</label>
			</CardHeading>
			{posts === null ? (
				<p>Loading articles…</p>
			) : results.length === 0 ? (
				<div className="empty-state">
					<p>No articles match “{query}”.</p>
					<button type="button" onClick={() => setQuery("")}>
						Clear search
					</button>
				</div>
			) : (
				<div className="post-list card-list">
					{results.map((post) => (
						<a
							key={post.id}
							className="index-entry"
							href={canonicalPath(`/blog/${post.id}`)}
							onClick={(event) => {
								if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
								event.preventDefault();
								open(`/blog/${post.id}`);
							}}
						>
							<CardContent image={post.heroImage} title={post.title} summary={post.excerpt} label={`${post.date} · ${post.readTime}`} />
						</a>
					))}
				</div>
			)}
		</div>
	);
}
function ArticlePanel({
	route,
	open,
	active,
}: {
	route: string;
	open: (route: string) => void;
	active: boolean;
}) {
	const slug = blogSlugFromPath(route) ?? "";
	const [post, setPost] = useState<BlogPost | null | undefined>(undefined);
	useEffect(() => {
		getBlogPost(slug)
			.then(setPost)
			.catch(() => setPost(null));
	}, [slug]);
	if (post === undefined)
		return <p className="loading-state">Loading article…</p>;
	if (!post)
		return (
			<div className="empty-state">
				{active && (
					<>
						<SEO
							title="Article not found"
							description="The requested article is not available."
							path={route}
						/>
						<Helmet>
							<meta name="robots" content="noindex, nofollow" />
						</Helmet>
					</>
				)}
				<h1>Article not found</h1>
				<a
					href={canonicalPath("/blog")}
					onClick={(event) => {
						if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
						event.preventDefault();
						open("/blog");
					}}
				>
					Back to writing
				</a>
			</div>
		);
	return (
		<article className="reading-panel">
			{active && (
				<>
					<SEO
						title={post.title}
						description={post.excerpt}
						image={post.heroImage}
						path={route}
						type="article"
						publishedDate={post.date}
					/>
					<JsonLd
						data={blogPostingSchema({
							title: post.title,
							date: post.date,
							excerpt: post.excerpt,
							heroImage: post.heroImage,
							slug,
						})}
					/>
				</>
			)}
			<div className="window-navigation">
				<a
					href={canonicalPath("/blog")}
					aria-label="Back to writing"
					onClick={(event) => {
						if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
						event.preventDefault();
						open("/blog");
					}}
				>
					←
				</a>
			</div>
			<p className="eyebrow">
				{post.date}, {post.readTime}
			</p>
			<h1>{post.title}</h1>
			<p className="article-excerpt">{post.excerpt}</p>
			<figure className="article-cover">
				<img src={post.heroImage} alt={`${post.title} cover`} />
			</figure>
			<Suspense fallback={<p className="loading-state">Loading article…</p>}>
				<BlogPostContent content={cleanContent(post.content)} />
			</Suspense>
		</article>
	);
}
function MissingPanel({ open }: { open: (route: string) => void }) {
	return (
		<div className="empty-state">
			<h1>That page moved or never existed.</h1>
			<a
				className="primary-action"
				href="/"
				onClick={(event) => {
					if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
					event.preventDefault();
					open("/");
				}}
			>
				Return home
			</a>
		</div>
	);
}

export default function DesktopShell() {
	const location = useLocation();
	const navigate = useNavigate();
	const [windows, setWindows] = useState<DesktopWindow[]>(() =>
		openWindow([], location.pathname, desktopBounds()),
	);
	const [mobile, setMobile] = useState(isMobileViewport);
	const [aboutView, setAboutView] = useState<"about" | "career">("about");
	const launcher = useRef<HTMLElement>(null);
	const routeRef = useRef(normalizeRoutePath(location.pathname));
	const pendingFocus = useRef<{ id: AppId; launcher?: boolean } | null>(null);
	const routeApp = appForRoute(location.pathname);
	const active = activeWindow(windows)?.id ?? null;
	useEffect(() => {
		const update = () => {
			setMobile(isMobileViewport());
			setWindows((current) =>
				current.map((item) => ({
					...item,
					rect: clampRect(item.rect, desktopBounds()),
				})),
			);
		};
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, []);
	useEffect(() => {
		const restoreHistoryWindow = () => {
			const route = normalizeRoutePath(window.location.pathname);
			routeRef.current = route;
			setWindows((current) => openWindow(current, route, desktopBounds()));
		};
		window.addEventListener("popstate", restoreHistoryWindow);
		return () => window.removeEventListener("popstate", restoreHistoryWindow);
	}, []);
	useLayoutEffect(() => {
		const target = pendingFocus.current;
		if (!target) return;
		pendingFocus.current = null;
		if (target.launcher) {
			const app = target.id === "article" ? "writing" : target.id === "not-found" ? "about" : target.id;
			launcher.current?.querySelector<HTMLElement>(`[data-launch-app="${app}"]`)?.focus();
			return;
		}
		document
			.querySelector<HTMLElement>(
				`[data-window-id="${target.id}"] .window-titlebar`,
			)
			?.focus();
	}, [windows]);
	const navigateTo = (route: string) => {
		const normalized = normalizeRoutePath(route);
		if (routeRef.current === normalized) return;
		routeRef.current = normalized;
		navigate(normalized);
	};
	const open = (route: string) => {
		pendingFocus.current = { id: appForRoute(route) };
		setWindows((current) => openWindow(current, route, desktopBounds()));
		navigateTo(route);
	};
	const focus = (id: AppId) => {
		const windowToFocus = windows.find((window) => window.id === id);
		if (!windowToFocus) return;
		setWindows((current) => focusWindow(current, id));
		navigateTo(windowToFocus.route);
	};
	const updateRect = (id: AppId, rect: Rect) =>
		setWindows((current) =>
			updateWindow(current, id, { rect: clampRect(rect, desktopBounds()) }),
		);
	const minimize = (id: AppId) => {
		const result = dismissAndReveal(windows, id, true);
		setWindows(result.windows);
		pendingFocus.current = result.active ? { id: result.active.id } : { id, launcher: true };
		if (result.active) {
			navigateTo(result.active.route);
		}
	};
	const maximize = (window: DesktopWindow) =>
		setWindows((current) =>
			updateWindow(
				current,
				window.id,
				window.maximized
					? {
							maximized: false,
							rect: clampRect(
								window.previousRect ?? window.rect,
								desktopBounds(),
							),
						}
					: { maximized: true, previousRect: window.rect },
			),
		);
	const close = (id: AppId) => {
		if (id === "about") setAboutView("about");
		const result = dismissAndReveal(windows, id, false);
		setWindows(result.windows);
		pendingFocus.current = result.active ? { id: result.active.id } : { id, launcher: true };
		if (result.active) {
			navigateTo(result.active.route);
		}
	};
	const body = (window: DesktopWindow) => {
		const props = { open };
		if (window.id === "about")
			return aboutView === "career" ? (
				<CareerExplorer onBack={() => setAboutView("about")} />
			) : (
				<AboutPanel {...props} onOpenCareer={() => setAboutView("career")} />
			);
		if (window.id === "projects")
			return <ProjectsPanel {...props} />;
		if (window.id === "research")
			return <ResearchPanel {...props} />;
		if (window.id === "writing") return <WritingPanel {...props} />;
		if (window.id === "travel") return <TravelPanel />;
		if (window.id === "conferences") return <ConferencesPanel />;
		if (window.id === "article")
			return (
				<ArticlePanel
					key={window.route}
					route={window.route}
					active={window.id === active}
					{...props}
				/>
			);
		if (window.id === "contact") return <ContactPanel />;
		return <MissingPanel {...props} />;
	};
	const visible = windows;
	const pageDescription =
		routeApp === "projects"
			? "Selected projects in clinical intelligence and language-model research."
			: routeApp === "research"
				? "Research datasets and infrastructure for Vietnamese clinical AI."
				: routeApp === "writing"
					? "Notes on language models, research, and building clinical AI."
					: routeApp === "travel"
						? "Places Hoang Ha has visited across Asia and Europe."
						: routeApp === "conferences"
							? "Conference talks and events attended by Hoang Ha."
							: routeApp === "contact"
							? "Contact Hoang Ha for research, healthcare AI, and collaboration."
							: routeApp === "not-found"
								? "The requested page is not available."
								: "Personal portfolio and blog of Huy Hoang Ha, pharmacist and LLM researcher building clinical intelligence for Vietnamese hospitals.";
	const pageTitle =
		routeApp === "about"
			? undefined
			: routeApp === "writing"
				? "Writing"
				: routeApp === "projects"
					? "Projects"
			: routeApp === "research"
					? "Research"
					: routeApp === "travel"
						? "Places I've been"
					: routeApp === "conferences"
							? "Conferences"
							: routeApp === "contact"
							? "Contact"
							: routeApp === "not-found"
								? "Page not found"
								: undefined;
	return (
		<div className="desktop-shell">
			{(routeApp !== "article" || active !== "article") && (
				<SEO title={pageTitle} description={pageDescription} path={routeApp === "about" ? "/" : location.pathname} />
			)}
			{routeApp === "not-found" && (
				<Helmet>
					<meta name="robots" content="noindex, nofollow" />
				</Helmet>
			)}
			{routeApp === "about" && <JsonLd data={personSchema} />}
			<a className="skip-to-content" href="#desktop-content">
				Skip to current window
			</a>
			<header className="desktop-menubar">
				<Link
					to="/"
					onClick={(event) => {
						if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
						event.preventDefault();
						open("/");
					}}
				>
					Hoang Ha
				</Link>
			</header>
			<main id="desktop-content" className="desktop-area" data-route={normalizeRoutePath(location.pathname)}>
				<StickerWall />
				<nav className="desktop-icons" aria-label="App launcher" ref={launcher}>
					<a
						className="meddies-icon"
						href="https://meddies.ai"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Visit Meddies AI, opens in a new tab"
					>
						<img src="/assets/meddies-logo.webp" alt="" />
						<span>Meddies</span>
					</a>
					{apps.map(({ id, label, route, Icon }) => (
						<a
							key={id}
							href={canonicalPath(route)}
							data-launch-app={id}
							aria-current={active === id ? "page" : undefined}
							aria-label={`Open ${label}`}
							onClick={(event) => {
								if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
								event.preventDefault();
								open(route);
							}}
						>
							<Icon />
							<span>{label}</span>
						</a>
					))}
				</nav>
				<div className="window-stack" style={{ left: mobile ? 0 : DESKTOP_RAIL_WIDTH }}>
					{visible.map((window) => (
						<WindowFrame
							key={window.id}
							window={window}
							active={window.id === active}
							mobile={mobile}
							onFocus={() => focus(window.id)}
							onClose={() => close(window.id)}
							onMinimize={() => minimize(window.id)}
							onMaximize={() => maximize(window)}
							onRect={(rect) => updateRect(window.id, rect)}
						>
							{body(window)}
						</WindowFrame>
					))}
				</div>
			</main>
		</div>
	);
}
