<template>
	<div>
		<banner />
		<service />
		<category />
		<fun-fact />
		<feature />
		<pricing />
		<testimonials />
		<brand />
		<team />
		<videos />
		<mockup />
		<faq />
	</div>
</template>

<script>
import Faq from '~/components/pages/index/Faqs/Faq.vue'
import Team from '~/components/pages/index/Team/Team.vue'
import Brand from '~/components/pages/index/Brand/Brand.vue'
import Videos from '~/components/pages/index/Video/Video.vue'
import Mockup from '~/components/pages/index/Mockups/Mockup.vue'
import Banner from '~/components/pages/index/Banners/Banner.vue'
import FunFact from '~/components/pages/index/FunFact/FunFact.vue'
import Feature from '~/components/pages/index/Feature/Feature.vue'
import Service from '~/components/pages/index/Service/Service.vue'
import Pricing from '~/components/pages/index/Pricing/Pricing.vue'
import Category from '~/components/pages/index/Category/Category.vue'
import Testimonials from '~/components/pages/index/Testimonials/Testimonials.vue'

export default {
	components: {
		Faq,
		Team,
		Mockup,
		Videos,
		Brand,
		Banner,
		FunFact,
		Feature,
		Service,
		Pricing,
		Category,
		Testimonials
	}
}
</script>
