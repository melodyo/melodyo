<template>
	<div class="testimonials-one__thumb-carousel">
		<div class="swiper-wrapper">
			<div
				v-for="(testimonial, index) in $t('pages.index.testimonials.details')"
				:key="index"
				class="swiper-slide"
			>
				<div class="testimonials-one__image">
					<img :src="image(testimonial.image)" alt="Awesome Image" />
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	methods: {
		image(name) {
			return require(`~/assets/images/testimonials/${name}.jpg`)
		}
	}
}
</script>

<style></style>
