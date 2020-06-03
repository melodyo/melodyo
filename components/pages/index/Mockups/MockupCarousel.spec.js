import { shallowMount } from '@vue/test-utils'
import MockupCarousel from './MockupCarousel.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(MockupCarousel)
}
/* #endregion */

describe('MockupCarousel.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
