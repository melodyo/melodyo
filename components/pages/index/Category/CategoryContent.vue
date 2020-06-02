<template>
	<div class="row justify-content-end">
		<div class="col-lg-6">
			<div class="cta-one__content">
				<div class="block-title text-left">
					<p v-text="$t('pages.index.category.subtitle')" />
					<h3 v-html="$t('pages.index.category.title')" />
				</div>
				<div class="cta-one__text">
					<p v-text="$t('pages.index.category.description')" />
				</div>
				<ul class="list-unstyled cta-one__list">
					<li
						v-for="(item, index) in $t('pages.index.category.items')"
						:key="index"
					>
						<i class="fa fa-check-circle" />
						<span v-text="item" />
					</li>
				</ul>
				<a href="#" class="thm-btn cta-one__btn">
					<span v-text="$t('pages.index.category.discover')" />
				</a>
			</div>
		</div>
	</div>
</template>

<script>
export default {}
</script>

<style></style>
