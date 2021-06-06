<template>
	<a :href="href" target="_blank" class="cta-three__btn">
		<img :src="imagePath" alt="" />
		<span>Get in</span>
		<b v-text="title" />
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
