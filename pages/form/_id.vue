<template>
  <b-row align-h="center">
    <b-col cols="12" lg="10" xl="8">
      <!-- <form-render
        :config-url="configUrl"
        :config-token="configToken"
        :config-form="form"
      ></form-render> -->
    </b-col>
  </b-row>
</template>

<script>
// import FormRender from 'mv-form-render'
import 'vue-form-wizard/dist/vue-form-wizard.min.css'
import '~/components/form-builder/scss/vue/libs/vue-wizard.scss'

export default {
  components: {
    // FormRender
  },
  layout: 'auth',
  computed: {
    id() {
      return this.$route.params?.id || ''
    },
    configUrl() {
      if (!this.id) {
        return ''
      }

      return `${process.env.API_URL}/form/${this.id}`
    },
    configToken() {
      return window.localStorage.getItem('auth._token.local')
    }
  }
}
</script>
