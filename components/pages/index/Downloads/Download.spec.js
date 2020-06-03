import { shallowMount } from '@vue/test-utils'
import Download from './Download.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Download)
}
/* #endregion */

describe('Download.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
