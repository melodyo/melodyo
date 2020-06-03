<template>
	<section class="faq-one">
		<img
			src="~/assets/images/shapes/faq-bg-1-1.png"
			class="faq-one__bg-shape-1"
			alt=""
		/>
		<div class="container">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.faq.subtitle')" />
				<h3 v-html="$t('pages.index.faq.title')" />
			</div>
			<faq-accrodion />
		</div>
	</section>
</template>

<script>
import FaqAccrodion from '~/components/pages/index/Faqs/FaqAccrodion.vue'
export default {
	components: { FaqAccrodion }
}
</script>

<style></style>
