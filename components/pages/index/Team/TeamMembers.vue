<template>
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
						<a
							v-for="social in member.socials"
							:key="social"
							:href="social.link"
						>
							<i :class="social.icon" />
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	methods: {
		image(name) {
			return require(`~/assets/images/team/${name}.jpg`)
		}
	}
}
</script>

<style></style>
