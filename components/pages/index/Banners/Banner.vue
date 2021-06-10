<template>
	<section class="banner-one">
		<banner-background />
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
import BannerBackground from '~/components/pages/index/Banners/BannerBackground.vue'

export default {
	components: { BannerVideo, BannerMockup, BannerContent, BannerBackground }
}
</script>
