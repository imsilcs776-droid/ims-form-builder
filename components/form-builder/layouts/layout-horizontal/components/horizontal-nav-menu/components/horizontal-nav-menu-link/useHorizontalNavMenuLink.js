import { ref } from '@nuxtjs/composition-api'
import {
  isNavLinkActive,
  navLinkProps
} from '~/components/form-builder/layouts/utils'

export default function useHorizontalNavMenuLink(item, router) {
  const isActive = ref(false)

  const linkProps = navLinkProps(item)

  const updateIsActive = () => {
    isActive.value = isNavLinkActive(item, null, router)
  }

  return {
    isActive,
    linkProps,
    updateIsActive
  }
}
