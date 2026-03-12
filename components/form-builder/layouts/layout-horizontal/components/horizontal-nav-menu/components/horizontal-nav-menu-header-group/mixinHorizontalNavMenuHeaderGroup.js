// import { isObject } from '~/components/form-builder/utils/utils'

export default {
  watch: {
    $route: {
      immediate: true,
      handler() {
        this.updateIsActive()
      }
    }
  }
}
