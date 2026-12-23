<script setup>
import { ref, onMounted, onUnmounted, watch } from "vue";

defineProps({
	projects: {
		type: Array,
		default: () => [],
	},
	posts: {
		type: Array,
		default: () => [],
	},
});

const navigation = ref("home");
const isCollapsed = ref(false);
const isProjectsOpen = ref(false);
const isBlogOpen = ref(false);
const isLiveStory = ref(false);
const isPazienti = ref(false);
const isModo = ref(false);
const isF1Consulting = ref(false);
const isLanguages = ref(true);
const isFrameworks = ref(false);
const isLibraries = ref(false);
const isStyling = ref(false);
const isDevTools = ref(false);
const isDesign = ref(false);
const currentPath = ref("");
const currentHash = ref("");

const updateHash = () => {
	currentHash.value = window.location.hash;
};

onMounted(() => {
	currentPath.value = window.location.pathname.replace(/\/+$/, "") || "/";
	currentHash.value = window.location.hash;
	if (currentPath.value.startsWith("/work")) {
		navigation.value = "work";
		if (currentHash.value.includes("pazienti")) {
			isPazienti.value = true;
		} else if (currentHash.value.includes("modo")) {
			isModo.value = true;
		} else if (currentHash.value.includes("f1")) {
			isF1Consulting.value = true;
		} else {
			isLiveStory.value = true;
		}
	}
	isProjectsOpen.value =
		currentPath.value.startsWith("/projects") ||
		sessionStorage.getItem("explorer-projects-open") === "true";
	isBlogOpen.value =
		currentPath.value.startsWith("/blog") ||
		sessionStorage.getItem("explorer-blog-open") === "true";
	if (window.matchMedia("(max-width: 767px)").matches) {
		isCollapsed.value = true;
	}
	window.addEventListener("hashchange", updateHash);
});

onUnmounted(() => {
	window.removeEventListener("hashchange", updateHash);
});

const isActive = (url) => {
	if (currentPath.value === "") return false;
	const [path, hash] = url.split("#");
	if (currentPath.value !== (path.replace(/\/+$/, "") || "/")) return false;
	return !hash || currentHash.value === `#${hash}`;
};

const toggleProjects = () => {
	isProjectsOpen.value = !isProjectsOpen.value;
	sessionStorage.setItem("explorer-projects-open", isProjectsOpen.value);
};

const toggleBlog = () => {
	isBlogOpen.value = !isBlogOpen.value;
	sessionStorage.setItem("explorer-blog-open", isBlogOpen.value);
};

const isPostActive = (post) => {
	return [post.url, ...(post.translations || [])].some(
		(url) => (url.replace(/\/+$/, "") || "/") === currentPath.value,
	);
};

const labelTitle = (e) => {
	const label = e.target.closest && e.target.closest(".c-accordion__label");
	if (!label) return;
	label.title = label.scrollWidth > label.clientWidth ? label.textContent : "";
};

const toggleLiveStory = () => {
	isLiveStory.value = !isLiveStory.value;
};

const togglePazienti = () => {
	isPazienti.value = !isPazienti.value;
};

const toggleModo = () => {
	isModo.value = !isModo.value;
};

const toggleF1Consulting = () => {
	isF1Consulting.value = !isF1Consulting.value;
};

const toggleLanguages = () => {
	isLanguages.value = !isLanguages.value;
};

const toggleFrameworks = () => {
	isFrameworks.value = !isFrameworks.value;
};

const toggleLibraries = () => {
	isLibraries.value = !isLibraries.value;
};

const toggleStyling = () => {
	isStyling.value = !isStyling.value;
};

const toggleDevTools = () => {
	isDevTools.value = !isDevTools.value;
};

const toggleDesign = () => {
	isDesign.value = !isDesign.value;
};

const toggleNav = (view) => {
	if (view === navigation.value) {
		isCollapsed.value = !isCollapsed.value;
	} else {
		navigation.value = view;
		isCollapsed.value = false;
	}
};

watch(isCollapsed, (collapsed) => {
	document.body.classList.toggle("o-main--collapsed", collapsed);
});
</script>

