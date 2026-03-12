<template>
  <div class="navbar-container d-flex content align-items-center">
    <!-- Nav Menu Toggler -->
    <!-- <ul class="nav navbar-nav d-xl-none">
      <li class="nav-item">
        <b-link class="nav-link" @click="toggleVerticalMenuActive">
          <feather-icon icon="MenuIcon" size="21" />
        </b-link>
      </li>
    </ul> -->

    <!-- Left Col -->
    <div
      class="bookmark-wrapper align-items-center flex-grow-1 d-none d-lg-flex"
    >
      <!-- Bookmarks Container -->
      <!-- <bookmarks /> -->
      <b-navbar-nav class="nav">
        <b-nav-item to="/">
          <feather-icon icon="HomeIcon" size="18" />
          <span>Home</span>
        </b-nav-item>
        <!-- <b-nav-item @click="createForm">
          <feather-icon icon="FileIcon" size="18" />
          <span>New Form</span>
        </b-nav-item> -->
        <!-- Temporary Disabled -->
        <!-- <b-nav-item to="/flow/editor">
          <feather-icon icon="GitMergeIcon" size="18" />
          <span>New Flow</span>
        </b-nav-item> -->
      </b-navbar-nav>
    </div>

    <b-navbar-nav class="nav align-items-center ml-auto">
      <!-- <locale /> -->
      <dark-Toggler class="d-none d-lg-block" />
      <search-bar />
      <!-- <cart-dropdown /> -->
      <!-- <notification-dropdown /> -->
      <user-dropdown />
    </b-navbar-nav>
    <modal-create-form v-model="showCreateForm"></modal-create-form>
  </div>
</template>

<script>
import { BNavbarNav } from 'bootstrap-vue'
// import Bookmarks from './components/Bookmarks.vue'
// import Locale from './components/Locale.vue'
import SearchBar from './components/SearchBar.vue'
import DarkToggler from './components/DarkToggler.vue'
// import CartDropdown from './components/CartDropdown.vue'
// import NotificationDropdown from './components/NotificationDropdown.vue'
import UserDropdown from './components/UserDropdown.vue'

export default {
  components: {
    // BLink,

    // Navbar Components
    BNavbarNav,
    // Bookmarks,
    // Locale,
    SearchBar,
    DarkToggler,
    // CartDropdown,
    // NotificationDropdown,
    UserDropdown
  },
  props: {
    toggleVerticalMenuActive: {
      type: Function,
      default: () => {}
    }
  },
  computed: {
    showCreateForm: {
      get() {
        return this.$store.state.dashboard.createForm
      },
      set(value) {
        this.$store.commit('dashboard/SET_CREATE_FORM', value)
      }
    }
  },
  methods: {
    createForm() {
      let url = '/form/editor'
      if (this.embedMode) url = `/form/editor?mode=embed`
      this.$router.push(url)
    }
  }
}
</script>
