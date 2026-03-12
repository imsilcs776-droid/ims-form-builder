<template>
  <b-card no-body class="action-bar" bg-variant="white">
    <div class="p-1 d-flex justify-content-between">
      <b-button
        v-ripple.400="'rgba(113, 102, 240, 0.15)'"
        variant="outline-primary"
        @click="handleBack"
      >
        <feather-icon icon="ArrowLeftIcon" class="mr-50" />
        <span class="align-middle">Back</span>
      </b-button>

      <div class="d-flex align-items-center">
        <p class="mb-0 h3 font-weight-bolder">
          This is Preview Version
        </p>
      </div>
      <div class="d-inline">
        <b-button
          v-if="id"
          variant="primary"
          @click="showPublish = !showPublish"
        >
          <span>Publish</span>
        </b-button>
      </div>
    </div>
    <modal-publish v-model="showPublish" :link="link" />
  </b-card>
</template>
<script>
import Ripple from 'vue-ripple-directive'

export default {
  directives: {
    Ripple
  },
  data() {
    return {
      showPublish: false
    }
  },
  computed: {
    id() {
      return this.$route.params.id || ''
    },
    embedMode() {
      if (!this.$route.query.mode) return false
      return this.$route.query.mode === 'embed'
    },
    tempMode() {
      if (!this.$route.query.temp) return false
      return this.$route.query.temp === '1'
    },
    link() {
      const { origin } = window.location

      return `${origin}/#/form/preview/${this.id}?mode=embed`
    }
  },
  methods: {
    goToEditor() {
      if (this.id === '-1') {
        return this.$router.go(-1)
      }

      const { id } = this.$route.params
      let url = `/form/editor/${id}`
      if (this.embedMode) url = `/form/editor/${id}?mode=embed`

      return this.$router.replace(url)
    },
    goToDashboard() {
      let url = '/dashboard'
      if (this.embedMode) url = '/dashboard?mode=embed'

      return this.$router.replace(url)
    },
    handleBack() {
      if (this.tempMode) {
        this.goToDashboard()
      } else {
        this.goToEditor()
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.action-bar {
  background: #ffffff;
  box-shadow: 0px 2px 2px rgba(103, 103, 103, 0.2);
  border-radius: 8px;
  border: 1px solid #e3e3e3;
}
</style>
