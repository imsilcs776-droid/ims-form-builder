<template>
  <li
    v-if="canViewVerticalNavMenuLink(item)"
    class="nav-item"
    :class="{
      disabled: item.disabled,
      active: isActive
    }"
  >
    <b-link v-bind="linkProps" class="d-flex align-items-center">
      <feather-icon :icon="item.icon || 'CircleIcon'" />
      <span class="menu-title text-truncate">{{ t(item.title) }}</span>
      <b-badge
        v-if="item.tag"
        pill
        :variant="item.tagVariant || 'primary'"
        class="mr-1 ml-auto"
      >
        {{ item.tag }}
      </b-badge>
    </b-link>
  </li>
</template>

<script>
import { BLink, BBadge } from 'bootstrap-vue'
import useVerticalNavMenuLink from './useVerticalNavMenuLink'
import mixinVerticalNavMenuLink from './mixinVerticalNavMenuLink'
import { useUtils as useAclUtils } from '~/components/form-builder/libs/acl'
import { useUtils as useI18nUtils } from '~/components/form-builder/libs/i18n'
// import { navLinkProps } from '~/components/form-builder/layouts/utils'

export default {
  components: {
    BLink,
    BBadge
  },
  mixins: [mixinVerticalNavMenuLink],
  props: {
    item: {
      type: Object,
      required: true
    },
    router: {
      type: Object,
      required: true
    }
  },
  setup(props) {
    const { linkProps, isActive, updateIsActive } = useVerticalNavMenuLink(
      props.item,
      props.router
    )
    const { t } = useI18nUtils()
    const { canViewVerticalNavMenuLink } = useAclUtils()

    return {
      linkProps,
      isActive,
      updateIsActive,

      // ACL
      canViewVerticalNavMenuLink,

      // i18n
      t
    }
  },
  methods: {
    // handleClick () {
    //   this.$store.state.verticalMenu.activeMenu = this.item.route
    // },
    // isActive () {
    //   if (this.item.route === this.$store.state.verticalMenu.activeMenu) {
    //     return true
    //   }
    //   return false
    // }
    // navLinkProps (item) {
    //   return navLinkProps(item)
    // }
  }
}
</script>
