import { ref } from '@nuxtjs/composition-api'
import { isNavLinkActive } from '~/components/form-builder/layouts/utils'

export default function useHorizontalNavMenuHeaderGroup(item, router) {
  // ------------------------------------------------
  // isActive
  // ------------------------------------------------
  const isActive = ref(false)

  const updateIsActive = () => {
    isActive.value = isNavLinkActive(item, null, router)
  }

  return {
    isActive,
    updateIsActive
  }
}
