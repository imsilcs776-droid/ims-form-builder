<template>
  <b-modal
    v-model="show"
    title="Publish"
    ok-title="Post"
    no-close-on-backdrop
    no-close-on-esc
    hide-footer
    centered
    :ok-disabled="loading"
    :cancel-disabled="loading"
    @ok="toFormRender"
  >
    <!-- <b-form-group label="API">
      <b-input-group class="input-group-merge">
        <b-form-input :value="api" readonly />
        <b-input-group-append
          v-b-tooltip.hover
          title="Copy API"
          class="btn-cursor"
          is-text
          @click="doCopy"
        >
          <feather-icon icon="CopyIcon" />
        </b-input-group-append>
      </b-input-group>
    </b-form-group> -->
    <b-form-group label="Share link">
      <b-input-group class="input-group-merge">
        <b-form-input id="url" :value="url" size="lg" readonly />
        <b-input-group-append
          v-b-tooltip.hover
          title="Copy URL"
          class="btn-cursor"
          is-text
          @click="doCopy"
        >
          <feather-icon icon="CopyIcon" />
        </b-input-group-append>
      </b-input-group>
    </b-form-group>
  </b-modal>
</template>

<script>
import 'prismjs'
import 'prismjs/themes/prism.css'

export default {
  props: {
    value: Boolean,
    link: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      loading: false
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    id() {
      return this.$route.params?.id
    },
    api() {
      return `${process.env.API_URL}/form/${this.$route.params.id}`
    },
    url() {
      if (this.link) {
        return this.link
      } else {
        const { origin, pathname } = window.location
        return `${origin}${pathname}?mode=embed`
      }
    },
    formRender() {
      return null
    }
  },
  methods: {
    doCopy() {
      const url = document.getElementById('url')
      url.innerHTML = window.location.href
      url.select()
      document.execCommand('copy')
      this.toast('success', `Link copied`)
    },
    toFormRender() {
      try {
        this.loading = true
        this.$emit('onSaveForm')

        const routeData = this.$router.resolve({
          name: 'form-id',
          params: {
            id: this.id
          }
        })

        window.open(routeData.href, '_blank')
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.btn-cursor {
  cursor: pointer;
}
</style>
