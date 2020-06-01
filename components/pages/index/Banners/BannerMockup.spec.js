import { shallowMount } from '@vue/test-utils'
import BannerMockup from './BannerMockup.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(BannerMockup)
}
/* #endregion */

describe('BannerMockup.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
