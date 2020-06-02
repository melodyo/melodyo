<template>
	<section class="cta-one">
		<category-shape />
		<div class="container">
			<div class="cta-one__moc wow fadeInLeft" data-wow-duration="1500ms">
				<img
					src="~assets/images/resources/cta-1-moc-1.png"
					class="cta-one__moc-img"
					alt=""
				/>
			</div>
			<div class="row justify-content-end">
				<div class="col-lg-6">
					<div class="cta-one__content">
						<div class="block-title text-left">
							<p v-text="$t('pages.index.category.subtitle')" />
							<h3 v-html="$t('pages.index.category.title')" />
						</div>
						<div class="cta-one__text">
							<p>
								Duis aute irure dolor in reprehenderit in voluptate velit esse
								cillum dolore eu fugiat nulla pariatur.
							</p>
						</div>
						<ul class="list-unstyled cta-one__list">
							<li>
								<i class="fa fa-check-circle"></i>
								Refresing to get such a personal touch.
							</li>
							<li>
								<i class="fa fa-check-circle"></i>
								Duis aute irure dolor in reprehenderit in voluptate.
							</li>
							<li>
								<i class="fa fa-check-circle"></i>
								Velit esse cillum dolore eu fugiat nulla pariatur.
							</li>
						</ul>
						<a href="#" class="thm-btn cta-one__btn"
							><span>Discover More</span></a
						>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import CategoryShape from '~/components/pages/index/Category/CategoryShape.vue'

export default {
	components: { CategoryShape }
}
</script>

<style></style>
