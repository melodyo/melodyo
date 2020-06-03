<template>
	<section class="app-shot-one">
		<div class="container-fluid">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.mockup.subtitle')" />
				<h3 v-html="$t('pages.index.mockup.title')" />
			</div>

			<div
				class="app-shot-one__carousel owl-theme owl-carousel thm__owl-carousel"
				:data-options="options"
			>
				<div class="item">
					<img src="~/assets/images/app-shots/home.png" alt="Awesome Image" />
				</div>
			</div>

			<div class="swiper-container">
				<div class="swiper-wrapper">
					<div class="swiper-slide">
						<img src="~/assets/images/app-shots/home.png" alt="Awesome Image" />
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/most-view.png"
							alt="Awesome Image"
						/>
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/detail-comment.png"
							alt="Awesome Image"
						/>
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/playlist.png"
							alt="Awesome Image"
						/>
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/play-music.png"
							alt="Awesome Image"
						/>
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/recommend.png"
							alt="Awesome Image"
						/>
					</div>
					<div class="swiper-slide">
						<img
							src="~/assets/images/app-shots/user-guest.png"
							alt="Awesome Image"
						/>
					</div>
				</div>
				<!-- Add Pagination -->
				<div class="swiper-pagination"></div>
			</div>
		</div>
	</section>
</template>

<script>
import Swiper from 'swiper'
export default {
	data: () => ({
		options: {
			loop: true,
			margin: 30,
			nav: false,
			dots: true,
			autoWidth: false,
			autoplay: true,
			smartSpeed: 700,
			autoplayTimeout: 5000,
			autoplayHoverPause: true,
			slideBy: 5,
			responsive: {
				'0': { items: 1 },
				'480': { items: 2 },
				'600': { items: 3 },
				'991': { items: 4 },
				'1000': { items: 5 },
				'1200': { items: 5 }
			}
		}
	}),
	mounted() {
		this.swiper = new Swiper('.swiper-container', {
			slidesPerView: 4,
			spaceBetween: 30,
			loop: true,
			loopFillGroupWithBlank: true,
			autoplay: {
				delay: 5000
			},
			pagination: {
				el: '.swiper-pagination',
				clickable: true
			},
			breakpoints: {
				480: {
					slidesPerView: 2
				},
				600: {
					slidesPerView: 3
				},
				991: {
					slidesPerView: 4
				},
				1200: {
					slidesPerView: 5
				}
			}
		})
	}
}
</script>

<style lang="scss" scoped>
.swiper-slide img {
	width: 100%;
}
.app-shot-one {
	.app-shot-one__carousel {
		&:before {
			background-image: url(~assets/images/app-shots/app-screen-moc6.png);
		}
	}
}
</style>
