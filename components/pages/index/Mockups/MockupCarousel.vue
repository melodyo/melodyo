<template>
	<div class="app-shot-one__carousel">
		<div class="swiper-container">
			<div class="swiper-wrapper">
				<div
					v-for="(item, index) in images"
					:key="index"
					class="swiper-slide"
				>
					<img :src="image(item)" class="mockup-image" :alt="item" />
				</div>
			</div>
			<div class="app-shot-one__pagination-wrap">
				<div class="swiper-pagination" />
			</div>
		</div>
	</div>
</template>

<script>
import Swiper from 'swiper'

export default {
	data: () => ({
		images: [
			'home',
			'splash',
			'profile',
			'playlist',
			'artists',
			'albums',
			'category',
			'play',
			'album',
			'playlist-create',
			'login',
			'intro',
			'artist',
			'album-d'
		]
	}),
	mounted() {
		this.swiper = new Swiper('.swiper-container', {
			observer: true,
			observeParents: true,
			spaceBetween: 30,
			speed: 800,
			grabCursor: true,
			loopFillGroupWithBlank: true,
			autoplay: {
				delay: 3000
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
					spaceBetween: 50,
					slidesPerView: 5
				}
			}
		})
	},
	methods: {
		image(name) {
			return require(`~/assets/images/app-shots/${name}.jpg`)
		}
	}
}
</script>

<style lang="scss" scoped>
.swiper-slide img {
	width: 100%;
}
.app-shot-one__carousel {
	&:before {
		background-image: url(~assets/images/app-shots/app-screen-moc6.png);
	}
}

.mockup-image {
	border-radius: 1rem;
}
</style>
