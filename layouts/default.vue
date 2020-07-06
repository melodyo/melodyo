<template>
	<div>
		<pre-loader />

		<div class="page-wrapper">
			<navbar-layout />
			<nuxt />
			<footer-layout />
		</div>

		<a href="#" data-target="html" class="scroll-to-target scroll-to-top">
			<i class="fa fa-angle-up" />
		</a>
	</div>
</template>

<script>
import NavbarLayout from '~/components/layouts/navbar/Navbar.vue'
import FooterLayout from '~/components/layouts/Footer/Footer.vue'
import PreLoader from '~/components/layouts/PreLoader.vue'

export default {
	components: { NavbarLayout, FooterLayout, PreLoader },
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
