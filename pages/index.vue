<template>
	<div>
		<banner />
		<service />
		<category />
		<fun-fact />
		<team />
		<testimonials />
		<mockup />
		<videos />
		<faq />
		<download />
		<email />
	</div>
</template>

<script>
import Faq from '~/components/pages/index/Faqs/Faq.vue'
import Team from '~/components/pages/index/Team/Team.vue'
import Email from '~/components/pages/index/Emails/Email.vue'
import Videos from '~/components/pages/index/Video/Video.vue'
import Mockup from '~/components/pages/index/Mockups/Mockup.vue'
import Banner from '~/components/pages/index/Banners/Banner.vue'
import FunFact from '~/components/pages/index/FunFact/FunFact.vue'
import Service from '~/components/pages/index/Service/Service.vue'
import Category from '~/components/pages/index/Category/Category.vue'
import Download from '~/components/pages/index/Downloads/Download.vue'
import Testimonials from '~/components/pages/index/Testimonials/Testimonials.vue'

export default {
	components: {
		Faq,
		Team,
		Email,
		Mockup,
		Videos,
		Banner,
		FunFact,
		Service,
		Category,
		Download,
		Testimonials
	}
}
</script>
