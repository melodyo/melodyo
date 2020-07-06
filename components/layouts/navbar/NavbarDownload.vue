<template>
	<div class="main-nav__right">
		<a
			v-scroll-to="{
				el: '#download-section',
				duration: 1000,
				offset: -200
			}"
			class="thm-btn main-nav__btn"
		>
			<span v-text="$t('layouts.navbar.download')" />
		</a>
	</div>
</template>

<script>
export default {}
</script>
