import { shallowMount } from '@vue/test-utils'
import FunFact from './FunFact.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(FunFact)
}
/* #endregion */

describe('FunFact.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
