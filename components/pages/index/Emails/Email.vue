<template>
	<section class="mailchimp-one">
		<div class="container wow fadeInUp" data-wow-duration="1500ms">
			<div class="inner-container">
				<div class="mailchimp-one__icon">
					<i class="apton-icon-mail" />
				</div>

				<form action="#" class="mailchimp-one__form">
					<input
						type="text"
						:placeholder="$t('pages.index.email.input')"
						name="email"
					/>
					<button class="thm-btn mailchimp-one__btn" type="submit">
						<span v-text="$t('pages.index.email.register')" />
					</button>
				</form>
			</div>
		</div>
	</section>
</template>

<script>
export default {}
</script>

<style></style>
