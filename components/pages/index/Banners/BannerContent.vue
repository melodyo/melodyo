<template>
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
</template>

<script>
export default {}
</script>

<style></style>
