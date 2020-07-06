<template>
	<div class="main-nav__main-navigation">
		<ul class="main-nav__navigation-box">
			<li v-for="(item, index) in $t('layouts.navbar.items')" :key="index">
				<a
					v-scroll-to="{
						el: item.href,
						duration: 1000,
						offset: -200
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