<template>
	<header
		class="c-header"
		:class="{ 'c-header--collapsed': isCollapsed }"
		@mouseover="labelTitle"
	>
		<nav class="c-header__nav c-header__nav--main">
			<ul class="c-header__list">
				<li
					class="c-header__item"
					:class="{ 'c-header__item--active': navigation === 'home' }"
					@click="toggleNav('home')"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M16.892 16.733a2.25 2.25 0 0 1-2.25 2.25H6.344a2.25 2.25 0 0 1-2.25-2.25V8.602c0-.597.237-1.169.658-1.59l4.35-4.352a2.25 2.25 0 0 1 1.59-.66h3.95a2.25 2.25 0 0 1 2.25 2.25zm-2.25.75a.75.75 0 0 0 .75-.75V4.25a.75.75 0 0 0-.75-.75h-3.82l.003 2.98a2.25 2.25 0 0 1-2.25 2.251H5.594v8.002c0 .415.336.75.75.75zM6.653 7.231l2.67-2.672.002 1.922a.75.75 0 0 1-.75.75z"
							clip-rule="evenodd"
						/>
						<path
							fill="currentColor"
							d="M18.407 5.684a.75.75 0 0 1 1.5 0v11.567a4.75 4.75 0 0 1-4.75 4.75h-7.36a.75.75 0 0 1 0-1.5h7.36a3.25 3.25 0 0 0 3.25-3.25z"
						/>
					</svg>
				</li>
				<li
					class="c-header__item"
					:class="{ 'c-header__item--active': navigation === 'tech' }"
					@click="toggleNav('tech')"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 25 24"
					>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M5.604 3.25a2.25 2.25 0 0 0-2.25 2.25V9a2.25 2.25 0 0 0 2.25 2.25h3.5A2.25 2.25 0 0 0 11.354 9V5.5a2.25 2.25 0 0 0-2.25-2.25zm-.75 2.25a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75V9a.75.75 0 0 1-.75.75h-3.5a.75.75 0 0 1-.75-.75zM5.604 12.75A2.25 2.25 0 0 0 3.354 15v3.5a2.25 2.25 0 0 0 2.25 2.25h3.5a2.25 2.25 0 0 0 2.25-2.25V15a2.25 2.25 0 0 0-2.25-2.25zM4.854 15a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75h-3.5a.75.75 0 0 1-.75-.75zM12.854 5.5a2.25 2.25 0 0 1 2.25-2.25h3.5a2.25 2.25 0 0 1 2.25 2.25V9a2.25 2.25 0 0 1-2.25 2.25h-3.5A2.25 2.25 0 0 1 12.854 9zm2.25-.75a.75.75 0 0 0-.75.75V9c0 .414.335.75.75.75h3.5a.75.75 0 0 0 .75-.75V5.5a.75.75 0 0 0-.75-.75zM15.104 12.75a2.25 2.25 0 0 0-2.25 2.25v3.5a2.25 2.25 0 0 0 2.25 2.25h3.5a2.25 2.25 0 0 0 2.25-2.25V15a2.25 2.25 0 0 0-2.25-2.25zm-.75 2.25a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75h-3.5a.75.75 0 0 1-.75-.75z"
							clip-rule="evenodd"
						/>
					</svg>
				</li>
				<li
					class="c-header__item"
					:class="{ 'c-header__item--active': navigation === 'work' }"
					@click="toggleNav('work')"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M6.247 3.25a2.25 2.25 0 0 0-2.25 2.25v8.174q-.196.267-.308.59l-1.212 3.5a2.25 2.25 0 0 0 2.126 2.986H19.39a2.25 2.25 0 0 0 2.126-2.986l-1.211-3.5a2.3 2.3 0 0 0-.308-.59V5.5a2.25 2.25 0 0 0-2.25-2.25zm11.932 11H5.815a.75.75 0 0 0-.709.505l-1.211 3.5a.75.75 0 0 0 .708.995H19.39a.75.75 0 0 0 .709-.995l-1.212-3.5a.75.75 0 0 0-.708-.505m.318-1.5V5.5a.75.75 0 0 0-.75-.75h-11.5a.75.75 0 0 0-.75.75v7.25z"
							clip-rule="evenodd"
						/>
					</svg>
				</li>
			</ul>
			<ul class="c-header__list">
				<li
					class="c-header__item"
					:class="{ 'c-header__item--active': navigation === 'social' }"
					@click="toggleNav('social')"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M10.94 14.64c.3.29.68.44 1.06.44.39 0 .77-.15 1.06-.44l2.29-2.29c.45-.45.7-1.05.7-1.69s-.25-1.24-.7-1.69c-.89-.89-2.45-.9-3.35-.03-.93-.9-2.43-.89-3.35.03-.45.45-.7 1.05-.7 1.69s.25 1.24.7 1.69zm-1.49-3.98c0-.24.09-.46.26-.63.35-.34.91-.35 1.26 0l.5.5c.29.29.77.29 1.06 0l.5-.5c.34-.34.92-.34 1.26 0 .17.17.26.39.26.63s-.09.46-.26.63L12 13.58l-2.29-2.29a.88.88 0 0 1-.26-.63"
							clip-rule="evenodd"
						/>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M9.25 3.75A6.75 6.75 0 0 0 2.5 10.5v11.218a.75.75 0 0 0 1.25.559l3.885-3.479h6.34a7.524 7.524 0 0 0 0-15.048zM4 10.5c0-2.9 2.35-5.25 5.25-5.25h4.726a6.024 6.024 0 1 1 0 12.048H7.348a.75.75 0 0 0-.5.192L4 20.04z"
							clip-rule="evenodd"
						/>
					</svg>
				</li>
			</ul>
		</nav>
		<div class="c-header__container">
			<div class="c-header__content">
				<template v-if="navigation === 'home'">
					<div class="c-header__top">
						<span class="c-header__logo">lela.codes</span>
						<span class="c-header__category">explorer</span>
					</div>
					<nav class="c-header__nav c-header__nav--content">
						<ul class="c-accordion">
							<li
								class="c-accordion__item"
								:class="{ 'c-accordion__item--active': isActive('/') }"
							>
								<a href="/">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="M11.1 8.67a.9.9 0 1 0 1.8 0 .9.9 0 0 0-1.8 0M12 16.19a.75.75 0 0 1-.75-.75v-4.225a.75.75 0 1 1 1.5 0v4.224a.75.75 0 0 1-.75.75"
										/>
										<path
											fill="currentColor"
											fill-rule="evenodd"
											d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M3.5 12a8.5 8.5 0 1 1 17 0 8.5 8.5 0 0 1-17 0"
											clip-rule="evenodd"
										/>
									</svg>
									<span class="c-accordion__label">README.md</span>
								</a>
							</li>
							<li
								class="c-accordion__item"
								:class="{ 'c-accordion__item--active': isActive('/uses') }"
							>
								<a href="/uses">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="M11.1 8.67a.9.9 0 1 0 1.8 0 .9.9 0 0 0-1.8 0M12 16.19a.75.75 0 0 1-.75-.75v-4.225a.75.75 0 1 1 1.5 0v4.224a.75.75 0 0 1-.75.75"
										/>
										<path
											fill="currentColor"
											fill-rule="evenodd"
											d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2M3.5 12a8.5 8.5 0 1 1 17 0 8.5 8.5 0 0 1-17 0"
											clip-rule="evenodd"
										/>
									</svg>
									<span class="c-accordion__label">USES.md</span>
								</a>
							</li>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isProjectsOpen }"
								@click="toggleProjects"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Projects</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isProjectsOpen">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive(project.url),
									}"
									v-for="project in projects"
									:key="project.url"
								>
									<a :href="project.url">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">{{ project.title }}</span>
									</a>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isBlogOpen }"
								@click="toggleBlog"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Blog</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isBlogOpen">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isPostActive(post),
									}"
									v-for="post in posts"
									:key="post.url"
								>
									<a :href="post.url">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
										>
											<path
												fill="currentColor"
												d="M6.247 3.25a2.25 2.25 0 0 0-2.25 2.25v8.174q-.196.267-.308.59l-1.212 3.5a2.25 2.25 0 0 0 2.126 2.986H19.39a2.25 2.25 0 0 0 2.126-2.986l-1.211-3.5a2.3 2.3 0 0 0-.308-.59V5.5a2.25 2.25 0 0 0-2.25-2.25zm11.932 11a.75.75 0 0 1 .708.505l1.212 3.5a.75.75 0 0 1-.709.995H4.603a.75.75 0 0 1-.708-.995l1.211-3.5a.75.75 0 0 1 .709-.505zm.318-1.5h-13V5.5a.75.75 0 0 1 .75-.75h11.5a.75.75 0 0 1 .75.75z"
											/>
										</svg>
										<span class="c-accordion__label">{{ post.title }}</span>
									</a>
								</li>
							</ul>
						</ul>
					</nav>
				</template>

				<template v-if="navigation === 'tech'">
					<div class="c-header__top">
						<span class="c-header__logo">lela.codes</span>
						<span class="c-header__category">tech stack</span>
					</div>
					<nav class="c-header__nav c-header__nav--content">
						<ul class="c-accordion c-accordion--tech">
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isLanguages }"
								@click="toggleLanguages"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Languages</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isLanguages">
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 630">
										<path fill="#f7df1e" d="M0 0h630v630H0z" />
										<path
											d="M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 11-28.33 25.37 0 17.76 11 24.95 36.4 35.95l14.8 6.34c50.3 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-98.1 82.5-54.98 0-90.5-26.2-107.88-60.54zm-209.13 5.13c9.3 16.5 17.76 30.45 38.1 30.45 19.45 0 31.72-7.61 31.72-37.2v-201.3h59.2v202.1c0 61.3-35.94 89.2-88.4 89.2-47.4 0-74.85-24.53-88.81-54.075z"
										/>
									</svg>
									<span class="c-accordion__label">JavaScript</span>
								</li>
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
										<title>HTML5 Logo</title>
										<path
											d="M108.4 0h23v22.8h21.2V0h23v69h-23V46h-21v23h-23.2M206 23h-20.3V0h63.7v23H229v46h-23m53.5-69h24.1l14.8 24.3L313.2 0h24.1v69h-23V34.8l-16.1 24.8-16.1-24.8V69h-22.6m89.2-69h23v46.2h32.6V69h-55.6"
										/>
										<path
											fill="#e44d26"
											d="m107.6 471-33-370.4h362.8l-33 370.2L255.7 512"
										/>
										<path fill="#f16529" d="M256 480.5V131h148.3L376 447" />
										<path
											fill="#ebebeb"
											d="M142 176.3h114v45.4h-64.2l4.2 46.5h60v45.3H154.4m2 22.8H202l3.2 36.3 50.8 13.6v47.4l-93.2-26"
										/>
										<path
											fill="#fff"
											d="M369.6 176.3H255.8v45.4h109.6m-4.1 46.5H255.8v45.4h56l-5.3 59-50.7 13.6v47.2l93-25.8"
										/>
									</svg>
									<span class="c-accordion__label">HTML5</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										aria-labelledby="css-logo-title css-logo-description"
										viewBox="0 0 1000 1000"
									>
										<title>CSS Logo</title>
										<desc>
											A purple square with rounded corners and the letters CSS
											inside in white
										</desc>
										<path
											fill="#639"
											d="M0 0h840a160 160 0 0 1 160 160v680a160 160 0 0 1-160 160H160A160 160 0 0 1 0 840z"
										/>
										<path
											fill="#fff"
											d="M358.1 920c-64.23-.06-103.86-36.23-103.1-102.79V648.82c0-33.74 9.88-59.4 29.64-76.96 35.49-34.19 117.83-36.27 152.59.52 21.42 18.89 29.5 57.48 27.58 93.49h-73.72c.56-14.15-.19-35.58-8.51-43.65-10.81-14.63-39.36-12.91-46.91 2.32-4.64 8.26-6.96 20.49-6.96 36.67v146.18c0 30.65 10.65 46.15 31.96 46.49 9.96 0 17.53-3.62 22.68-10.85 7.19-8.58 8.31-27.58 7.73-41.32h73.72c5.04 70.07-36.32 119.16-106.71 118.29Zm234.04 0c-71.17.98-103.01-49.66-101.04-118.29h69.59c-1.93 29.92 8.35 57.17 32.99 55.27 10.99 0 18.73-3.44 23.2-10.33 8.5-12.59 10.09-48.95-2.06-63.02-8.49-13.55-39.03-25.51-55.16-33.57-23.03-11.02-39.61-24.1-49.75-39.26-22.87-33.64-20.75-107.48 11.34-137.4 31.18-36.92 112.61-38.62 143.82-.77 19.25 19.51 27.66 57.9 26.03 93.23h-67.02c.57-14.52-.8-37.95-6.44-46.49-3.95-7.23-11.43-10.85-22.42-10.85-19.59 0-29.38 11.71-29.38 35.12.21 24.86 9.9 35.06 32.48 45.45 29.24 11.36 66.42 30.76 79.9 54.24 40.2 71.54 12.62 180.82-86.09 176.65Zm224.76 0c-71.17.98-103.01-49.66-101.04-118.29h69.59c-1.93 29.92 8.35 57.17 32.99 55.27 10.99 0 18.73-3.44 23.2-10.33 8.5-12.59 10.09-48.95-2.06-63.02-8.49-13.55-39.03-25.51-55.16-33.57-23.03-11.02-39.61-24.1-49.75-39.26-22.87-33.64-20.75-107.48 11.34-137.4 31.18-36.92 112.61-38.62 143.82-.77 19.25 19.51 27.66 57.9 26.03 93.23h-67.02c.57-14.52-.8-37.95-6.44-46.49-3.95-7.23-11.43-10.85-22.42-10.85-19.59 0-29.38 11.71-29.38 35.12.21 24.86 9.9 35.06 32.48 45.45 29.24 11.36 66.42 30.76 79.9 54.24 40.2 71.54 12.62 180.82-86.09 176.65Z"
										/>
									</svg>
									<span class="c-accordion__label">CSS</span>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isFrameworks }"
								@click="toggleFrameworks"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Frameworks</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isFrameworks">
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 261.76 226.69"
									>
										<path
											fill="#41b883"
											d="m161.096.001-30.224 52.35L100.647.002H-.005L130.872 226.69 261.749 0z"
										/>
										<path
											fill="#34495e"
											d="m161.096.001-30.224 52.35L100.647.002H52.346l78.526 136.01L209.398.001z"
										/>
									</svg>
									<span class="c-accordion__label">Vue.js</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 85 107"
									>
										<path
											fill="#fff"
											d="M27.59 91.137c-4.834-4.42-6.246-13.704-4.232-20.43 3.492 4.241 8.33 5.584 13.342 6.343 7.737 1.17 15.336.732 22.523-2.804.822-.405 1.582-.943 2.48-1.489.675 1.957.85 3.932.615 5.943-.573 4.896-3.01 8.678-6.885 11.545-1.55 1.147-3.19 2.172-4.79 3.253-4.917 3.323-6.247 7.22-4.4 12.888.044.139.084.277.183.614-2.51-1.124-4.344-2.76-5.742-4.911-1.475-2.27-2.177-4.78-2.214-7.498-.019-1.322-.019-2.656-.197-3.96-.434-3.178-1.926-4.601-4.737-4.683-2.884-.084-5.166 1.699-5.771 4.507-.046.216-.113.429-.18.68zM0 69.587s14.314-6.973 28.668-6.973L39.49 29.12c.405-1.62 1.588-2.72 2.924-2.72s2.518 1.1 2.924 2.72L56.16 62.614c17 0 28.668 6.973 28.668 6.973S60.514 3.352 60.467 3.219C59.769 1.261 58.591 0 57.003 0H27.827c-1.588 0-2.718 1.261-3.464 3.22C24.311 3.35 0 69.586 0 69.586"
										/>
									</svg>
									<span class="c-accordion__label">Astro</span>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isLibraries }"
								@click="toggleLibraries"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Libraries</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isLibraries">
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										xmlns:xlink="http://www.w3.org/1999/xlink"
										viewBox="0 0 319 477"
									>
										<linearGradient id="a">
											<stop offset="0" stop-color="#52ce63" />
											<stop offset="1" stop-color="#51a256" />
										</linearGradient>
										<linearGradient
											xlink:href="#a"
											id="b"
											x1="55.342%"
											x2="42.817%"
											y1="0%"
											y2="42.863%"
										/>
										<linearGradient
											xlink:href="#a"
											id="c"
											x1="55.349%"
											x2="42.808%"
											y1="0%"
											y2="42.863%"
										/>
										<linearGradient
											id="d"
											x1="50%"
											x2="50%"
											y1="0%"
											y2="58.811%"
										>
											<stop offset="0" stop-color="#8ae99c" />
											<stop offset="1" stop-color="#52ce63" />
										</linearGradient>
										<linearGradient
											id="e"
											x1="51.378%"
											x2="44.585%"
											y1="17.473%"
											y2="100%"
										>
											<stop offset="0" stop-color="#ffe56c" />
											<stop offset="1" stop-color="#ffc63a" />
										</linearGradient>
										<g
											fill="none"
											fill-rule="evenodd"
											transform="translate(-34 -24)"
										>
											<path
												fill="url(#b)"
												d="M103.95 258.274c44.362-4.36 60.015-40.391 65.354-94.7s-30.933-103.45-46.02-101.967c-15.089 1.483-63.04 58.905-68.378 113.213s4.683 87.815 49.045 83.454"
												transform="rotate(-38 137.962 147.099)"
											/>
											<path
												fill="url(#c)"
												d="M275.877 258.274c44.361 4.36 53.167-29.265 47.828-83.573-5.338-54.309-52.073-111.611-67.161-113.094s-52.575 47.54-47.236 101.848 22.207 90.458 66.569 94.819"
												transform="rotate(52 240.026 189.003)"
											/>
											<path
												fill="url(#d)"
												d="M188.37 216.876c39.942 0 50.953-38.252 50.953-97.898C239.323 59.33 201.955.876 188.37.876s-52.047 58.455-52.047 118.102c0 59.646 12.105 97.898 52.047 97.898"
												transform="rotate(7 8.977 277.799)"
											/>
											<path
												fill="url(#e)"
												d="M184.473 501C267.593 501 335 476.855 335 367.355S267.592 168 184.473 168 34 257.855 34 367.355 101.355 501 184.473 501"
											/>
											<ellipse
												cx="260.5"
												cy="335"
												fill="#eaadcc"
												rx="21.5"
												ry="10"
											/>
											<ellipse
												cx="102.5"
												cy="329"
												fill="#eaadcc"
												rx="21.5"
												ry="10"
												transform="rotate(7 102.5 329)"
											/>
											<path
												stroke="#000"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="6"
												d="M198.248 331.459q-9.707 7.888-22.422 6.435-12.717-1.453-18.85-10.556"
											/>
											<path
												fill="#000"
												d="M114.983 279.418a21.44 21.44 0 0 1 15.414 5.762 21.43 21.43 0 0 1 6.824 14.974 21.43 21.43 0 0 1-5.763 15.414 21.43 21.43 0 0 1-14.975 6.824 21.43 21.43 0 0 1-15.413-5.763 21.43 21.43 0 0 1-6.823-14.975 21.43 21.43 0 0 1 5.762-15.413 21.43 21.43 0 0 1 14.974-6.823"
											/>
											<path
												fill="#fff"
												d="M116.112 297.39a7.001 7.001 0 0 0-13.992.488 7 7 0 0 0 13.992-.489"
											/>
											<path
												fill="#000"
												d="M245.253 284.875a21.43 21.43 0 0 1 15.414 5.762 21.43 21.43 0 0 1 6.824 14.974 21.43 21.43 0 0 1-5.763 15.414 21.43 21.43 0 0 1-14.974 6.824 21.43 21.43 0 0 1-15.413-5.763 21.43 21.43 0 0 1-6.824-14.975 21.43 21.43 0 0 1 5.763-15.412 21.43 21.43 0 0 1 14.973-6.824"
											/>
											<g fill="#fff">
												<path
													fill-rule="nonzero"
													stroke="#fff"
													stroke-width="3"
													d="M134.223 300.259c.356 10.212-7.633 18.778-17.845 19.134-10.21.357-18.776-7.63-19.133-17.843-.356-10.211 7.631-18.777 17.842-19.134 10.212-.357 18.78 7.631 19.136 17.843zm5.996-.21c-.472-13.523-11.818-24.102-25.341-23.63s-24.101 11.817-23.63 25.34c.473 13.524 11.817 24.103 25.34 23.63 13.524-.471 24.103-11.816 23.631-25.34zM264.492 305.715c.357 10.213-7.63 18.779-17.843 19.135-10.21.357-18.777-7.63-19.134-17.843-.357-10.211 7.632-18.777 17.843-19.134s18.778 7.631 19.134 17.842zm5.997-.209c-.472-13.523-11.817-24.102-25.34-23.63s-24.103 11.817-23.63 25.34c.472 13.524 11.817 24.103 25.34 23.63 13.524-.471 24.102-11.816 23.63-25.34z"
												/>
												<path
													d="M246.381 302.846a7 7 0 1 0-13.992.49 7 7 0 0 0 13.992-.49"
												/>
											</g>
											<g stroke-linecap="round" stroke-width="11">
												<g stroke="#ecb732">
													<path d="m70.5 377.5 74 77M134.5 386.5l-47 50" />
												</g>
												<g stroke="#ecb732">
													<path d="m297.5 377.5-74 77M233.5 386.5l47 50" />
												</g>
												<g stroke="#ffc73b">
													<path d="m214.5 207.5-49 49M204.5 256.5l-49-49" />
												</g>
											</g>
										</g>
									</svg>
									<span class="c-accordion__label">Pinia</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 261.76 226.69"
									>
										<path
											fill="#41b883"
											d="m161.096.001-30.224 52.35L100.647.002H-.005L130.872 226.69 261.749 0z"
										/>
										<path
											fill="#34495e"
											d="m161.096.001-30.224 52.35L100.647.002H52.346l78.526 136.01L209.398.001z"
										/>
									</svg>
									<span class="c-accordion__label">Vue Router</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="#35495e"
											d="M18.38.25v12.606a6.38 6.38 0 1 1-12.76 0V.25h4.514v12.606a1.866 1.866 0 1 0 3.732 0V.25z"
										/>
										<path
											fill="#41b883"
											d="M22.892.25v12.606c0 6.016-4.876 10.894-10.892 10.894S1.108 18.872 1.108 12.856V.25H5.62v12.606a6.38 6.38 0 0 0 12.758 0V.25z"
										/>
									</svg>
									<span class="c-accordion__label">VueUse</span>
								</li>
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
										<path
											fill="#5a29e4"
											d="m34 43.978 27.38-22.913.038 91.495-9.32 7.74-.153-76.091zM96.962 82.323l-27.38 22.912-.038-91.495L78.863 6l.154 76.091z"
										/>
									</svg>
									<span class="c-accordion__label">Axios</span>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isStyling }"
								@click="toggleStyling"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Styling</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isStyling">
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										xml:space="preserve"
										viewBox="0 0 547.8 410.6"
									>
										<path
											fill="#cd6799"
											d="M471.4 236c-19.1.1-35.7 4.7-49.6 11.5-5.1-10.1-10.2-19.1-11.1-25.7-1-7.7-2.2-12.4-1-21.6s6.6-22.3 6.5-23.3-1.2-5.7-12.2-5.8-20.5 2.1-21.6 5-3.2 9.5-4.6 16.3c-1.9 10-22 45.7-33.5 64.4-3.7-7.3-6.9-13.7-7.6-18.8-1-7.7-2.2-12.4-1-21.6s6.6-22.3 6.5-23.3-1.2-5.7-12.2-5.8-20.5 2.1-21.6 5-2.3 9.7-4.6 16.3-29 66.2-36 81.6c-3.6 7.9-6.7 14.2-8.9 18.5 0 0-.1.3-.4.8-1.9 3.7-3 5.7-3 5.7v.1c-1.5 2.7-3.1 5.2-3.9 5.2-.6 0-1.7-7.2.2-17 4-20.7 13.5-52.9 13.4-54 0-.6 1.8-6.2-6.2-9.1-7.8-2.9-10.6 1.9-11.3 1.9s-1.2 1.7-1.2 1.7 8.7-36.2-16.6-36.2c-15.8 0-37.6 17.3-48.4 32.9-6.8 3.7-21.3 11.6-36.8 20.1-5.9 3.3-12 6.6-17.7 9.7-.4-.4-.8-.9-1.2-1.3-30.6-32.7-87.2-55.8-84.8-99.7.9-16 6.4-58 108.7-109 84.2-41.5 151.2-30 162.8-4.5 16.6 36.4-35.9 104-122.9 113.8-33.2 3.7-50.6-9.1-55-13.9-4.6-5-5.3-5.3-7-4.3-2.8 1.5-1 6 0 8.6 2.6 6.8 13.3 18.8 31.4 24.7 16 5.2 54.9 8.1 102-10.1 52.7-20.4 93.9-77.1 81.8-124.6C330.7 2 250.7-13.9 175 13 130 29 81.2 54.2 46.1 87 4.4 126-2.2 159.9.5 174.1c9.7 50.4 79.2 83.2 107 107.5-1.4.8-2.7 1.5-3.8 2.1-13.9 6.9-66.9 34.6-80.1 63.9-15 33.2 2.4 57 13.9 60.2 35.7 9.9 72.4-7.9 92.1-37.3s17.3-67.6 8.2-85.1c-.1-.2-.2-.4-.4-.6 3.6-2.1 7.3-4.3 10.9-6.4 7.1-4.2 14.1-8.1 20.1-11.3-3.4 9.3-5.9 20.4-7.1 36.4-1.5 18.8 6.2 43.2 16.3 52.8 4.5 4.2 9.8 4.3 13.2 4.3 11.8 0 17.1-9.8 23-21.4 7.2-14.2 13.7-30.7 13.7-30.7s-8.1 44.6 13.9 44.6c8 0 16.1-10.4 19.7-15.7v.1s.2-.3.6-1c.8-1.3 1.3-2.1 1.3-2.1v-.2c3.2-5.6 10.4-18.3 21.1-39.4 13.8-27.2 27.1-61.2 27.1-61.2s1.2 8.3 5.3 22.1c2.4 8.1 7.4 17 11.4 25.6-3.2 4.5-5.2 7-5.2 7l.1.1c-2.6 3.4-5.4 7.1-8.5 10.7-10.9 13-23.9 27.9-25.7 32.2-2.1 5.1-1.6 8.8 2.4 11.8 2.9 2.2 8.1 2.5 13.4 2.2 9.8-.7 16.7-3.1 20.1-4.6 5.3-1.9 11.5-4.8 17.3-9.1 10.7-7.9 17.2-19.2 16.6-34.1-.3-8.2-3-16.4-6.3-24.1 1-1.4 1.9-2.8 2.9-4.2 16.9-24.7 30-51.8 30-51.8s1.2 8.3 5.3 22.1c2 7 6.1 14.6 9.7 22-15.9 12.9-25.7 27.9-29.2 37.7-6.3 18.2-1.4 26.4 7.9 28.3 4.2.9 10.2-1.1 14.6-3 5.6-1.8 12.2-4.9 18.5-9.5 10.7-7.9 21-18.9 20.4-33.8-.3-6.8-2.1-13.5-4.6-20 13.5-5.6 30.9-8.7 53.1-6.1 47.6 5.6 57 35.3 55.2 47.8s-11.8 19.3-15.1 21.4-4.4 2.8-4.1 4.3c.4 2.2 2 2.1 4.8 1.7 3.9-.7 25-10.1 25.9-33.1 1.5-29.4-26.5-61.5-76-61.2M104.2 359.8C88.4 377 66.4 383.5 56.9 378c-10.2-5.9-6.2-31.3 13.2-49.5 11.8-11.1 27-21.4 37.1-27.7 2.3-1.4 5.7-3.4 9.8-5.9.7-.4 1.1-.6 1.1-.6l2.4-1.5c7.1 26 .3 48.9-16.3 67m115-78.2c-5.5 13.4-17 47.7-24 45.8-6-1.6-9.7-27.6-1.2-53.3 4.3-12.9 13.4-28.3 18.7-34.3 8.6-9.6 18.1-12.8 20.4-8.9 2.9 5.1-10.5 42.3-13.9 50.7m94.9 45.4c-2.3 1.2-4.5 2-5.5 1.4-.7-.4 1-2 1-2s11.9-12.8 16.6-18.6c2.7-3.4 5.9-7.4 9.3-11.9v1.3c0 15.3-14.8 25.6-21.4 29.8m73.2-16.7c-1.7-1.2-1.4-5.2 4.3-17.7 2.2-4.9 7.4-13.1 16.3-21 1 3.2 1.7 6.3 1.6 9.2-.1 19.3-13.9 26.5-22.2 29.5"
										/>
									</svg>
									<span class="c-accordion__label">Sass / SCSS</span>
								</li>
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 408">
										<defs>
											<linearGradient
												id="bootstrap-a"
												x1="76.079"
												x2="523.48"
												y1="10.798"
												y2="365.945"
												gradientUnits="userSpaceOnUse"
											>
												<stop stop-color="#9013fe" />
												<stop offset="1" stop-color="#6610f2" />
											</linearGradient>
											<linearGradient
												id="bootstrap-b"
												x1="193.508"
												x2="293.514"
												y1="109.74"
												y2="278.872"
												gradientUnits="userSpaceOnUse"
											>
												<stop stop-color="#fff" />
												<stop offset="1" stop-color="#f1e5fc" />
											</linearGradient>
											<filter
												xmlns="http://www.w3.org/2000/svg"
												id="bootstrap-c"
												width="197"
												height="249"
												x="161.901"
												y="83.457"
												color-interpolation-filters="sRGB"
												filterUnits="userSpaceOnUse"
											>
												<feFlood
													flood-opacity="0"
													result="BackgroundImageFix"
												/>
												<feColorMatrix
													in="SourceAlpha"
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
												/>
												<feOffset dy="4" />
												<feGaussianBlur stdDeviation="8" />
												<feColorMatrix
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
												/>
												<feBlend
													in2="BackgroundImageFix"
													result="effect1_dropShadow"
												/>
												<feBlend
													in="SourceGraphic"
													in2="effect1_dropShadow"
													result="shape"
												/>
											</filter>
										</defs>
										<path
											fill="url(#bootstrap-a)"
											d="M56.481 53.32C55.515 25.58 77.128 0 106.342 0h299.353c29.214 0 50.827 25.58 49.861 53.32-.928 26.647.277 61.165 8.964 89.31 8.715 28.232 23.411 46.077 47.48 48.37v26c-24.069 2.293-38.765 20.138-47.48 48.37-8.687 28.145-9.892 62.663-8.964 89.311.966 27.739-20.647 53.319-49.861 53.319H106.342c-29.214 0-50.827-25.58-49.86-53.319.927-26.648-.278-61.166-8.966-89.311C38.802 237.138 24.07 219.293 0 217v-26c24.069-2.293 38.802-20.138 47.516-48.37 8.688-28.145 9.893-62.663 8.965-89.31"
										/>
										<path
											fill="url(#bootstrap-b)"
											stroke="#fff"
											d="M267.103 312.457c47.297 0 75.798-23.158 75.798-61.355 0-28.873-20.336-49.776-50.532-53.085v-1.203c22.185-3.609 39.594-24.211 39.594-47.219 0-32.783-25.882-54.138-65.322-54.138h-88.74v217zm-54.692-189.48h45.911c24.958 0 39.131 11.128 39.131 31.279 0 21.505-16.484 33.535-46.372 33.535h-38.67zm0 161.961v-71.431h45.602c32.661 0 49.608 12.03 49.608 35.49 0 23.459-16.484 35.941-47.605 35.941z"
											filter="url(#bootstrap-c)"
										/>
									</svg>
									<span class="c-accordion__label">Bootstrap</span>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isDevTools }"
								@click="toggleDevTools"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Dev tools</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isDevTools">
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 256 256"
									>
										<mask
											id="vscode-a"
											width="256"
											height="256"
											x="0"
											y="0"
											mask-type="alpha"
											maskUnits="userSpaceOnUse"
										>
											<path
												fill="#fff"
												d="M176.049 250.669a15.94 15.94 0 0 0 18.185 3.095l52.706-25.345a15.99 15.99 0 0 0 9.06-14.411V42.148a15.99 15.99 0 0 0-9.06-14.41L194.234 2.39a15.945 15.945 0 0 0-18.185 3.095c5.901-5.901 15.99-1.722 15.99 6.623v231.937c0 8.345-10.089 12.524-15.99 6.623"
											/>
											<path
												fill="#fff"
												d="m181.379 180.646-67.049-52.013 67.049-53.122V17.794c0-6.946-8.251-10.587-13.383-5.908L74.651 97.852 31.2 64.144a10.66 10.66 0 0 0-13.614.604L3.49 77.563c-4.648 4.226-4.654 11.532-.013 15.766L167.98 244.185c5.127 4.702 13.399 1.064 13.399-5.893zM36.694 134.195 3.477 162.828c-4.64 4.234-4.635 11.542.013 15.766l14.095 12.815a10.66 10.66 0 0 0 13.614.604l38.248-27.956z"
											/>
										</mask>
										<g mask="url(#vscode-a)">
											<path
												fill="#009a7c"
												d="M167.996 11.886c5.132-4.68 13.383-1.039 13.383 5.908V75.51l-76.441 60.562-39.364-29.862zM36.694 134.194 3.477 162.827c-4.64 4.235-4.635 11.543.013 15.767l14.095 12.815a10.66 10.66 0 0 0 13.614.604l38.248-27.957z"
											/>
											<g filter="url(#vscode-b)">
												<path
													fill="#00b294"
													d="M181.379 180.645 31.199 64.143a10.66 10.66 0 0 0-13.614.603L3.49 77.563c-4.648 4.226-4.654 11.532-.013 15.766l164.495 150.848c5.13 4.705 13.407 1.065 13.407-5.896z"
												/>
											</g>
											<g filter="url(#vscode-c)">
												<path
													fill="#24bfa5"
													d="M194.233 253.766a15.95 15.95 0 0 1-18.185-3.095c5.901 5.9 15.991 1.721 15.991-6.624V12.11c0-8.345-10.09-12.524-15.991-6.623a15.945 15.945 0 0 1 18.185-3.095l52.706 25.347A15.99 15.99 0 0 1 256 42.149v171.86a15.99 15.99 0 0 1-9.061 14.411z"
												/>
											</g>
										</g>
										<defs>
											<filter
												id="vscode-b"
												width="224.045"
												height="226.988"
												x="-21.333"
												y="40.641"
												color-interpolation-filters="sRGB"
												filterUnits="userSpaceOnUse"
											>
												<feFlood
													flood-opacity="0"
													result="BackgroundImageFix"
												/>
												<feColorMatrix
													in="SourceAlpha"
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
												/>
												<feOffset />
												<feGaussianBlur stdDeviation="10.667" />
												<feColorMatrix
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
												/>
												<feBlend
													in2="BackgroundImageFix"
													result="effect1_dropShadow"
												/>
												<feBlend
													in="SourceGraphic"
													in2="effect1_dropShadow"
													result="shape"
												/>
											</filter>
											<filter
												id="vscode-c"
												width="122.618"
												height="297.191"
												x="154.715"
												y="-20.517"
												color-interpolation-filters="sRGB"
												filterUnits="userSpaceOnUse"
											>
												<feFlood
													flood-opacity="0"
													result="BackgroundImageFix"
												/>
												<feColorMatrix
													in="SourceAlpha"
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
												/>
												<feOffset />
												<feGaussianBlur stdDeviation="10.667" />
												<feColorMatrix
													values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
												/>
												<feBlend
													in2="BackgroundImageFix"
													mode="overlay"
													result="effect1_dropShadow"
												/>
												<feBlend
													in="SourceGraphic"
													in2="effect1_dropShadow"
													result="shape"
												/>
											</filter>
										</defs>
									</svg>
									<span class="c-accordion__label">VS Code</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										xml:space="preserve"
										viewBox="0 0 97 97"
									>
										<path
											fill="#f05133"
											d="M92.71 44.408 52.591 4.291a5.92 5.92 0 0 0-8.369 0l-8.33 8.332L46.459 23.19a7.02 7.02 0 0 1 7.229 1.685 7.03 7.03 0 0 1 1.67 7.275l10.186 10.185a7.03 7.03 0 0 1 7.275 1.671 7.043 7.043 0 0 1-9.961 9.958 7.04 7.04 0 0 1-1.531-7.658l-9.5-9.499v24.997a7.042 7.042 0 1 1-8.096 11.291 7.042 7.042 0 0 1 2.307-11.496v-25.23a7.041 7.041 0 0 1-3.823-9.235L31.798 16.715 4.288 44.222a5.92 5.92 0 0 0 0 8.371l40.121 40.118a5.92 5.92 0 0 0 8.369 0L92.71 52.779a5.92 5.92 0 0 0 0-8.371"
										/>
									</svg>
									<span class="c-accordion__label">Git</span>
								</li>
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 7">
										<path
											fill="#cb3837"
											d="M0 0h18v6H9v1H5V6H0zm1 5h2V2h1v3h1V1H1zm5-4v5h2V5h2V1zm2 1h1v2H8zm3-1v4h2V2h1v3h1V2h1v3h1V1z"
										/>
										<path
											fill="#fff"
											d="M1 5h2V2h1v3h1V1H1zM6 1v5h2V5h2V1zm3 3H8V2h1zM11 1v4h2V2h1v3h1V2h1v3h1V1z"
										/>
									</svg>
									<span class="c-accordion__label">npm</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										xml:space="preserve"
										viewBox="0 25.8 511.9 460.3"
									>
										<path
											d="M202.5 330.9h106.9l25.8-150.6H174.1z"
											style="fill: none"
										/>
										<path
											d="M16.6 25.8C7.6 25.7.1 32.9 0 42c0 1 .1 1.9.2 2.8l69.6 422.7c1.8 10.7 11 18.5 21.8 18.6h334.1c8.1.1 15.1-5.8 16.4-13.8l69.6-427.5c1.4-8.9-4.6-17.4-13.6-18.8-.9-.2-1.9-.2-2.8-.2zm293.2 305.5H203.2l-28.9-150.8h161.3z"
											style="fill: #2684ff"
										/>
										<linearGradient
											id="bitbucket-a"
											x1="-703.576"
											x2="-703.703"
											y1="796.173"
											y2="796.039"
											gradientTransform="matrix(1996.6343 0 0 -1480.3047 1405309.125 1178801.625)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset=".18" style="stop-color: #0052cc" />
											<stop offset="1" style="stop-color: #2684ff" />
										</linearGradient>
										<path
											d="M489.2 180.3H335.4L309.6 331H203L77.2 480.3c4 3.4 9.1 5.4 14.3 5.4h333.9c8.1.1 15.1-5.8 16.4-13.8z"
											style="fill: url(#bitbucket-a)"
										/>
									</svg>
									<span class="c-accordion__label">Bitbucket</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 1024 1024"
									>
										<path
											fill="#1b1f23"
											fill-rule="evenodd"
											d="M512 0C229.12 0 0 229.12 0 512c0 226.56 146.56 417.92 350.08 485.76 25.6 4.48 35.2-10.88 35.2-24.32 0-12.16-.64-52.48-.64-95.36-128.64 23.68-161.92-31.36-172.16-60.16-5.76-14.72-30.72-60.16-52.48-72.32-17.92-9.6-43.52-33.28-.64-33.92 40.32-.64 69.12 37.12 78.72 52.48 46.08 77.44 119.68 55.68 149.12 42.24 4.48-33.28 17.92-55.68 32.64-68.48-113.92-12.8-232.96-56.96-232.96-252.8 0-55.68 19.84-101.76 52.48-137.6-5.12-12.8-23.04-65.28 5.12-135.68 0 0 42.88-13.44 140.8 52.48 40.96-11.52 84.48-17.28 128-17.28s87.04 5.76 128 17.28c97.92-66.56 140.8-52.48 140.8-52.48 28.16 70.4 10.24 122.88 5.12 135.68 32.64 35.84 52.48 81.28 52.48 137.6 0 196.48-119.68 240-233.6 252.8 18.56 16 34.56 46.72 34.56 94.72 0 68.48-.64 123.52-.64 140.8 0 13.44 9.6 29.44 35.2 24.32C877.44 929.92 1024 737.92 1024 512 1024 229.12 794.88 0 512 0"
											clip-rule="evenodd"
										/>
									</svg>
									<span class="c-accordion__label">GitHub</span>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isDesign }"
								@click="toggleDesign"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Design</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isDesign">
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300">
										<path
											d="M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50"
											style="fill: #0acf83"
										/>
										<path
											d="M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50"
											style="fill: #a259ff"
										/>
										<path
											d="M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50"
											style="fill: #f24e1e"
										/>
										<path
											d="M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50z"
											style="fill: #ff7262"
										/>
										<path
											d="M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50"
											style="fill: #1abcfe"
										/>
									</svg>
									<span class="c-accordion__label">Figma</span>
								</li>
								<li class="c-accordion__item">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										xml:space="preserve"
										viewBox="0 0 1024 1024"
									>
										<path
											d="M764.4 964.5H259.6c-110.5 0-200.1-89.6-200.1-200.1V259.6c0-110.5 89.6-200.1 200.1-200.1h504.7c110.5 0 200.1 89.6 200.1 200.1v504.7c.1 110.6-89.5 200.2-200 200.2"
											style="fill: #242424"
										/>
										<linearGradient
											id="procreate-a"
											x1="507.103"
											x2="490.078"
											y1="398.624"
											y2="145.684"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset="0" style="stop-color: #fd5200" />
											<stop offset=".272" style="stop-color: #ffdc38" />
											<stop offset=".963" style="stop-color: #f3feab" />
										</linearGradient>
										<path
											d="M478.9 446.3c-114.3 34-316.2 111.9-325.9 428 36.5-170.2 126.5-194.6 291.9-233.5C610.3 602 700.2 558.2 800 439c99.7-119.2 65.7-289.4 65.7-289.4 0 92.4-65.7 153.2-128.9 197s-143.6 65.7-257.9 99.7"
											style="fill: url(#procreate-a)"
										/>
										<linearGradient
											id="procreate-b"
											x1="348.998"
											x2="178.654"
											y1="915.587"
											y2="258.237"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset=".407" style="stop-color: #9e010a" />
											<stop offset=".624" style="stop-color: #fc56a4" />
											<stop offset=".689" style="stop-color: #f2a780" />
											<stop offset=".743" style="stop-color: #ffc78a" />
										</linearGradient>
										<path
											d="M153 874.4s0-.1 0 0c.3-8.2.7-16.1 1.2-23.9-.9 8.4-1.4 16.4-1.2 23.9"
											style="fill: url(#procreate-b)"
										/>
										<linearGradient
											id="procreate-c"
											x1="541.526"
											x2="478.485"
											y1="308.186"
											y2="761.344"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset=".407" style="stop-color: #9e010a" />
											<stop offset=".624" style="stop-color: #fc56a4" />
											<stop offset=".689" style="stop-color: #f2a780" />
											<stop offset=".743" style="stop-color: #ffc78a" />
										</linearGradient>
										<path
											d="M578.4 601.8C492.5 618 405 616.1 347.6 631.2 245.5 657.9 160.4 779.5 153 874.3c.3-8.1.7-16 1.2-23.9 11.3-103.2 106.4-272.5 315-365.2 66.4-29.5 126.2-60.8 178.2-92.8 33.6-13.1 63-27.6 89.3-45.8 63.2-43.8 128.9-104.6 128.9-197 0 0 5.4 138.8-39.6 257.6-6.2 11.3-13.2 22.2-21.2 32.5-60.6 78.7-132.1 126.9-226.4 162.1"
											style="fill: url(#procreate-c)"
										/>
										<linearGradient
											id="procreate-d"
											x1="670.514"
											x2="191.386"
											y1="618.906"
											y2="273.548"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset=".075" style="stop-color: #0c64cc" />
											<stop offset=".335" style="stop-color: #1f9fe3" />
											<stop offset=".485" style="stop-color: #1b9deb" />
											<stop offset=".757" style="stop-color: #72f07f" />
											<stop offset=".858" style="stop-color: #dbfec8" />
											<stop offset=".991" style="stop-color: #f6f9b1" />
										</linearGradient>
										<path
											d="M154.4 846.4c-.6 9.1-1.1 18.4-1.4 27.9-.6-8.6-.1-18 1.4-27.9C174.8 553.5 368 479.3 478.9 446.3c114.3-34 194.6-55.9 257.8-99.7s128.9-104.6 128.9-197c0 0 34.1 170.2-65.7 289.4-99.7 119.2-182.4 70.5-347.8 109.4-150.9 35.6-281.6 194.7-297.7 298"
											style="fill: url(#procreate-d)"
										/>
										<linearGradient
											id="procreate-e"
											x1="656.433"
											x2="450.178"
											y1="424.477"
											y2="547.248"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset=".025" style="stop-color: #4226a2" />
											<stop offset=".277" style="stop-color: #7357cb" />
											<stop offset=".472" style="stop-color: #4783df" />
											<stop offset=".523" style="stop-color: #3b8fe4" />
											<stop offset=".58" style="stop-color: #3b9de4" />
											<stop offset=".656" style="stop-color: #3ba7e4" />
											<stop offset=".741" style="stop-color: #3babe4" />
										</linearGradient>
										<path
											d="M410.8 565.5c155.7-29.2 252.9-26.8 360-141.1 107-114.3 94.8-274.8 94.8-274.8 0 92.4-65.7 153.2-128.9 197-26.4 18.3-55.8 32.7-89.3 45.8-52 32-123.9 64.7-190.3 94.2-208.6 92.7-291.6 260.6-302.9 363.8-.5 7.8-.9 15.7-1.2 23.9 7.4-94.9 102.2-279.6 257.8-308.8"
											style="fill: url(#procreate-e)"
										/>
										<linearGradient
											id="procreate-f"
											x1="409.471"
											x2="205.174"
											y1="9.281"
											y2="130.886"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset="0" style="stop-color: #4226a2" />
											<stop offset=".322" style="stop-color: #7357cb" />
											<stop offset=".628" style="stop-color: #3b8fe4" />
										</linearGradient>
										<path
											d="M153 874.4s0-.1 0 0c.3-8.2.7-16.1 1.2-23.9-.9 8.4-1.4 16.4-1.2 23.9"
											style="fill: url(#procreate-f)"
										/>
										<linearGradient
											id="procreate-g"
											x1="882.349"
											x2="169.742"
											y1="770.591"
											y2="213.64"
											gradientTransform="matrix(1 0 0 -1 0 1024)"
											gradientUnits="userSpaceOnUse"
										>
											<stop offset="0" style="stop-color: #7c4adf" />
											<stop offset=".346" style="stop-color: #e251d8" />
											<stop offset=".73" style="stop-color: #fcdfbc" />
											<stop offset=".831" style="stop-color: #f6f8b0" />
											<stop offset=".919" style="stop-color: #fffff2" />
											<stop offset=".989" style="stop-color: #f6f8b0" />
										</linearGradient>
										<path
											d="M520.3 470.7C235.7 524.2 150.6 775.5 153 874.4c7.3-94.8 90-204.3 197-262.7 158.1-80.3 323.5-36.5 437.8-153.2s77.8-308.9 77.8-308.9c0 92.4-34.1 180-94.9 231.1-60.7 51-182.3 77-250.4 90"
											style="fill: url(#procreate-g)"
										/>
									</svg>
									<span class="c-accordion__label">Proreate</span>
								</li>
							</ul>
						</ul>
					</nav>
				</template>

				<template v-if="navigation === 'work'">
					<div class="c-header__top">
						<span class="c-header__logo">lela.codes</span>
						<span class="c-header__category">work experience</span>
					</div>
					<nav class="c-header__nav c-header__nav--content">
						<ul class="c-accordion">
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isLiveStory }"
								@click="toggleLiveStory"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Live Story</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isLiveStory">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive('/work#ls-tech-lead'),
									}"
								>
									<a href="/work#ls-tech-lead">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">FE Tech Lead</span>
									</a>
								</li>
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive(
											'/work#ls-frontend-dev',
										),
									}"
								>
									<a href="/work#ls-frontend-dev">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">FE Dev</span>
									</a>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isPazienti }"
								@click="togglePazienti"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Pazienti.it</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isPazienti">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive(
											'/work#pazienti-frontend-dev',
										),
									}"
								>
									<a href="/work#pazienti-frontend-dev">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">FE Dev</span>
									</a>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isModo }"
								@click="toggleModo"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">Modo</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isModo">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive(
											'/work#modo-frontend-dev',
										),
									}"
								>
									<a href="/work#modo-frontend-dev">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">FE Dev</span>
									</a>
								</li>
							</ul>
							<li
								class="c-accordion__item c-accordion__item--group"
								:class="{ 'c-accordion__item--open': isF1Consulting }"
								@click="toggleF1Consulting"
							>
								<svg
									class="c-accordion__chevron"
									xmlns="http://www.w3.org/2000/svg"
									fill="none"
									viewBox="0 0 25 24"
								>
									<path
										fill="currentColor"
										d="M5.548 9.095a.75.75 0 0 1 1.06 0l5.72 5.72 5.72-5.72a.75.75 0 0 1 1.06 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0l-6.25-6.25a.75.75 0 0 1 0-1.06"
									/>
								</svg>
								<span class="c-accordion__label">F1 Consulting</span>
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isF1Consulting">
								<li
									class="c-accordion__item"
									:class="{
										'c-accordion__item--active': isActive(
											'/work#f1-frontend-dev',
										),
									}"
								>
									<a href="/work#f1-frontend-dev">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 25 24"
										>
											<path
												fill="currentColor"
												d="M10.079 7.53a.75.75 0 0 0-1.06-1.06l-5 5a.75.75 0 0 0 0 1.06l5 5a.75.75 0 1 0 1.06-1.06L5.609 12zM15.019 7.53a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l4.47-4.47z"
											/>
										</svg>
										<span class="c-accordion__label">FE Dev</span>
									</a>
								</li>
							</ul>
						</ul>
					</nav>
				</template>

				<template v-if="navigation === 'social'">
					<div class="c-header__top">
						<span class="c-header__logo">lela.codes</span>
						<span class="c-header__category">socials</span>
					</div>
					<nav class="c-header__nav c-header__nav--content">
						<ul class="c-accordion">
							<li class="c-accordion__item">
								<a target="_blank" href="https://github.com/lelamanolio">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="M12 2.249c-5.484 0-10 4.452-10 10 0 4.387 2.871 8.13 6.871 9.484.516.097.677-.226.677-.452s0-.87-.032-1.742c-2.774.645-3.355-1.355-3.355-1.355-.451-1.129-1.129-1.451-1.129-1.451-.903-.645.033-.645.033-.645 1 .032 1.548 1.032 1.548 1.032.87 1.548 2.355 1.097 2.903.806.097-.645.355-1.096.645-1.354-2.193-.226-4.548-1.097-4.548-4.904 0-1.096.42-1.967 1.032-2.645-.097-.226-.451-1.258.097-2.645 0 0 .87-.258 2.774 1.032a9.3 9.3 0 0 1 2.516-.355c.871 0 1.742.097 2.516.355 1.904-1.258 2.742-1.032 2.742-1.032.549 1.355.226 2.42.097 2.645.645.678 1.032 1.58 1.032 2.645 0 3.807-2.355 4.678-4.548 4.904.355.322.677.967.677 1.87 0 1.355-.032 2.42-.032 2.742 0 .259.194.549.678.452C19.129 20.314 22 16.604 22 12.185c-.032-5.484-4.516-9.936-10-9.936"
										/>
									</svg>
									<span class="c-accordion__label">GitHub</span>
								</a>
							</li>
							<li class="c-accordion__item">
								<a target="_blank" href="https://codepen.io/lelamanolio">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="m21.66 8.264-9.18-6.12a.88.88 0 0 0-.966 0l-9.146 6.12c-.225.129-.354.451-.354.676v6.087c0 .258.129.548.354.741l9.147 6.087a.88.88 0 0 0 .966 0l9.146-6.087c.226-.129.355-.45.355-.74V8.94c.032-.257-.097-.547-.323-.676m-8.793-3.8 6.731 4.509-3.06 1.996-3.703-2.512c.032 0 .032-3.993.032-3.993m-1.707 0v3.993L7.424 10.97 4.43 8.973zM3.753 10.55 5.878 12l-2.125 1.45zm7.407 8.985-6.73-4.509 2.994-1.996 3.736 2.512zm.87-5.475L8.97 12l3.06-2.061L15.09 12zm.837 5.475v-3.993l3.736-2.512 2.995 1.996zm7.407-6.087L18.15 12l2.125-1.45z"
										/>
									</svg>
									<span class="c-accordion__label">Codepen</span>
								</a>
							</li>
							<li class="c-accordion__item">
								<a
									target="_blank"
									href="https://www.linkedin.com/in/micaela-manolio-b89881172"
									rel="noopener noreferrer"
								>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<path
											fill="currentColor"
											d="M19.707 3H4.347c-.725 0-1.306.58-1.306 1.306v15.388c0 .696.58 1.306 1.306 1.306h15.3c.726 0 1.307-.58 1.307-1.306V4.277C21.013 3.581 20.432 3 19.707 3M8.354 18.3H5.713V9.735h2.642zM7.019 8.545a1.53 1.53 0 0 1-1.538-1.539c0-.841.696-1.538 1.538-1.538s1.54.697 1.54 1.538-.64 1.54-1.54 1.54M18.371 18.3h-2.642v-4.152c0-.987-.029-2.293-1.393-2.293-1.394 0-1.597 1.103-1.597 2.206V18.3h-2.642V9.735h2.584v1.19h.029c.377-.696 1.22-1.393 2.526-1.393 2.7 0 3.193 1.742 3.193 4.123V18.3z"
										/>
									</svg>
									<span class="c-accordion__label">LinkedIn</span>
								</a>
							</li>
						</ul>
					</nav>
				</template>
			</div>
		</div>
	</header>
</template>
