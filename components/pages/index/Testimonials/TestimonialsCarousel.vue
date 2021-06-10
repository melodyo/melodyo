<template>
	<div class="testimonials-one__carousel">
		<div class="swiper-wrapper">
			<div
				v-for="(testimonial, index) in $t('pages.index.testimonials.details')"
				:key="index"
				class="swiper-slide"
			>
				<div class="testimonials-one__single">
					<p class="testimonials-one__text" v-text="testimonial.description" />

					<h3 class="testimonials-one__title" v-text="testimonial.name" />
				</div>
			</div>
		</div>

		<div class="testimonials-one__pagination-wrap">
			<div class="swiper-pagination" />
		</div>
	</div>
</template>

<script>
export default {}
</script>

<style></style>
