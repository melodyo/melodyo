import { shallowMount } from '@vue/test-utils'
import Faq from './Faq.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Faq)
}
/* #endregion */

describe('Faq.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
