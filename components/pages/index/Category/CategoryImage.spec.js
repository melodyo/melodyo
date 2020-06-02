import { shallowMount } from '@vue/test-utils'
import CategoryImage from './CategoryImage.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(CategoryImage)
}
/* #endregion */

describe('CategoryImage.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
