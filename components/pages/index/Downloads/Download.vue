<template>
	<section id="download" class="cta-three">
		<download-background />
		<div class="container text-center">
			<h3 v-html="$t('pages.index.download.title')" />
			<div class="cta-three__btn-wrap">
				<download-item href="https://play.google.com/store/apps/details?id=com.melodyo" title="Google Play" image="play" />
				<download-item href="https://myket.ir/app/com.melodyo" title="Myket Store" image="myket" />
				<download-item href="https://cafebazaar.ir/app/com.melodyo" title="Cafebazar" image="cafebazar" />
				<download-item :href="downloadUrl" title="Direct Download" image="download" />
			</div>
		</div>
	</section>
</template>

<script>
import DownloadBackground from '~/components/pages/index/Downloads/DownloadBackground.vue'
import DownloadItem from '~/components/pages/index/Downloads/DownloadItem'

export default {
	components: { DownloadItem, DownloadBackground },
	data: () => ({ version: null }),
	computed: {
		downloadUrl() {
			return this.version?.urls?.apk || ''
		}
	},
	created() {
		this.$axios.$get('v1/version/last')
			.then(({ data }) => (this.version = data))
	}
}
</script>
