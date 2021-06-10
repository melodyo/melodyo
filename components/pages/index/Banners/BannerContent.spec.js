import { shallowMount } from '@vue/test-utils'
import BannerContent from './BannerContent.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(BannerContent)
}
/* #endregion */

describe('BannerContent.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
