<template>
	<div class="funfact-one__single">
		<h3 class="counter" v-text="count" />
		<p v-text="title" />
	</div>
</template>

<script>
export default {
	props: {
		count: {
			type: Number,
			default: 0
		},
		title: {
			type: String,
			default: ''
		}
	}
}
</script>
