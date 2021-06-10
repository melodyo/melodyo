import { shallowMount } from '@vue/test-utils'
import TestimonialsQoute from './TestimonialsQoute.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(TestimonialsQoute)
}
/* #endregion */

describe('TestimonialsQoute.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
