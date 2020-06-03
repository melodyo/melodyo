<template>
	<section class="cta-three">
		<download-background />
		<div class="container text-center">
			<h3>
				Download our App Today & <br />
				Experience Endless Possibilities
			</h3>
			<p>and get started with a free 1 month trial for your business</p>
			<div class="cta-three__btn-wrap">
				<a href="#" class="cta-three__btn">
					<i class="fa fa-play"></i>
					<span>Get in</span>
					<b>Google Play</b> </a
				><a href="#" class="cta-three__btn">
					<i class="fab fa-apple"></i>
					<span>Get in</span>
					<b>Apple Store</b>
				</a>
			</div>
		</div>
	</section>
</template>

<script>
import DownloadBackground from '~/components/pages/index/Downloads/DownloadBackground.vue'
export default {
	components: { DownloadBackground }
}
</script>

<style></style>
