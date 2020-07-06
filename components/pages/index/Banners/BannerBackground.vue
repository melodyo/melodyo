<template>
	<div>
		<div class="banner-one__bg-shape__warpper">
			<img
				src="~assets/images/shapes/banner-shape-1-1.png"
				class="banner-one__bg-shape-1"
				alt=""
			/>
		</div>
		<div class="banner-one__bg" />
	</div>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.banner-one__bg-shape__warpper {
	bottom: -230px;
	position: absolute;
	&:dir(ltr) {
		left: 0;
	}
	&:dir(rtl) {
		right: 0;
		transform: rotateY(180deg);
	}
}
.banner-one__bg-shape-1 {
	transform-origin: center bottom;
	animation-fill-mode: both;
	animation-name: bounce;
	animation-timing-function: ease-out;
	animation-duration: 5s;
	animation-iteration-count: infinite;
}
.banner-one__bg {
	position: absolute;
	top: 0;
	background-image: url(~assets/images/resources/banner-image-1-1.jpg);
	background-repeat: no-repeat;
	background-size: cover;
	background-position: center center;
	width: 1008px;
	height: 831px;
	&:dir(ltr) {
		right: 0;
	}
	&:dir(rtl) {
		left: 0;
		transform: rotateY(180deg);
	}
	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-image: linear-gradient(
			120deg,
			var(--thm-base) 0%,
			var(--thm-primary) 100%
		);
		opacity: 0.8;
	}
	&::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-image: url(~assets/images/shapes/banner-bg-shape-1-1.png);
		background-repeat: no-repeat;
		background-position: center center;
	}
}

@media (max-width: 1850px) {
	.banner-one__bg {
		right: -10%;
	}
}
@media (max-width: 1670px) {
	.banner-one__bg {
		right: -20%;
	}
}
@media (max-width: 1450px) {
	.banner-one__bg {
		right: -30%;
	}
}
@media (max-width: 1330px) {
	.banner-one__bg {
		right: -38%;
	}
}
@media (max-width: 1250px) {
	.banner-one__bg {
		right: -45%;
	}
}
</style>
