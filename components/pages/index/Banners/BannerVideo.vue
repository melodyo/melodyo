<template>
	<a
		v-scroll-to="{
			el: '#download-section',
			duration: 1000,
			offset: -50
		}"
		class="banner-one__video video-popup"
	>
		<i class="fa fa-arrow-down" />
	</a>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.banner-one__video {
	cursor: pointer;
}
</style>
