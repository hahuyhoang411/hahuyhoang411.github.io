const drawings = {
	about: <>
		<rect x="7" y="5" width="26" height="31" rx="3" fill="#fffbeb" />
		<path d="M12 30c0-10 16-10 16 0" fill="#6ba095" />
		<circle cx="20" cy="16" r="6" fill="#ffdfae" />
		<path d="M14 16a6 6 0 0 1 12 0l-4-3c-2 2-4 3-8 3Z" fill="#39433b" />
	</>,
	conferences: <>
		<path d="M12 3l8 13L28 3" stroke="#b24a30" strokeWidth="3" />
		<rect x="5" y="13" width="30" height="22" rx="3" fill="#fffbeb" />
		<path d="M6 17q0-3 3-3h22q3 0 3 3v3H6" fill="#df8362" stroke="none" />
		<path d="M17 16h6M20 25h10M20 29h7" />
		<circle cx="13" cy="27" r="3" fill="#eaba6d" />
	</>,
	contact: <>
		<path d="M4 13 20 3l16 10v20H4Z" fill="#e2bb8a" />
		<rect x="8" y="8" width="24" height="21" fill="#fffdf3" />
		<path d="M13 13h12m-12 4h8" stroke="#80988a" />
		<path d="m4 14 16 11 16-11v19H4Z" fill="#f3ce9c" />
		<path d="m4 33 12-10m20 10L24 23" />
		<circle cx="20" cy="25" r="3" fill="#c35a40" />
	</>,
	projects: <>
		<path d="M4 32V8h12l4 4h15v20Z" fill="#d79e49" />
		<path d="M8 26V11h6l4 4h14v11" fill="#fffdf3" />
		<path d="m4 32 3-15h30l-3 15Z" fill="#f4cb76" />
		<path d="M12 22h9" />
	</>,
	research: <>
		<path d="M6 5h23v26H6Z" fill="#aecbc8" />
		<path d="M9 8h23v26H9Z" fill="#fffdf3" />
		<path d="M14 14h12m-12 5h7m-7 5h4" />
		<circle cx="27" cy="25" r="7" fill="#b3d5d8" />
		<path d="m32 30 5 6" strokeWidth="3" />
	</>,
	travel: <>
		<path d="M15 13V8q0-2 2-2h6q2 0 2 2v5" fill="none" strokeWidth="2.5" />
		<rect x="3" y="12" width="34" height="22" rx="4" fill="#c88055" />
		<path d="M10 12v22m19-22v22" strokeWidth="3" stroke="#78503b" />
		<path d="m15 19 9-2 2 7-9 2Z" fill="#ffedbd" />
	</>,
	writing: <>
		<rect x="6" y="5" width="23" height="31" rx="2" fill="#7fa394" />
		<path d="M11 5v31m3-24h11v7H14Z" fill="#fffceb" />
		<path d="m20 34 1-7 13-19 4 3-13 19Z" fill="#f1bf56" />
		<path d="m21 27 4 3" />
	</>,
};

export default function LauncherArt({ id }: { id: keyof typeof drawings }) {
	return (
		<svg viewBox="0 0 40 40" fill="none" stroke="#423f33" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
			{drawings[id]}
		</svg>
	);
}
