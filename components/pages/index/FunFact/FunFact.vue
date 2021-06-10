<template>
	<section class="funfact-one">
		<div class="container">
			<div class="row">
				<div class="col-lg-3 col-md-6">
					<fun-fact-item title="Downloads" :count="4789" />
				</div>
				<div class="col-lg-3 col-md-6">
					<fun-fact-item title="Likes" :count="6400" />
				</div>
				<div class="col-lg-3 col-md-6">
					<fun-fact-item title="5 Star Rating" :count="900" />
				</div>
				<div class="col-lg-3 col-md-6">
					<fun-fact-item title="Awards" :count="266" />
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import FunFactItem from '~/components/pages/index/FunFact/FunFactItem.vue'
export default {
	components: { FunFactItem }
}
</script>
