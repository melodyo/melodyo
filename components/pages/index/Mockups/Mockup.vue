<template>
	<section class="app-shot-one">
		<div class="container-fluid">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.mockup.subtitle')" />
				<h3 v-html="$t('pages.index.mockup.title')" />
			</div>

			<div
				class="app-shot-one__carousel owl-theme owl-carousel thm__owl-carousel"
				data-options='{ "loop": true, "margin": 30, "nav": false, "dots": true, "autoWidth": false, "autoplay": true, "smartSpeed": 700, "autoplayTimeout": 5000, "autoplayHoverPause": true, "slideBy": 5, "responsive": {
                    "0": { "items": 1 },
                    "480": { "items": 2 },
                    "600": { "items": 3 },
                    "991": { "items": 4 },
                    "1000": { "items": 5 },
                    "1200": { "items": 5 }
                }}'
			>
				<div class="item">
					<img
						src="assets/images/app-shots/app-shot-n-1-1.png"
						alt="Awesome Image"
					/>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
export default {}
</script>

<style></style>
