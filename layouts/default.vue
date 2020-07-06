<template>
	<div>
		<pre-loader />

		<div class="page-wrapper">
			<navbar-layout />
			<nuxt />
			<footer-layout />
		</div>

		<scroll-to-top />
	</div>
</template>

<script>
import NavbarLayout from '~/components/layouts/navbar/Navbar.vue'
import FooterLayout from '~/components/layouts/Footer/Footer.vue'
import PreLoader from '~/components/layouts/PreLoader.vue'
import ScrollToTop from '~/components/layouts/ScrollToTop.vue'

export default {
	components: { NavbarLayout, FooterLayout, PreLoader, ScrollToTop },
	head() {
		return {
			htmlAttrs: {
				lang: this.$i18n.locale,
				dir: this.$i18n.locale === 'fa' ? 'rtl' : 'ltr'
			}
		}
	}
}
</script>
