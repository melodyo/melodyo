<template>
	<div class="site-header-one__logo">
		<nuxt-link :to="localePath({ name: 'index' })">
			<img src="~/assets/images/logo.jpg" class="rounded" width="56" alt="" />
		</nuxt-link>
		<navbar-language class="d-flex d-md-none" />
		<span class="side-menu__toggler">
			<i class="fa fa-bars" />
		</span>
	</div>
</template>
<script>
import NavbarLanguage from '~/components/layouts/Header/NavbarLanguage'
export default {
	components: { NavbarLanguage }
}
</script>
