<template>
	<footer class="site-footer">
		<div class="site-footer__upper">
			<div class="container">
				<div class="row">
					<footer-brand />
					<footer-links />
					<footer-social />
				</div>
			</div>
		</div>
		<footer-copyright />
	</footer>
</template>

<script>
import FooterLinks from '~/components/layouts/Footer/FooterLinks.vue'
import FooterBrand from '~/components/layouts/Footer/FooterBrand.vue'
import FooterSocial from '~/components/layouts/Footer/FooterSocial.vue'
import FooterCopyright from '~/components/layouts/Footer/FooterCopyright.vue'

export default {
	components: { FooterBrand, FooterLinks, FooterSocial, FooterCopyright }
}
</script>
