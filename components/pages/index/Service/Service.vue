<template>
	<section class="service-one">
		<div class="container">
			<div class="block-title text-center">
				<p>Feature List</p>
				<h3>
					Appton Providing You <br />
					Best Features
				</h3>
			</div>
			<div class="row">
				<div
					v-for="(service, index) in $t('pages.index.services')"
					:key="index"
					class="col-lg-3 col-md-6 wow"
					:class="service.animation"
					data-wow-duration="1500ms"
				>
					<div class="service-one__single">
						<div class="service-one__inner">
							<div class="service-one__circle" />
							<div class="service-one__icon">
								<i :class="service.icon" />
							</div>
							<h3 v-text="service.title" />
							<p v-text="service.description" />
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
export default {}
</script>

<style></style>
