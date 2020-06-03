import { shallowMount } from '@vue/test-utils'
import DownloadBackground from './DownloadBackground.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(DownloadBackground)
}
/* #endregion */

describe('DownloadBackground.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
