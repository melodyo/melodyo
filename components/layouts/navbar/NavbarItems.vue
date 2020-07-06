<template>
	<div class="main-nav__main-navigation">
		<ul class="main-nav__navigation-box">
			<li
				v-for="(item, index) in $t('layouts.navbar.items')"
				:key="index"
				class="main-nav__item"
			>
				<a
					v-scroll-to="{
						el: item.href,
						duration: 1000,
						offset: -50
					}"
					v-text="item.title"
				/>
			</li>
		</ul>
	</div>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.main-nav__item {
	cursor: pointer;
}
</style>
