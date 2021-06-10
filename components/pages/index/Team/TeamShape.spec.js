import { shallowMount } from '@vue/test-utils'
import TeamShape from './TeamShape.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(TeamShape)
}
/* #endregion */

describe('TeamShape.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
