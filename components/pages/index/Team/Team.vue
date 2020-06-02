<template>
	<section class="team-one">
		<team-shape />
		<div class="container">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.team.subtitle')" />
				<h3 v-text="$t('pages.index.team.title')" />
			</div>

			<div class="row justify-content-center">
				<div
					v-for="(member, index) in $t('pages.index.team.members')"
					:key="index"
					class="col-lg-3 col-md-6 col-sm-12"
				>
					<div class="team-one__single">
						<div class="team-one__circle"></div>
						<div class="team-one__inner">
							<h3 v-text="member.name" />
							<p v-text="member.bio" />
							<div class="team-one__image">
								<img :src="image(member.image)" :alt="member.name" />
							</div>
							<div class="team-one__social">
								<a href="#"><i class="fab fa-facebook-square"></i></a>
								<a href="#"><i class="fab fa-twitter"></i></a>
								<a href="#"><i class="fab fa-instagram"></i></a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script>
import TeamShape from '~/components/pages/index/Team/TeamShape.vue'
export default {
	components: { TeamShape },
	methods: {
		image(name) {
			return require(`~/assets/images/team/${name}.jpg`)
		}
	}
}
</script>

<style></style>
