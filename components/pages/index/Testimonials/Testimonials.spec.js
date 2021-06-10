import { shallowMount } from '@vue/test-utils'
import Testimonials from './Testimonials.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Testimonials)
}
/* #endregion */

describe('Testimonials.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
