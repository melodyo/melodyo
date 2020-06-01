<template>
	<section class="service-one">
		<div class="container">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.services.title')" />
				<h3 v-html="$t('pages.index.services.title')" />
			</div>
			<div class="row">
				<service-item
					v-for="(service, index) in $t('pages.index.services.items')"
					:key="index"
					:item="service"
				/>
			</div>
		</div>
	</section>
</template>

<script>
import ServiceItem from '~/components/pages/index/Service/ServiceItem.vue'
export default {
	components: { ServiceItem }
}
</script>

<style></style>
