import { shallowMount } from '@vue/test-utils'
import TestimonialsCarousel from './TestimonialsCarousel.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(TestimonialsCarousel)
}
/* #endregion */

describe('TestimonialsCarousel.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
