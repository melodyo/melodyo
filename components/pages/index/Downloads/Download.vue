<template>
	<section id="download" class="cta-three">
		<download-background />
		<div class="container text-center">
			<h3 v-html="$t('pages.index.download.title')" />
			<div class="cta-three__btn-wrap">
				<download-item
					v-for="(item, index) in markets"
					:key="index"
					:href="item.href"
					:title="item.title"
					:image="item.image"
				/>
			</div>
		</div>
	</section>
</template>

<script>
import DownloadBackground from '~/components/pages/index/Downloads/DownloadBackground.vue'
import DownloadItem from '~/components/pages/index/Downloads/DownloadItem'

export default {
	components: {
		DownloadItem,
		DownloadBackground
	},
	data: () => ({ version: null }),
	computed: {
		downloadUrl() {
			return this.version?.urls?.apk || ''
		},
		markets() {
			return [
				{
					href: 'https://play.google.com/store/apps/details?id=com.melodyo',
					title: this.$t('pages.index.download.markets.play'),
					image: 'play'
				},
				{
					href: 'https://myket.ir/app/com.melodyo',
					title: this.$t('pages.index.download.markets.myket'),
					image: 'myket'
				},
				{
					href: 'https://cafebazaar.ir/app/com.melodyo',
					title: this.$t('pages.index.download.markets.cafebazar'),
					image: 'cafebazar'
				},
				{
					href: this.downloadUrl,
					title: this.$t('pages.index.download.markets.direct'),
					image: 'download'
				}
			]
		}
	},
	created() {
		this.$axios.$get('v1/version/last')
			.then(({ data }) => (this.version = data))
	}
}
</script>
