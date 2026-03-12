<template>
  <div class="auth-wrapper auth-v2">
    <b-row class="auth-inner m-0">
      <!-- Brand logo-->
      <b-link class="brand-logo">
        <mv-logo />
        <h2 class="brand-text text-primary ml-1">Form Builder</h2>
        <p class="ml-1 version">{{ version }}</p>
      </b-link>
      <!-- /Brand logo-->

      <!-- Left Text-->
      <b-col lg="8" class="d-none d-lg-flex align-items-center p-5">
        <div
          class="w-100 d-lg-flex align-items-center justify-content-center px-5"
        >
          <b-img fluid :src="imgUrl" alt="Login V2" />
        </div>
      </b-col>
      <!-- /Left Text-->

      <!-- Login-->
      <b-col lg="4" class="d-flex align-items-center auth-bg px-2 p-lg-5">
        <b-col sm="8" md="6" lg="12" class="px-xl-2 mx-auto">
          <b-card-title title-tag="h2" class="font-weight-bold mb-1">
            Welcome to Form Builder!
          </b-card-title>
          <b-card-text class="mb-2">
            Sign in
          </b-card-text>

          <!-- form -->
          <validation-observer ref="loginValidation">
            <b-form class="auth-login-form mt-2" @submit.prevent>
              <!-- username -->
              <b-form-group label="Email" label-for="login-email">
                <validation-provider v-slot="{ errors }" name="Email">
                  <b-form-input
                    id="login-email"
                    v-model="email"
                    type="email"
                    :state="errors.length > 0 ? false : null"
                    name="login-email"
                    placeholder="john@example.com"
                    :rules="emailValidation"
                  />
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </b-form-group>

              <!-- forgot password -->
              <b-form-group>
                <div class="d-flex justify-content-between">
                  <label for="login-password">Password</label>
                </div>
                <validation-provider
                  v-slot="{ errors }"
                  name="Password"
                  rules="required"
                >
                  <b-input-group
                    class="input-group-merge"
                    :class="errors.length > 0 ? 'is-invalid' : null"
                  >
                    <b-form-input
                      id="login-password"
                      v-model="password"
                      :state="errors.length > 0 ? false : null"
                      class="form-control-merge"
                      :type="passwordFieldType"
                      name="login-password"
                      placeholder="············"
                    />
                    <b-input-group-append is-text>
                      <feather-icon
                        class="cursor-pointer"
                        :icon="passwordToggleIcon"
                        @click="togglePasswordVisibility"
                      />
                    </b-input-group-append>
                  </b-input-group>
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </b-form-group>

              <!-- submit buttons -->
              <b-button
                type="submit"
                variant="primary"
                :disabled="isLoading"
                block
                @click="validationForm"
              >
                <b-spinner v-if="isLoading" small />
                <span v-else class="font-weight-light">LOGIN</span>
              </b-button>
            </b-form>
          </validation-observer>
        </b-col>
      </b-col>
      <!-- /Login-->
    </b-row>
  </div>
</template>

<script>
/* eslint-disable global-require */
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import {
  BRow,
  BCol,
  BLink,
  BFormGroup,
  BFormInput,
  BInputGroupAppend,
  BInputGroup,
  BCardText,
  BCardTitle,
  BImg,
  BForm,
  BButton
} from 'bootstrap-vue'
import {
  required,
  email as emailValidation
} from '~/components/form-builder/utils/validations/validations'
import MvLogo from '~/components/form-builder/layouts/components/Logo.vue'
import { togglePasswordVisibility } from '~/components/form-builder/mixins/ui/forms'

export default {
  components: {
    BRow,
    BCol,
    BLink,
    BFormGroup,
    BFormInput,
    BInputGroupAppend,
    BInputGroup,
    BCardText,
    BCardTitle,
    BImg,
    BForm,
    BButton,
    MvLogo,
    ValidationProvider,
    ValidationObserver
  },
  mixins: [togglePasswordVisibility],
  layout: 'auth',
  data() {
    return {
      status: '',
      password: '',
      email: '',
      sideImg: require('~/assets/images/pages/login-v2.svg'),
      // validation rulesimport store from '@/store/index'
      required,
      emailValidation
    }
  },
  computed: {
    isLoading() {
      return this.$store.state.loading
    },
    passwordToggleIcon() {
      return this.passwordFieldType === 'password' ? 'EyeIcon' : 'EyeOffIcon'
    },
    imgUrl() {
      return this.sideImg
    },
    version() {
      return `v${this.$config.clientVersion}`
    }
  },
  async created() {
    if (this.$route.query.token) {
      // Set token based on strategy
      this.$auth.setToken(this.$auth.$state.strategy, this.$route.query.token)
      // Set token to make axios token updated with query token
      this.$auth.strategy._setToken(this.$route.query.token)
      await this.$auth.fetchUser()
      // this.$router.push('/')
      this.$router.back()
    }
  },
  methods: {
    validationForm() {
      this.$refs.loginValidation.validate().then(success => {
        if (success) {
          this.$store
            .dispatch('signin', {
              email: this.email,
              password: this.password
            })
            .catch(error => {
              this.$toast.error(error)
            })
        }
      })
    }
  }
}
</script>

<style lang="scss">
@import '~/components/form-builder/scss/vue/pages/page-auth.scss';
.version {
  margin-block: 0.25rem;
}
</style>
