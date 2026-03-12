<template>
  <div class="misc-wrapper">
    <div class="misc-inner p-2 p-sm-3">
      <div class="w-100 text-center">
        <h2 v-if="error.statusCode === 404" class="mb-1">
          {{ pageNotFound }}
        </h2>
        <h2 v-else class="mb-1">
          {{ otherError }}
        </h2>
        <p class="mb-2">
          {{ body }}
        </p>
        <b-button variant="primary" class="mb-2 btn-sm-block" to="/dashboard">
          Back to home
        </b-button>
        <!-- image -->
        <b-img fluid :src="downImg" alt="Error page" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: 'empty',
  props: {
    error: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      downImg: require('~/assets/images/pages/error.svg'),
      pageNotFound: 'Page Not Found',
      otherError: 'An error occurred'
    }
  },
  head() {
    const title =
      this.error.statusCode === 404 ? this.pageNotFound : this.otherError
    return {
      title
    }
  },
  computed: {
    body() {
      const mesage =
        this.error.statusCode === 404
          ? 'Oops! 😖 The requested URL was not found on this server.'
          : 'Please check your code'
      return mesage
    }
  }
}
</script>

<style lang="scss">
@import '~/components/form-builder/scss/vue/pages/page-misc.scss';
</style>
