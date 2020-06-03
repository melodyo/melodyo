<template>
	<div class="faq-accrodion wow fadeIn">
		<div
			v-for="(faq, index) in $t('pages.index.faq.questions')"
			:key="index"
			class="accrodion"
			:class="{ active: active === index }"
		>
			<div class="accrodion-inner" @click="active = index">
				<div class="accrodion-title">
					<h4 v-text="faq.question" />
				</div>
				<transition name="slide">
					<div v-if="active === index" class="accrodion-content">
						<div class="inner">
							<p v-text="faq.answer" />
						</div>
					</div>
				</transition>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	data: () => ({ active: 0 })
}
</script>
