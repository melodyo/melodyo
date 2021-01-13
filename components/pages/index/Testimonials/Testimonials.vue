<template>
	<section class="testimonials-one">
		<div class="container">
			<div class="row">
				<div class="col-xl-6">
					<div class="testimonials-one__thumb-carousel-wrap">
						<testimonials-qoute />
						<testimonials-images />
					</div>
				</div>

				<div class="col-xl-6 d-flex">
					<div class="my-auto">
						<div class="block-title text-left">
							<p v-text="$t('pages.index.testimonials.subtitle')" />
							<h3 v-html="$t('pages.index.testimonials.title')" />
						</div>
						<testimonials-carousel />
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import { Swiper } from 'swiper'
import TestimonialsQoute from '~/components/pages/index/Testimonials/TestimonialsQoute.vue'
import TestimonialsImages from '~/components/pages/index/Testimonials/TestimonialsImages.vue'
import TestimonialsCarousel from '~/components/pages/index/Testimonials/TestimonialsCarousel.vue'

export default {
	components: { TestimonialsQoute, TestimonialsImages, TestimonialsCarousel },
	data: () => ({ testiOneThumb: null, testiOne: null }),
	mounted() {
		this.testiOneThumb = new Swiper('.testimonials-one__thumb-carousel', {
			slidesPerView: 1,
			spaceBetween: 0,
			freeMode: true,
			effect: 'fade',
			speed: 1400,
			watchSlidesVisibility: true,
			watchSlidesProgress: true,
			loop: true,
			autoplay: {
				delay: 5000
			}
		})

		this.testiOne = new Swiper('.testimonials-one__carousel', {
			observer: true,
			observeParents: true,
			speed: 1400,
			mousewheel: false,
			autoplay: {
				delay: 5000
			},
			pagination: {
				el: '.swiper-pagination',
				clickable: true
			},
			thumbs: {
				swiper: this.testiOneThumb
			}
		})
	}
}
</script>
