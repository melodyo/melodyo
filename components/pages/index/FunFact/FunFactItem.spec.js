import { shallowMount } from '@vue/test-utils'
import FunFactItem from './FunFactItem.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(FunFactItem)
}
/* #endregion */

describe('FunFactItem.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
