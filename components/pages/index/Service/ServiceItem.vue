<template>
	<div
		class="col-lg-3 col-md-6 wow"
		:class="item.animation"
		data-wow-duration="1500ms"
	>
		<div class="service-one__single">
			<div class="service-one__inner">
				<div class="service-one__circle" />
				<div class="service-one__icon">
					<i :class="item.icon" />
				</div>
				<h3 v-text="item.title" />
				<p v-text="item.description" />
			</div>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		item: {
			type: Object,
			required: true
		}
	}
}
</script>

<style></style>
