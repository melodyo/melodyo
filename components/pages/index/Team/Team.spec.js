import { shallowMount } from '@vue/test-utils'
import Team from './Team.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(Team)
}
/* #endregion */

describe('Team.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
