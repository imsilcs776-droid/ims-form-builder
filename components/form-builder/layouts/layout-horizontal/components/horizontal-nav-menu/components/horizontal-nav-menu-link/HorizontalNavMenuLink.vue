<template>
  <li
    v-if="canViewHorizontalNavMenuLink(item)"
    :class="{
      active: isActive,
      disabled: item.disabled
    }"
  >
    <b-link v-bind="linkProps" class="dropdown-item">
      <feather-icon :icon="item.icon || 'CircleIcon'" size="24" />
      <span class="menu-title">{{ t(item.title) }}</span>
    </b-link>
  </li>
</template>

<script>
import { BLink } from 'bootstrap-vue'
import mixinHorizontalNavMenuLink from './mixinHorizontalNavMenuLink'
import useHorizontalNavMenuLink from './useHorizontalNavMenuLink'
import { useUtils as useI18nUtils } from '~/components/form-builder/libs/i18n'
import { useUtils as useAclUtils } from '~/components/form-builder/libs/acl'

export default {
  components: {
    BLink
  },
  mixins: [mixinHorizontalNavMenuLink],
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
    const { isActive, linkProps, updateIsActive } = useHorizontalNavMenuLink(
      props.item,
      props.router
    )

    const { t } = useI18nUtils()
    const { canViewHorizontalNavMenuLink } = useAclUtils()

    return {
      isActive,
      linkProps,
      updateIsActive,

      // ACL
      canViewHorizontalNavMenuLink,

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
  }
}
</script>
