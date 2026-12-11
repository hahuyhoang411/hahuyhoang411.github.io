export const homeDescription = "Personal portfolio and blog of Huy Hoang Ha, pharmacist and LLM researcher building clinical intelligence for Vietnamese hospitals.";

export const apps = [
	{
		id: "about", label: "About", route: "/",
		description: homeDescription,
		priority: "1.0", changefreq: "weekly",
	},
	{
		id: "writing", label: "Writing", route: "/blog",
		description: "Notes on language models, research, and building clinical AI.",
		priority: "0.8", changefreq: "weekly",
	},
	{
		id: "contact", label: "Contact", route: "/contact",
		description: "Contact Hoang Ha for research, healthcare AI, and collaboration.",
		priority: "0.6", changefreq: "monthly",
	},
	{
		id: "projects", label: "Projects", route: "/projects",
		description: "Selected projects in clinical intelligence and language-model research.",
		priority: "0.8", changefreq: "weekly",
	},
	{
		id: "research", label: "Research", route: "/research",
		description: "Research datasets and infrastructure for Vietnamese clinical AI.",
		priority: "0.8", changefreq: "weekly",
	},
	{
		id: "travel", label: "Travel", route: "/travel",
		description: "Places Hoang Ha has visited across Asia and Europe.",
		priority: "0.6", changefreq: "monthly",
	},
	{
		id: "conferences", label: "Conferences", route: "/conferences",
		description: "Conference talks and events attended by Hoang Ha.",
		priority: "0.5", changefreq: "monthly",
	},
] as const;
