import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { IndexItem } from "@/data/projects";
import { conferences } from "@/data/research";
import { posts } from "@/utils/blogUtils";
import DeskLink from "./DeskLink";
import WindowNavigation from "./WindowNavigation";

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
			{image && <span className="post-cover"><img src={image} alt="" width="160" height="90" loading="lazy" /></span>}
			<span className="card-copy">
				{label && <small>{label}</small>}
				<b>{title}</b>
				<span>{summary}</span>
			</span>
			<span className="card-arrow" aria-hidden="true">→</span>
		</>
	);
}

export function IndexPanel({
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
	const [lastItem, setLastItem] = useState<IndexItem>();
	const [showDetail, setShowDetail] = useState(false);
	const selected = showDetail ? lastItem : undefined;
	const detail = useRef<HTMLDivElement>(null);
	const lastSelection = useRef<HTMLButtonElement | null>(null);
	useLayoutEffect(() => {
		if (selected) {
			detail.current?.focus({ preventScroll: true });
			detail.current?.closest(".window-body")?.scrollTo(0, 0);
		} else {
			lastSelection.current?.focus();
		}
	}, [selected]);
	const source = selected?.source;
	const article = selected?.article;
	return (
		<div className="index-panel">
			<WindowNavigation
				canGoBack={showDetail}
				canGoForward={!showDetail && !!lastItem}
				onBack={() => setShowDetail(false)}
				onForward={() => setShowDetail(true)}
			/>
			{selected ? (
				<div className="detail-panel" ref={detail} tabIndex={-1}>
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
					{source && (source.href.startsWith("https://") ? (
						<a className="source-link" href={source.href} target="_blank" rel="noopener noreferrer">
							{source.label} ↗
						</a>
					) : (
						<DeskLink open={open} route={source.href} className="source-link">{source.label} ↗</DeskLink>
					))}
					{article && (
						<DeskLink open={open} route={article.href} className="source-link">{article.label} →</DeskLink>
					)}
				</div>
			) : (
				<div className="list-panel">
					<CardHeading title={title}>
						{profileHref && <a className="source-link" href={profileHref}>Google Scholar ↗</a>}
					</CardHeading>
					<div className="card-list">
						{items.map((item) => (
							<button
								type="button"
								className="index-entry"
								key={item.title}
								ref={lastItem === item ? lastSelection : undefined}
								onClick={() => {
									setLastItem(item);
									setShowDetail(true);
								}}
							>
								<CardContent image={item.image} title={item.title} summary={item.summary} label={item.tag} />
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}

export function ConferencesPanel() {
	return (
		<section className="list-panel catalog-panel" aria-label="Conferences">
			<CardHeading title="Conferences" />
			<div className="card-list">
				{conferences.map(({ summary, when, title, role, href, image }) => (
					<a className="index-entry conference-entry" href={href} key={title}>
						<CardContent image={image} title={title} label={`${role} · ${when}`} summary={summary} />
					</a>
				))}
			</div>
		</section>
	);
}

export function WritingPanel({ open }: { open: (route: string) => void }) {
	const [query, setQuery] = useState("");
	const search = query.trim().toLowerCase();
	const results = useMemo(
		() =>
			posts.filter((post) =>
				`${post.title} ${post.excerpt} ${post.tags.join(" ")}`
					.toLowerCase()
					.includes(search),
			),
		[search],
	);
	return (
		<div className="list-panel catalog-panel">
			<CardHeading title="Writing">
				<label>
					Search writing
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						name="query" type="search" autoComplete="off"
						placeholder="Search titles and topics…"
					/>
				</label>
			</CardHeading>
			{results.length === 0 ? (
				<div className="empty-state">
					<p role="status">No articles match “{query}”.</p>
					<button type="button" onClick={() => setQuery("")}>
						Clear search
					</button>
				</div>
			) : (
				<div className="post-list card-list">
					{results.map((post) => (
						<DeskLink open={open} route={`/blog/${post.id}`} key={post.id} className="index-entry">
							<CardContent image={post.heroImage} title={post.title} summary={post.excerpt} label={`${post.date} · ${post.readTime}`} />
						</DeskLink>
					))}
				</div>
			)}
		</div>
	);
}
