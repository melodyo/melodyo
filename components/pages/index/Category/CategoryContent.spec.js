import { shallowMount } from '@vue/test-utils'
import CategoryContent from './CategoryContent.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(CategoryContent)
}
/* #endregion */

describe('CategoryContent.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
