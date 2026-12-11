import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useNavigate } from "react-router";
import JsonLd from "@/components/JsonLd";
import SEO from "@/components/SEO";
import { apps, homeDescription } from "@/data/apps";
import { projects } from "@/data/projects";
import { research } from "@/data/research";
import { personSchema } from "@/data/schema";
import { normalizeRoutePath } from "@/data/site";
import ArticlePanel from "./ArticlePanel";
import { ConferencesPanel, IndexPanel, WritingPanel } from "./CatalogPanels";
import DeskLink from "./DeskLink";
import Introduction from "./Introduction";
import LauncherArt from "./LauncherArt";
import TravelPanel from "./TravelPanel";
import StickerWall from "./StickerWall";
import CareerExplorer from "./CareerExplorer";
import WindowFrame from "./WindowFrame";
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

const launcherApps = [...apps].sort((a, b) => a.label.localeCompare(b.label, "en"));
const DESKTOP_RAIL_WIDTH = 110;
const isMobileViewport = () => window.innerWidth < 700;
const desktopBounds = (): Bounds => {
	const mobile = isMobileViewport();
	return {
		width: window.innerWidth - (mobile ? 0 : DESKTOP_RAIL_WIDTH),
		height: window.innerHeight - (mobile ? 92 : 44),
	};
};

const email = "hahuyhoanghhh41@gmail.com";
const googleScholar = "https://scholar.google.com/citations?user=3voc4NEAAAAJ&hl=en";

function ContactPanel() {
	return (
		<div className="contact-panel">
			<img className="coffee" src="/assets/vietnam-stickers/28.png" alt="" />
			<h1>Get in touch</h1>
			<p>Want to talk about a paper or work together?</p>
			<a className="primary-action" href={`mailto:${email}`}>
				{email} <span aria-hidden="true">↗</span>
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

function MissingPanel({ open }: { open: (route: string) => void }) {
	return (
		<div className="empty-state">
			<h1>That page moved or never existed.</h1>
			<DeskLink open={open} route="/" className="primary-action">
				Return home
			</DeskLink>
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
	const focus = ({ id, route }: DesktopWindow) => {
		setWindows((current) => focusWindow(current, id));
		navigateTo(route);
	};
	const updateRect = (id: AppId, rect: Rect) =>
		setWindows((current) =>
			updateWindow(current, id, { rect: clampRect(rect, desktopBounds()) }),
		);
	const dismiss = (id: AppId, minimize: boolean) => {
		if (id === "about" && !minimize) setAboutView("about");
		const result = dismissAndReveal(windows, id, minimize);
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
	const body = (window: DesktopWindow) => {
		if (window.id === "about")
			return aboutView === "career" ? (
				<CareerExplorer onBack={() => setAboutView("about")} />
			) : (
				<Introduction open={open} onCareer={() => setAboutView("career")} />
			);
		if (window.id === "projects")
			return <IndexPanel title="Projects" items={projects} open={open} />;
		if (window.id === "research")
			return <IndexPanel title="Research" items={research} open={open} profileHref={googleScholar} />;
		if (window.id === "writing") return <WritingPanel open={open} />;
		if (window.id === "travel") return <TravelPanel />;
		if (window.id === "conferences") return <ConferencesPanel />;
		if (window.id === "article")
			return (
				<ArticlePanel
					key={window.route}
					route={window.route}
					active={window.id === active}
					open={open}
				/>
			);
		if (window.id === "contact") return <ContactPanel />;
		return <MissingPanel open={open} />;
	};
	const page = apps.find(({ id }) => id === routeApp);
	const pageTitle = routeApp === "about" ? undefined
		: routeApp === "travel" ? "Places I've been"
		: routeApp === "not-found" ? "Page not found"
		: page?.label;
	const pageDescription = routeApp === "not-found"
		? "The requested page is not available."
		: page?.description ?? homeDescription;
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
				Skip to content
			</a>
			<header className="desktop-menubar">
				<DeskLink open={open} route="/">
					<img src="/assets/vietnam-stickers/40.png" alt="" />
					Ha’s desk
				</DeskLink>
				<a className="mail-link" href={`mailto:${email}`}>Email me ↗</a>
			</header>
			<main id="desktop-content" tabIndex={-1} className="desktop-area" data-route={normalizeRoutePath(location.pathname)}>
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
					{launcherApps.map(({ id, label, route }) => (
						<DeskLink
							key={id}
							open={open}
							route={route}
							data-launch-app={id}
							aria-current={active === id || (active === "article" && id === "writing") ? "page" : undefined}
							aria-label={`Open ${label}`}
						>
							<LauncherArt id={id} />
							<span>{label}</span>
						</DeskLink>
					))}
				</nav>
				<div className="window-stack" style={{ left: mobile ? 0 : DESKTOP_RAIL_WIDTH }}>
					{windows.map((window) => (
						<WindowFrame
							key={window.id}
							window={window}
							active={window.id === active}
							mobile={mobile}
							onFocus={() => focus(window)}
							onClose={() => dismiss(window.id, false)}
							onMinimize={() => dismiss(window.id, true)}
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
