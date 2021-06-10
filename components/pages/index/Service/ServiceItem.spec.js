import { shallowMount } from '@vue/test-utils'
import ServiceItem from './ServiceItem.vue'

/* #region  Test setup */
const factory = () => {
	return shallowMount(ServiceItem, {
		propsData: {
			item: {
				animation: '',
				icon: '',
				title: '',
				description: ''
			}
		}
	})
}
/* #endregion */

describe('ServiceItem.vue', () => {
	let wrapper
	beforeEach(() => (wrapper = factory()))

	test('mounts properly', () => {
		expect(wrapper.vm).toBeTruthy()
	})

	test('should render page', () => {
		expect(wrapper.html()).toMatchSnapshot()
	})
})
