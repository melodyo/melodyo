<template>
	<a :href="href" target="_blank" class="cta-three__btn">
		<img :src="imagePath" alt="" />
		<div class="d-flex flex-column align-items-baseline mx-3">
			<span v-text="$t('attributes.get-in')" />
			<b class="mt-2" v-text="title" />
		</div>
	</a>
</template>
<script>
export default {
	props: {
		href: {
			type: String,
			required: true
		},
		title: {
			type: String,
			required: true
		},
		image: {
			type: String,
			required: true
		}
	},
	computed: {
		imagePath() {
			return require(`~/assets/images/stores/${this.image}.png`)
		}
	}
}
</script>
