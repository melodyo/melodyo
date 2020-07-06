<template>
	<section id="download-section" class="cta-three">
		<download-background />
		<div class="container text-center">
			<h3 v-html="$t('pages.index.download.title')" />
			<p v-text="$t('pages.index.download.subtitle')" />
			<div class="cta-three__btn-wrap">
				<a href="#" class="cta-three__btn">
					<i class="fa fa-play" />
					<span>Get in</span>
					<b>Google Play</b>
				</a>
				<a href="#" class="cta-three__btn">
					<i class="fab fa-apple" />
					<span>Get in</span>
					<b>Apple Store</b>
				</a>
			</div>
		</div>
	</section>
</template>

<script>
import DownloadBackground from '~/components/pages/index/Downloads/DownloadBackground.vue'
export default {
	components: { DownloadBackground }
}
</script>

<style></style>
