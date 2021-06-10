import { shallowMount } from '@vue/test-utils'
import TeamMembers from './TeamMembers.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(TeamMembers)
}
/* #endregion */

describe('TeamMembers.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
