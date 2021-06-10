import { shallowMount } from '@vue/test-utils'
import Email from './Email.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Email)
}
/* #endregion */

describe('Email.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
