<template>
	<div
		class="col-lg-3 d-flex align-items-center justify-content-xl-end justify-content-lg-end justify-content-md-center justify-content-sm-center"
	>
		<div class="footer-widget">
			<div class="footer-widget__social">
				<a
					v-for="(social, index) in $t('layouts.socials')"
					:key="index"
					:href="social.link"
				>
					<i :class="social.icon" />
				</a>
			</div>
		</div>
	</div>
</template>

<script>
export default {}
</script>

<style></style>
