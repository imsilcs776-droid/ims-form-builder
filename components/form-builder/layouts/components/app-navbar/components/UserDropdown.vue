<template>
  <b-nav-item-dropdown
    right
    toggle-class="d-flex align-items-center dropdown-user-link"
    class="dropdown-user"
  >
    <template #button-content>
      <div class="d-sm-flex d-none user-nav">
        <p class="user-name mb-0">
          {{
            $auth.user.profile ? $auth.user.profile.full_name : $auth.user.email
          }}
        </p>
      </div>
      <b-avatar
        v-if="$auth.user.avatar"
        size="40"
        :src="avatar"
        variant="light-primary"
        badge
        class="badge-minimal"
        badge-variant="success"
      >
        <feather-icon v-if="!userData.fullName" icon="UserIcon" size="22" />
      </b-avatar>
      <b-avatar
        v-else
        :text="initName"
        size="40"
        variant="light-primary"
        badge
        class="badge-minimal"
        badge-variant="success"
      >
        <feather-icon v-if="!userData.fullName" icon="UserIcon" size="22" />
      </b-avatar>
    </template>

    <b-dropdown-item link-class="d-flex align-items-center" @click="logout">
      <feather-icon size="16" icon="LogOutIcon" class="mr-50" />
      <span>Logout</span>
    </b-dropdown-item>
  </b-nav-item-dropdown>
</template>

<script>
import {
  BNavItemDropdown,
  BDropdownItem,
  // BDropdownDivider,
  BAvatar
} from 'bootstrap-vue'
import { avatarText } from '~/components/form-builder/utils/filter'

export default {
  components: {
    BNavItemDropdown,
    BDropdownItem,
    // BDropdownDivider,
    BAvatar
  },
  data() {
    return {
      userData: {
        id: 1,
        fullName: 'John Doe',
        username: 'johndoe',
        avatar: require('@/assets/images/avatars/13-small.png'),
        email: 'admin@demo.com',
        role: 'admin',
        ability: [
          {
            action: 'manage',
            subject: 'all'
          }
        ],
        extras: {
          eCommerceCartItemsCount: 5
        }
      },
      avatarText
    }
  },
  computed: {
    user() {
      return this.$autclearh.$state.user
    },
    profile() {
      return this.user?.profile
    },
    username() {
      return this.user?.username
    },
    initName() {
      return this.getInitialName(
        this.$auth.user.profile ? this.$auth.user.profile?.full_name : ''
      )
    },
    avatar() {
      return `${process.env.API_URL}/assets/${this.$auth.user.avatar}`
    }
  },
  methods: {
    logout() {
      this.$store.dispatch('signout').catch(error => {
        this.$toast.error(error)
      })
    },
    getInitialName(name) {
      const splits = name.split(' ')
      let initials = splits[0].substring(0, 1).toUpperCase()
      if (splits.length > 1) {
        initials += splits[splits.length - 1].substring(0, 1).toUpperCase()
      }
      return initials
    }
  }
}
</script>
