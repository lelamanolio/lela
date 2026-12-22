<script setup>
import { ref } from "vue";

const hearts = ref([]);
let heartId = 0;

function onPat() {
	const id = ++heartId;
	hearts.value.push({ id, x: Math.random() * 40 - 20 });
	setTimeout(() => {
		hearts.value = hearts.value.filter((heart) => heart.id !== id);
	}, 1000);
}
</script>

<template>
	<div class="c-mascotte" @click="onPat">
		<div class="c-mascotte__hearts">
			<span
				v-for="heart in hearts"
				:key="heart.id"
				class="c-mascotte__heart"
				:style="{ '--heart-x': `${heart.x}px` }"
			>
				💚
			</span>
		</div>
		<div class="c-frog">
			<div class="c-frog__head"></div>
			<div class="c-frog__eye c-frog__eye--left"></div>
			<div class="c-frog__eye c-frog__eye--right"></div>
			<div class="c-frog__mouth"></div>
			<div class="c-frog__blush c-frog__blush--left"></div>
			<div class="c-frog__blush c-frog__blush--right"></div>
		</div>
		<small class="c-mascotte__warning">pet at your own risk</small>
	</div>
</template>

<style lang="scss">
.c-mascotte {
	position: relative;
	width: 165px;
}

.c-mascotte__hearts {
	position: absolute;
	top: -24px;
	left: 50%;
	pointer-events: none;
}

.c-mascotte__heart {
	position: absolute;
	font-size: 24px;
	z-index: 1;
	animation: c-mascotte-heart-pop 1s ease-out forwards;
}

.c-mascotte__warning {
	font-size: 14px;
	text-align: center;
	display: block;
}

@keyframes c-mascotte-heart-pop {
	0% {
		opacity: 1;
		transform: translate(calc(-50% + var(--heart-x, 0px)), 0) scale(0.6);
	}

	100% {
		opacity: 0;
		transform: translate(calc(-50% + var(--heart-x, 0px)), -60px) scale(1.2);
	}
}
</style>
