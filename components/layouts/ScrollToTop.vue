<template>
	<a
		v-scroll-to="{
			el: 'body',
			duration: 1000,
			offset: -50
		}"
		class="scroll-to-target scroll-to-top"
		:class="{ active: scrolled }"
	>
		<i class="fa fa-angle-up" />
	</a>
</template>

<script>
export default {
	data: () => ({ scrolled: false }),
	mounted() {
		document.addEventListener('scroll', this.handleScroll)
	},
	destroyed() {
		document.removeEventListener('scroll', this.handleScroll)
	},
	methods: {
		handleScroll() {
			this.scrolled = window.scrollY > screen.height / 8
		}
	}
}
</script>

<style lang="scss" scoped>
.scroll-to-top {
	cursor: pointer;
	display: inline-block;
	transition: all 0.5s ease;
	transform: translateY(7rem);
	&.active {
		transform: translateY(0);
	}
}
</style>
