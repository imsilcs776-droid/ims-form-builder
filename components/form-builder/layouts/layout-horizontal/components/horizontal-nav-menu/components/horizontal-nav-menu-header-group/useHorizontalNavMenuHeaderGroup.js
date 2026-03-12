import { ref } from '@nuxtjs/composition-api'
import { isNavGroupActive } from '~/components/form-builder/layouts/utils'

export default function useHorizontalNavMenuHeaderGroup(item, router) {
  // ------------------------------------------------
  // isOpen
  // ------------------------------------------------
  const isOpen = ref(false)

  const updateGroupOpen = val => {
    // eslint-disable-next-line no-use-before-define
    isOpen.value = val
  }

  // ------------------------------------------------
  // isActive
  // ------------------------------------------------
  const isActive = ref(false)

  const updateIsActive = () => {
    isActive.value = isNavGroupActive(item.children, router)
  }

  return {
    isOpen,
    isActive,
    updateGroupOpen,
    updateIsActive
  }
}
