<template>
	<section class="cta-one">
		<category-shape />
		<div class="container">
			<div class="cta-one__moc wow fadeInLeft" data-wow-duration="1500ms">
				<img
					src="~assets/images/resources/cta-1-moc-1.png"
					class="cta-one__moc-img"
					alt=""
				/>
			</div>
			<category-content />
		</div>
	</section>
</template>

<script>
import CategoryShape from '~/components/pages/index/Category/CategoryShape.vue'
import CategoryContent from '~/components/pages/index/Category/CategoryContent.vue'

export default {
	components: { CategoryShape, CategoryContent }
}
</script>

<style></style>
