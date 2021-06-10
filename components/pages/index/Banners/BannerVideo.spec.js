import { shallowMount } from '@vue/test-utils'
import BannerVideo from './BannerVideo.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(BannerVideo, {
		directives: { ScrollTo: jest.fn() }
	})
}
/* #endregion */

describe('BannerVideo.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
