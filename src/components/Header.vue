<script setup>
import { ref, onMounted, watch } from "vue";

defineProps({
	projects: {
		type: Array,
		default: () => [],
	},
});

const navigation = ref("home");
const isCollapsed = ref(false);
const isProjectsOpen = ref(false);
const isLanguages = ref(true);
const isFrameworks = ref(false);
const isLibraries = ref(false);
const isStyling = ref(false);
const isDevTools = ref(false);
const isDesign = ref(false);
const currentPath = ref("");

onMounted(() => {
	currentPath.value = window.location.pathname.replace(/\/+$/, "") || "/";
	isProjectsOpen.value = currentPath.value.startsWith("/projects");
});

const isActive = (url) =>
	currentPath.value !== "" &&
	currentPath.value === (url.replace(/\/+$/, "") || "/");

const toggleProjects = () => {
	isProjectsOpen.value = !isProjectsOpen.value;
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
	<header class="c-header" :class="{ 'c-header--collapsed': isCollapsed }">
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
									README.md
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
									USES.md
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
								Projects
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
										{{ project.title }}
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
						<ul class="c-accordion">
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
								Languages
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isLanguages">
								<li class="c-accordion__item">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 630">
										<path fill="#f7df1e" d="M0 0h630v630H0z" />
										<path
											d="M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 11-28.33 25.37 0 17.76 11 24.95 36.4 35.95l14.8 6.34c50.3 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-98.1 82.5-54.98 0-90.5-26.2-107.88-60.54zm-209.13 5.13c9.3 16.5 17.76 30.45 38.1 30.45 19.45 0 31.72-7.61 31.72-37.2v-201.3h59.2v202.1c0 61.3-35.94 89.2-88.4 89.2-47.4 0-74.85-24.53-88.81-54.075z"
										/>
									</svg>
									JavaScript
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
									HTML5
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
									CSS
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
								Frameworks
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
									Vue.js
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
									Astro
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
								Libraries
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isLibraries">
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
									Pinia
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
									Vue Router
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
									VueUse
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
									Axios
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
								Styling
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isStyling">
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
									Sass / SCSS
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
									Bootstrap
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
								Dev tools
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isDevTools">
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
									VS Code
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
									Git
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
									npm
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
									Bitbucket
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
									GitHub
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
								Design
							</li>
							<ul class="c-accordion c-accordion--sub" v-show="isDesign">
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
									Figma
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
									Proreate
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
					<nav class="c-header__nav c-header__nav--content">ciao</nav>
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
									GitHub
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
									Codepen
								</a>
							</li>
							<li class="c-accordion__item">
								<a
									target="_blank"
									href="https://www.linkedin.com/in/micaela-manolio-b89881172"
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
									LinkedIn
								</a>
							</li>
						</ul>
					</nav>
				</template>
			</div>
		</div>
	</header>
</template>
