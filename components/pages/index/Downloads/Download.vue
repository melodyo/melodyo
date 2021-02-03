<template>
	<section id="download-section" class="cta-three">
		<download-background />
		<div class="container text-center">
			<h3 v-html="$t('pages.index.download.title')" />
			<p v-text="$t('pages.index.download.subtitle')" />
			<div class="cta-three__btn-wrap">
				<a href="https://cafebazaar.ir/app/com.melodyo" target="_blank" class="cta-three__btn">
					<img src="~/assets/images/stores/cafebazar.png" alt="" />
					<span>Get in</span>
					<b>Cafebazar</b>
				</a>
				<a href="https://myket.ir/app/com.melodyo" target="_blank" class="cta-three__btn">
					<img src="~/assets/images/stores/myket.png" alt="" />
					<span>Get in</span>
					<b>Myket Store</b>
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
