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

		<script src="~/assets/js/jquery-3.5.0.min.js"></script>
		<script src="~/assets/js/bootstrap.bundle.min.js"></script>
		<script src="~/assets/js/bootstrap-select.min.js"></script>
		<script src="~/assets/js/bootstrap-datepicker.min.js"></script>
		<script src="~/assets/js/isotope.js"></script>
		<script src="~/assets/js/jquery.ajaxchimp.min.js"></script>
		<script src="~/assets/js/jquery.waypoints.min.js"></script>
		<script src="~/assets/js/jquery.counterup.min.js"></script>
		<script src="~/assets/js/jquery.magnific-popup.min.js"></script>
		<script src="~/assets/js/jquery.validate.min.js"></script>
		<script src="~/assets/js/owl.carousel.min.js"></script>
		<script src="~/assets/js/TweenMax.min.js"></script>
		<script src="~/assets/js/swiper.min.js"></script>
		<script src="~/assets/js/wow.js"></script>
		<script src="~/assets/js/theme.js"></script>
	</div>
</template>

<script>
import NavbarLayout from '~/components/layouts/Navbar.vue'
import FooterLayout from '~/components/layouts/Footer.vue'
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
