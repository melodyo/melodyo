<template>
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
</template>

<script>
export default {}
</script>

<style></style>
