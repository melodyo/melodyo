<template>
	<section class="team-one">
		<team-shape />
		<div class="container">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.team.subtitle')" />
				<h3 v-text="$t('pages.index.team.title')" />
			</div>
			<team-members />
		</div>
	</section>
</template>

<script>
import TeamShape from '~/components/pages/index/Team/TeamShape.vue'
import TeamMembers from '~/components/pages/index/Team/TeamMembers.vue'
export default {
	components: { TeamShape, TeamMembers }
}
</script>

<style></style>
