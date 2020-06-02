<template>
	<section class="testimonials-one">
		<div class="container">
			<div class="row">
				<div class="col-xl-6">
					<div class="testimonials-one__thumb-carousel-wrap">
						<div class="testimonials-one__icon">
							<div class="testimonials-one__icon-inner">
								<img src="~assets/images/shapes/testi-qoute-1-1.png" alt="" />
							</div>
						</div>

						<div class="testimonials-one__thumb-carousel">
							<div class="swiper-wrapper">
								<div
									v-for="(testimonial, index) in $t(
										'pages.index.testimonials.details'
									)"
									:key="index"
									class="swiper-slide"
								>
									<div class="testimonials-one__image">
										<img :src="image(testimonial.image)" alt="Awesome Image" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div class="col-xl-6 d-flex">
					<div class="my-auto">
						<div class="block-title text-left">
							<p>Our Testimonials</p>
							<h3>
								What Our Customers Are <br />
								Talking About
							</h3>
						</div>

						<div class="testimonials-one__carousel">
							<div class="swiper-wrapper">
								<div
									v-for="(testimonial, index) in $t(
										'pages.index.testimonials.details'
									)"
									:key="index"
									class="swiper-slide"
								>
									<div class="testimonials-one__single">
										<p class="testimonials-one__text">
											This is due to their excellent service, competitive
											pricing and customer support. It’s throughly refresing to
											get such a personal touch. Duis aute irure dolor in repre
											henderit in voluptate velit esse cillum dolore eu fugiat
											nulla pariatur.
										</p>

										<h3
											class="testimonials-one__title"
											v-text="testimonial.name"
										/>
									</div>
								</div>
							</div>

							<div class="testimonials-one__pagination-wrap">
								<div class="swiper-pagination" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import Swiper from 'swiper'
export default {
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
	},
	methods: {
		image(name) {
			return require(`~/assets/images/testimonials/${name}.jpg`)
		}
	}
}
</script>

<style></style>
