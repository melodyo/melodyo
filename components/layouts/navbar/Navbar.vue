<template>
	<header
		class="site-header-one stricky site-header-one__fixed-top"
		:class="{ 'stricked-menu stricky-fixed': scrolled }"
	>
		<div class="container-fluid">
			<navbar-brand />
			<!-- /.site-header-one__logo -->
			<div class="main-nav__main-navigation">
				<ul class="main-nav__navigation-box">
					<li>
						<a href="index.html">Home</a>
					</li>
					<li><a href="#features">Features</a></li>
					<li><a href="#pricing">Pricing</a></li>
					<li><a href="#team">Team</a></li>
					<li><a href="#screens">Screens</a></li>
					<li class="dropdown">
						<a href="blog.html">News</a>
						<ul>
							<li><a href="blog.html">News</a></li>
							<li><a href="blog-details.html">News Details</a></li>
						</ul>
					</li>
				</ul>
				<!-- /.main-nav__navigation-box -->
			</div>

			<!-- /.main-nav__main-navigation -->
			<div class="main-nav__right">
				<a href="#" class="thm-btn main-nav__btn"><span>Download App</span></a>
			</div>
			<!-- /.main-nav__right -->
		</div>
	</header>
</template>

<script>
import NavbarBrand from '~/components/layouts/navbar/NavbarBrand.vue'

export default {
	components: { NavbarBrand },
	data: () => ({ scrolled: false }),
	mounted() {
		document.addEventListener('scroll', this.handleScroll)
	},
	destroyed() {
		document.removeEventListener('scroll', this.handleScroll)
	},
	methods: {
		handleScroll() {
			this.scrolled = window.scrollY > screen.height / 8
		}
	}
}
</script>

<style></style>
