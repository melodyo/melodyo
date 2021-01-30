<template>
	<div class="site-header-one__logo">
		<nuxt-link :to="localePath({ name: 'index' })">
			<img src="~/assets/images/logo.jpg" class="rounded" width="56" alt="" />
		</nuxt-link>
		<span class="side-menu__toggler">
			<i class="fa fa-bars" />
		</span>
	</div>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped></style>
