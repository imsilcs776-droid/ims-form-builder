<template>
  <b-modal
    v-model="isModalShown"
    hide-header
    hide-header-close
    hide-footer
    cancel-title="Discard"
    cancel-variant="text"
    @close="isModalShown = false"
  >
    <b-card title="Download Document">
      <validation-observer ref="formRules" tag="form">
        <b-form-group label="Email" label-for="action">
          <validation-provider
            v-slot="{ errors }"
            name="Email"
            rules="required|email"
          >
            <b-form-input
              v-model="email"
              class="mb-1"
              placeholder="Email"
              type="email"
              :state="errors.length > 0 ? false : null"
            />
            <small class="text-danger">{{ errors[0] }}</small>
            <vue-recaptcha
              class="mt-1"
              :sitekey="siteKey"
              @verify="onCaptchaVerified"
              @expired="onCaptchaExpired"
            />
            <b-button
              block
              variant="primary"
              class="mt-2"
              :disabled="!email || errors.length > 0 || !isValidRequest"
              @click="sendMail"
            >
              Download
            </b-button>
          </validation-provider>
        </b-form-group>
      </validation-observer>
    </b-card>
  </b-modal>
</template>

<script>
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import utils from '~/mixins/utils'
export default {
  components: {
    ValidationProvider,
    ValidationObserver
  },
  mixins: [utils],
  props: {
    value: {
      type: Boolean,
      default: false
    },
    item: {
      type: Object,
      default: () => {
        return {}
      },
      item: {
        type: Object,
        default: () => {
          return {}
        }
      }
    }
  },
  data() {
    return {
      email: null,
      token: null,
      isValidRequest: false
    }
  },
  computed: {
    isModalShown: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input')
      }
    },
    siteKey() {
      return process.env.CAPTCHA_SITE_KEY
    }
  },
  mounted() {
    this.email = this.$auth.user?.profile?.email || ''
    const externalScript = document.createElement('script')
    externalScript.setAttribute(
      'src',
      'https://www.google.com/recaptcha/api.js?onload=vueRecaptchaApiLoaded&render=explicit'
    )
    document.head.appendChild(externalScript)
  },
  methods: {
    goTo(folder) {
      this.$router.push(`/file-manager/form/?id=${folder}`)
      this.$emit('input')
    },
    onCaptchaVerified(token) {
      this.token = token
      this.isValidRequest = true
    },
    onCaptchaExpired() {
      this.token = null
      this.isValidRequest = false
    },
    async sendMail() {
      try {
        await this.$axios.post('/file-manager/send-mail', {
          token: this.token,
          submissionId: this.item.entityId,
          email: this.email
        })
        this.toast(
          'success',
          'File has been successfully send to your email. Please check in your inbox or spam folder'
        )
      } catch (_e) {
        this.toast('error', 'Failed to download file')
      }
      this.isValidRequest = false
      this.token = null
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss">
.card {
  background-color: none;
  box-shadow: none;
}
.modal-footer {
  border-top: 0 none;
}
</style>
