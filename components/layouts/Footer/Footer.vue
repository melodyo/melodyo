<template>
	<footer class="site-footer">
		<div class="site-footer__upper">
			<div class="container">
				<div class="row">
					<footer-brand />

					<div class="col-lg-5">
						<div class="footer-widget__links-wrap">
							<div class="footer-widget">
								<h3 class="footer-widget__title">Company</h3>
								<ul class="list-unstyled footer-widget__links-list">
									<li><a href="#">About</a></li>
									<li><a href="#">Our Team</a></li>
									<li><a href="#">Contact</a></li>
									<li><a href="#">Services</a></li>
								</ul>
							</div>

							<div class="footer-widget">
								<h3 class="footer-widget__title">Explore</h3>
								<ul class="list-unstyled footer-widget__links-list">
									<li><a href="#">News</a></li>
									<li><a href="#">Features</a></li>
									<li><a href="#">Download</a></li>
									<li><a href="#">Free Trial</a></li>
								</ul>
							</div>

							<div class="footer-widget">
								<h3 class="footer-widget__title">Links</h3>
								<ul class="list-unstyled footer-widget__links-list">
									<li><a href="#">Help</a></li>
									<li><a href="#">Privacy Policy</a></li>
									<li><a href="#">Terms of Use</a></li>
									<li><a href="#">Services</a></li>
								</ul>
							</div>
						</div>
					</div>

					<footer-social />
				</div>
			</div>
		</div>

		<footer-copyright />
	</footer>
</template>

<script>
import FooterBrand from '~/components/layouts/Footer/FooterBrand.vue'
import FooterSocial from '~/components/layouts/Footer/FooterSocial.vue'
import FooterCopyright from '~/components/layouts/Footer/FooterCopyright.vue'
export default {
	components: { FooterBrand, FooterSocial, FooterCopyright }
}
</script>

<style></style>
