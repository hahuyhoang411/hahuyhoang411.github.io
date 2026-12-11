import { apps } from "../../data/apps.ts";
import { blogSlugFromPath, normalizeRoutePath } from "../../data/site.ts";

export type AppId = (typeof apps)[number]["id"] | "article" | "not-found";

export type Rect = { x: number; y: number; width: number; height: number };
export type Bounds = { width: number; height: number };
export type DesktopWindow = {
	id: AppId;
	title: string;
	route: string;
	rect: Rect;
	z: number;
	minimized?: boolean;
	maximized?: boolean;
	previousRect?: Rect;
};

function windowTitle(id: AppId) {
	if (id === "about") return "About Ha";
	if (id === "article") return "Reading";
	return apps.find((app) => app.id === id)?.label ?? "Not found";
}

const initialRects: Record<AppId, Rect> = {
	about: { x: 190, y: 76, width: 690, height: 610 },
	projects: { x: 150, y: 72, width: 660, height: 460 },
	research: { x: 240, y: 130, width: 610, height: 420 },
	writing: { x: 130, y: 64, width: 690, height: 510 },
	travel: { x: 200, y: 94, width: 680, height: 500 },
	conferences: { x: 220, y: 110, width: 660, height: 480 },
	contact: { x: 285, y: 135, width: 500, height: 350 },
	article: { x: 385, y: 110, width: 650, height: 570 },
	"not-found": { x: 280, y: 150, width: 460, height: 300 },
};

export const appForRoute = (route: string): AppId => {
	if (blogSlugFromPath(route)) return "article";
	const path = normalizeRoutePath(route);
	if (path === "/about") return "about";
	return apps.find((app) => app.route === path)?.id ?? "not-found";
};

export const clampRect = (rect: Rect, bounds: Bounds): Rect => {
	const width = Math.min(Math.max(320, rect.width), bounds.width);
	const height = Math.min(Math.max(220, rect.height), bounds.height);
	return {
		width,
		height,
		x: Math.max(0, Math.min(rect.x, bounds.width - width)),
		y: Math.max(0, Math.min(rect.y, bounds.height - height)),
	};
};

export const openWindow = (
	windows: DesktopWindow[],
	route: string,
	bounds?: Bounds,
): DesktopWindow[] => {
	const id = appForRoute(route);
	if (windows.some((window) => window.id === id)) {
		return focusWindow(windows, id, route);
	}
	const z = Math.max(0, ...windows.map((window) => window.z)) + 1;
	let rect = initialRects[id];
	if (bounds) {
		const width = Math.min(900, Math.max(320, bounds.width - 160));
		const x = Math.max(80, (bounds.width - width) / 2);
		rect = clampRect({ ...rect, width, x }, bounds);
	}
	return [...windows, { id, route, title: windowTitle(id), rect, z }];
};

export const focusWindow = (
	windows: DesktopWindow[],
	id: AppId,
	route?: string,
): DesktopWindow[] => {
	const z = Math.max(0, ...windows.map((window) => window.z)) + 1;
	return windows.map((window) =>
		window.id === id ? { ...window, route: route ?? window.route, minimized: false, z } : window,
	);
};

/** The frontmost window that is still present on the desktop. */
export const activeWindow = (windows: DesktopWindow[]): DesktopWindow | undefined =>
	windows
		.filter((window) => !window.minimized)
		.reduce<DesktopWindow | undefined>(
			(frontmost, window) =>
				!frontmost || window.z > frontmost.z ? window : frontmost,
			undefined,
		);

/**
 * Closing and minimizing share desktop semantics: reveal the frontmost remaining
 * non-minimized window instead of leaving an app-sized hole in the workspace.
 */
export const dismissAndReveal = (
	windows: DesktopWindow[],
	id: AppId,
	minimize: boolean,
): { windows: DesktopWindow[]; active: DesktopWindow | undefined } => {
	const next = minimize
		? updateWindow(windows, id, { minimized: true })
		: closeWindow(windows, id);
	return { windows: next, active: activeWindow(next) };
};

export const updateWindow = (
	windows: DesktopWindow[],
	id: AppId,
	patch: Partial<DesktopWindow>,
): DesktopWindow[] =>
	windows.map((window) =>
		window.id === id ? { ...window, ...patch } : window,
	);
export const closeWindow = (
	windows: DesktopWindow[],
	id: AppId,
): DesktopWindow[] => windows.filter((window) => window.id !== id);
