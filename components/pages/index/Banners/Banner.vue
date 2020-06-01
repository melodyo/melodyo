/* eslint-disable vue/no-v-html */
<template>
	<section class="banner-one">
		<img
			src="~assets/images/shapes/banner-shape-1-1.png"
			class="banner-one__bg-shape-1"
			alt=""
		/>
		<div class="banner-one__bg" />
		<div class="container">
			<a
				href="https://www.youtube.com/watch?v=Kl5B6MBAntI"
				class="banner-one__video video-popup"
			>
				<i class="fa fa-play" />
			</a>
			<div class="banner-one__moc">
				<img
					src="~assets/images/resources/banner-moc-1-1.png"
					class="wow fadeInUp"
					data-wow-duration="1500ms"
					alt=""
				/>
			</div>
			<div class="row">
				<div class="col-lg-7">
					<div class="banner-one__content">
						<h3 v-html="$t('pages.index.banner.title')" />
						<p v-html="$t('pages.index.banner.subtitle')" />
						<a href="#" class="thm-btn banner-one__btn">
							<span v-text="$t('pages.index.banner.discover')" />
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.banner-one__bg {
	background-image: url(~assets/images/resources/banner-image-1-1.jpg);
}
</style>
