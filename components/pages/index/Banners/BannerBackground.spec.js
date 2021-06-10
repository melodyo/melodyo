import { shallowMount } from '@vue/test-utils'
import BannerBackground from './BannerBackground.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(BannerBackground)
}
/* #endregion */

describe('BannerBackground.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
