<template>
	<section class="team-one">
		<team-shape />
		<div class="container">
			<div class="block-title text-center">
				<p v-text="$t('pages.index.team.subtitle')" />
				<h3 v-text="$t('pages.index.team.title')" />
			</div>

			<div class="row">
				<div class="col-lg-3 col-md-6 col-sm-12"></div>
				<div class="col-lg-3 col-md-6 col-sm-12">
					<div class="team-one__single">
						<div class="team-one__circle"></div>
						<div class="team-one__inner">
							<h3>Hamid Nasr</h3>
							<p>Full Stack Developer</p>
							<div class="team-one__image">
								<img
									src="https://www.gravatar.com/avatar/a91dd7624606773e8e43299854cdcf82?s=161"
									alt=""
								/>
							</div>

							<div class="team-one__social">
								<a href="#"><i class="fab fa-facebook-square"></i></a>
								<a href="#"><i class="fab fa-twitter"></i></a>
								<a href="#"><i class="fab fa-instagram"></i></a>
							</div>
						</div>
					</div>
				</div>

				<div class="col-lg-3 col-md-6 col-sm-12">
					<div class="team-one__single">
						<div class="team-one__circle"></div>

						<div class="team-one__inner">
							<h3>Mohammad Nasr</h3>
							<p>Flutter Developer</p>
							<div class="team-one__image">
								<img
									src="https://media-exp1.licdn.com/dms/image/C5603AQFEwE4HRbNUJg/profile-displayphoto-shrink_200_200/0?e=1596067200&v=beta&t=jn-kBy8zEfEbDqUwtpPEApKvppPT52XCpm9fzsI3PBU"
									alt=""
								/>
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
	components: { TeamShape }
}
</script>

<style></style>
