import { useState } from "react";
import { meddiesApp, meddiesResearch, phd } from "@/data/projects";
import DeskLink from "./DeskLink";

const snapshots = [
	{ file: "founder", alt: "Hoang Ha standing in front of a yellow wall" },
	{ file: "fosdem2025", alt: "Speaking at FOSDEM 2025" },
	{ file: "chamonix", alt: "A sunny day in Chamonix" },
];

function PhotoStack() {
	const [front, setFront] = useState(0);
	return (
		<button
			type="button"
			className="snapshots"
			onClick={() => setFront((front + 1) % snapshots.length)}
			aria-label="Show next photo"
		>
			{snapshots.map(({ file, alt }, i) => (
				<span className="print" key={file} data-depth={(i - front + snapshots.length) % snapshots.length}>
					<img src={`/assets/about/${file}.webp`} alt={alt} fetchPriority={i ? "low" : "high"} />
				</span>
			))}
			<img className="scooter" src="/assets/vietnam-stickers/41.png" alt="" />
			<span className="snapshot-count" aria-live="polite">
				<span className="sr-only">{snapshots[front].alt}, photo </span>
				{front + 1} / {snapshots.length} <span aria-hidden="true">→</span>
			</span>
		</button>
	);
}

export default function Introduction({ onCareer, open }: {
	onCareer: () => void;
	open: (path: string) => void;
}) {
	return (
		<div className="about-panel">
			<div className="introduction">
				<h1>Hi, I’m Hoang Ha.</h1>
				<p>
					I trained as a pharmacist. My PhD thesis is titled{" "}
					<DeskLink open={open} route={phd.source.href}>{phd.title}</DeskLink>.
				</p>
				<p>
					I’m building <DeskLink open={open} route={meddiesApp.source.href}>{meddiesApp.title}</DeskLink> so clinicians can spend less time on routine hospital tasks and more time with patients.
				</p>
				<p>
					<DeskLink open={open} route={meddiesResearch.source.href}>{meddiesResearch.title}</DeskLink> is a group for young scientists taking on ambitious projects for Southeast Asia. We want to show that Vietnamese researchers can compete with the world’s best.
				</p>
				<div className="panel-actions">
					<DeskLink open={open} className="primary-action" route="/projects/">See projects <span aria-hidden="true">→</span></DeskLink>
					<button type="button" onClick={onCareer}>Career and education</button>
				</div>
			</div>
			<PhotoStack />
		</div>
	);
}
