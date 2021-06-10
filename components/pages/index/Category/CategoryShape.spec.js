import { shallowMount } from '@vue/test-utils'
import CategoryShape from './CategoryShape.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(CategoryShape)
}
/* #endregion */

describe('CategoryShape.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
