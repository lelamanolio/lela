<script setup>
import { ref, onMounted } from "vue";

defineProps({
	projects: {
		type: Array,
		default: () => [],
	},
});

const navigation = ref("home");
const isCollapsed = ref(false);
const isProjectsOpen = ref(false);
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

const toggleNav = (view) => {
	if (view === navigation.value) {
		isCollapsed.value = !isCollapsed.value;
	} else {
		navigation.value = view;
		isCollapsed.value = false;
	}
};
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
					:class="{ 'c-header__item--active': navigation === 'search' }"
					@click="toggleNav('search')"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 25"
					>
						<path
							fill="currentColor"
							fill-rule="evenodd"
							d="M11.25 2.75C6.142 2.75 2 6.89 2 11.998s4.142 9.248 9.25 9.248a9.2 9.2 0 0 0 5.987-2.198l3.481 3.48a.75.75 0 1 0 1.06-1.06l-3.48-3.48a9.2 9.2 0 0 0 2.202-5.99c0-5.108-4.142-9.248-9.25-9.248M3.5 11.998a7.75 7.75 0 0 1 7.75-7.748 7.749 7.749 0 1 1 0 15.496 7.75 7.75 0 0 1-7.75-7.748"
							clip-rule="evenodd"
						/>
					</svg>
				</li>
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
					<span class="c-header__top">lela.codes: explorer</span>
					<nav class="c-header__nav">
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
									:class="{ 'c-accordion__item--active': isActive(project.url) }"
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
												d="M9.5 9.5a3 3 0 0 1 3-3 .75.75 0 0 0 0-1.5A4.5 4.5 0 0 0 8 9.5a.75.75 0 0 0 1.5 0"
											/>
											<path
												fill="currentColor"
												fill-rule="evenodd"
												d="M7.26 14.866c1.009.985 1.757 2.048 1.803 3.18v1.704a2.25 2.25 0 0 0 2.25 2.25h2.372a2.25 2.25 0 0 0 2.25-2.25v-1.596c0-1.172.764-2.272 1.805-3.288a7.5 7.5 0 1 0-10.48 0M12.5 3.5a6 6 0 0 0-4.192 10.293c.741.724 1.512 1.633 1.933 2.707h4.518c.421-1.074 1.192-1.984 1.933-2.707A6 6 0 0 0 12.5 3.5m-1.935 14.655-.002.058v1.537c0 .414.335.75.75.75h2.372a.75.75 0 0 0 .75-.75V18h-3.873v.017z"
												clip-rule="evenodd"
											/>
										</svg>
										{{ project.title }}
									</a>
								</li>
							</ul>
						</ul>
					</nav>
				</template>
				<template v-if="navigation === 'search'">
					<span class="c-header__top">lela.codes: search</span>
				</template>
				<template v-if="navigation === 'social'">
					<span class="c-header__top">lela.codes: socials</span>
					<nav class="c-header__nav">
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
