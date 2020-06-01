<template>
	<section class="banner-one">
		<img
			src="~assets/images/shapes/banner-shape-1-1.png"
			class="banner-one__bg-shape-1"
			alt=""
		/>
		<div class="banner-one__bg" />
		<div class="container">
			<banner-video />
			<banner-mockup />
			<banner-content />
		</div>
	</section>
</template>

<script>
import BannerVideo from '~/components/pages/index/Banners/BannerVideo.vue'
import BannerMockup from '~/components/pages/index/Banners/BannerMockup.vue'
import BannerContent from '~/components/pages/index/Banners/BannerContent.vue'

export default {
	components: { BannerVideo, BannerMockup, BannerContent }
}
</script>

<style lang="scss" scoped>
.banner-one__bg {
	background-image: url(~assets/images/resources/banner-image-1-1.jpg);
}
</style>
