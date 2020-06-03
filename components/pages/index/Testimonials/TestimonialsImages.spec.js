import { shallowMount } from '@vue/test-utils'
import TestimonialsImages from './TestimonialsImages.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(TestimonialsImages)
}
/* #endregion */

describe('TestimonialsImages.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
