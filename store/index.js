import Vue from 'vue'
import Vuex from 'vuex'

// Modules
import app from './app'
import appConfig from './app-config'
import verticalMenu from './vertical-menu'
import formEditor from './form-editor'
import flowEditor from './flow-editor'
import dashboard from './dashboard'
import router from './router'
import formBuilder from './form_builder'
import formReview from './form-review'

Vue.use(Vuex)

export default function() {
  return new Vuex.Store({
    modules: {
      app,
      appConfig,
      verticalMenu,
      formEditor,
      flowEditor,
      dashboard,
      router,
      formReview,
      formBuilder
    },

    mutations: {
      setLoading(state, value) {
        state.loading = value
      }
    },

    store: {
      loading: false
    },

    state: {
      loading: false
    },

    getters: {
      user(state) {
        return state.auth.user
      }
    },

    actions: {
      signin({ commit }, payload) {
        commit('setLoading', true)
        return new Promise((resolve, reject) => {
          this.$auth
            .loginWith('local', { data: payload })
            .then(res => {
              // eslint-disable-next-line camelcase
              const { access_token, refresh_token } = res.data.data
              this.$auth.setUserToken(access_token, refresh_token)
              commit('setLoading', false)
              resolve('success')
              this.$router.back()
            })
            .catch(({ response: errors }) => {
              commit('setLoading', false)
              errors.data.errors.forEach(err => {
                reject(err.message)
              })
            })
        })
      },
      signout() {
        return new Promise((resolve, reject) => {
          this.$auth
            .logout()
            .then(() => {
              window.localStorage.clear()
              resolve()
            })
            .catch(({ response: { data } }) => {
              reject(data.message)
            })
        })
      }
    },

    // enable strict mode (adds overhead!)
    // for dev mode only
    strict: process.env.DEV
  })
}
