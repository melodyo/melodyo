<template>
	<header
		class="site-header-one stricky site-header-one__fixed-top"
		:class="{ 'stricked-menu stricky-fixed': scrolled }"
	>
		<div class="container-fluid">
			<navbar-brand />
			<navbar-items />
			<navbar-language class="d-none d-md-flex mr-3" />
			<navbar-download />
		</div>
	</header>
</template>

<script>
import NavbarBrand from '~/components/layouts/Header/NavbarBrand.vue'
import NavbarItems from '~/components/layouts/Header/NavbarItems.vue'
import NavbarDownload from '~/components/layouts/Header/NavbarDownload.vue'
import NavbarLanguage from '~/components/layouts/Header/NavbarLanguage'

export default {
	components: { NavbarLanguage, NavbarBrand, NavbarItems, NavbarDownload },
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
