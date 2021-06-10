<template>
	<div class="main-nav__right header-languages flex-fill justify-content-end align-items-center">
		<template v-for="(item, index) in languages">
			<div :key="index">
				<span v-if="index !== 0" class="lang-divider">/</span>
				<nuxt-link
					:to="switchLocalePath(item.code)"
					:class="{active: $i18n.locale === item.code}"
					class="lang"
				>
					{{ item.title }}
				</nuxt-link>
			</div>
		</template>
	</div>
</template>

<script>
export default {
	computed: {
		languages() {
			return this.$i18n.locales
		}
	}
}
</script>

<style lang="scss" scoped>
.lang {
	color: #fff8;
	margin: 0 .5rem;
	&.active {
		color: #fff;
		font-weight: 900;
	}
}

.lang-divider {
	color: #fff8;
}

.stricked-menu {
	.lang {
		color: #737789;
		&.active {
			color: var(--thm-font);
		}
	}
	.lang-divider {
		color: #737789;
	}
}
</style>
