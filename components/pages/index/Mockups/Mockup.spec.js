import { shallowMount } from '@vue/test-utils'
import Mockup from './Mockup.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Mockup)
}
/* #endregion */

describe('Mockup.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
