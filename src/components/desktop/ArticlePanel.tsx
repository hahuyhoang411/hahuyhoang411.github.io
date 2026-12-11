import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import JsonLd from "@/components/JsonLd";
import SEO from "@/components/SEO";
import { blogPostingSchema } from "@/data/schema";
import { blogSlugFromPath } from "@/data/site";
import { getBlogPost } from "@/utils/blogUtils";
import DeskLink from "./DeskLink";

const BlogPostContent = lazy(() => import("@/components/blog/BlogPostContent"));

export default function ArticlePanel({
	route,
	open,
	active,
}: {
	route: string;
	open: (route: string) => void;
	active: boolean;
}) {
	const slug = blogSlugFromPath(route) ?? "";
	const post = getBlogPost(slug);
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
				<DeskLink open={open} route="/blog">
					Back to writing
				</DeskLink>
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
					<JsonLd data={blogPostingSchema({ ...post, slug })} />
				</>
			)}
			<div className="window-navigation">
				<DeskLink open={open} route="/blog" aria-label="Back to writing">
					←
				</DeskLink>
			</div>
			<p className="article-date">
				{post.date}, {post.readTime}
			</p>
			<h1>{post.title}</h1>
			<p className="article-excerpt">{post.excerpt}</p>
			<figure className="article-cover">
				<img src={post.heroImage} alt={`${post.title} cover`} />
			</figure>
			<Suspense fallback={<p className="loading-state">Loading article…</p>}>
				<BlogPostContent content={post.content} />
			</Suspense>
		</article>
	);
}
