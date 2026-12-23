// lazy glob: the article layout chain imports this module, so eager imports
// of the same markdown files would create a circular dependency (partial
// modules in dev). Importing at call time (render) avoids it.
const modules = import.meta.glob('../pages/blog/**/*.md');

async function loadBlogPosts() {
	const loaded = await Promise.all(Object.values(modules).map((module) => module()));

	// partial module records can still slip through in dev
	return loaded
		.filter((module) => module?.frontmatter)
		.map((module) => ({
			title: module.frontmatter.title,
			lang: module.frontmatter.lang,
			translationKey: module.frontmatter.translationKey,
			pubDate: module.frontmatter.pubDate,
			url: module.url
		}));
}

// all versions of one article, EN first
export async function getTranslations(translationKey) {
	const posts = await loadBlogPosts();

	return posts
		.filter((post) => post.translationKey === translationKey)
		.sort((a, b) => (a.lang === 'en' ? -1 : b.lang === 'en' ? 1 : 0));
}

// one entry per article (EN preferred), newest first — for the explorer nav
export async function getNavPosts() {
	const posts = await loadBlogPosts();
	const groups = new Map();

	for (const post of posts) {
		const key = post.translationKey || post.url;
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key).push(post);
	}

	return [...groups.values()]
		.map((versions) => {
			const en = versions.find((version) => version.lang === 'en') || versions[0];
			return {
				title: en.title,
				url: en.url,
				translations: versions.map((version) => version.url),
				pubDate: en.pubDate
			};
		})
		.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
}
