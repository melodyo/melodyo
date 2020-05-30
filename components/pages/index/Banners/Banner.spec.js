import { shallowMount } from '@vue/test-utils'
import Banner from './Banner.vue'

/* #region  Test setup */
const factory = () => {
  return shallowMount(Banner)
}
/* #endregion */

describe('Banner.vue', () => {
  let wrapper
  beforeEach(() => (wrapper = factory()))

  test('mounts properly', () => {
    expect(wrapper.vm).toBeTruthy()
  })

  test('should render page', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })
})
