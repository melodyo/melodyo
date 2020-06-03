<template>
	<section class="app-shot-one">
		<div class="container-fluid">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.mockup.subtitle')" />
				<h3 v-html="$t('pages.index.mockup.title')" />
			</div>

			<div class="swiper-container">
				<div class="swiper-wrapper">
					<div
						v-for="(image, index) in $t('pages.index.mockup.images')"
						:key="index"
						class="swiper-slide"
					>
						<img src="~/assets/images/app-shots/home.png" alt="Awesome Image" />
					</div>
				</div>
				<!-- Add Pagination -->
				<div class="app-shot-one__pagination-wrap">
					<div class="swiper-pagination" />
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import Swiper from 'swiper'
export default {
	data: () => ({}),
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
<style lang="scss">
$background_color_7: #252c4b;
.swiper-pagination {
	position: relative;
	left: auto;
	bottom: auto;
	text-align: left;
	display: flex;
	padding: 1rem 0;
	justify-content: center;
}
.swiper-container-horizontal {
	> .swiper-pagination-bullets {
		.swiper-pagination-bullet {
			margin: 0;
		}
	}
}
.swiper-pagination-bullet {
	outline: none;
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background-color: $background_color_7;
	opacity: 0.2;
	margin: 0 0.3rem;
	-webkit-transition: all 0.4s ease;
	transition: all 0.4s ease;
	position: relative;
	&::before {
		content: '';
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		-webkit-transform: scale(0);
		transform: scale(0);
		background-image: -webkit-gradient(
			linear,
			left top,
			right top,
			from(var(--thm-primary)),
			to(var(--thm-base))
		);
		background-image: linear-gradient(
			90deg,
			var(--thm-primary) 0%,
			var(--thm-base) 100%
		);
		-webkit-transform-origin: center;
		transform-origin: center;
		background-size: 100% 100%;
		-webkit-transition: -webkit-transform 500ms ease;
		transition: -webkit-transform 500ms ease;
		transition: transform 500ms ease;
		transition: transform 500ms ease, -webkit-transform 500ms ease;
		z-index: 10;
		display: block;
		border-radius: 50%;
	}
	&:hover {
		-webkit-transform: scale(1.5);
		transform: scale(1.5);
		opacity: 1;
		&::before {
			-webkit-transform: scale(1);
			transform: scale(1);
		}
	}
}
.swiper-pagination-bullet-active {
	-webkit-transform: scale(1.5);
	transform: scale(1.5);
	opacity: 1;
	&::before {
		-webkit-transform: scale(1);
		transform: scale(1);
	}
}
.app-shot-one__pagination-wrap {
	width: 100%;
	position: relative;
}
</style>
