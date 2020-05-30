<template>
	<div>
		<banner />
		<service />
		<category />
	</div>
</template>

<script>
import Banner from '~/components/pages/index/Banners/Banner.vue'
import Service from '~/components/pages/index/Service/Service.vue'
import Category from '~/components/pages/index/Category/Category.vue'

export default {
	components: {
		Banner,
		Service,
		Category
	}
}
</script>
