<template>
	<section class="cta-one">
		<category-shape />
		<div class="container">
			<category-image />
			<category-content />
		</div>
	</section>
</template>

<script>
import CategoryShape from '~/components/pages/index/Category/CategoryShape.vue'
import CategoryImage from '~/components/pages/index/Category/CategoryImage.vue'
import CategoryContent from '~/components/pages/index/Category/CategoryContent.vue'

export default {
	components: { CategoryShape, CategoryImage, CategoryContent }
}
</script>

<style></style>
