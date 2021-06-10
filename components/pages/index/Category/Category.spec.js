import { shallowMount } from '@vue/test-utils'
import Category from './Category.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Category)
}
/* #endregion */

describe('Category.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
