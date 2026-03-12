import Vue from 'vue'
import { ToastPlugin, ModalPlugin } from 'bootstrap-vue'
import InfiniteLoading from 'vue-infinite-loading'
// import Toast from 'vue-toastification'
import ToastificationContent from '~/components/form-builder/components/toastification/ToastificationContent.vue'
import FeatherIcon from '~/components/form-builder/components/feather-icon/FeatherIcon.vue'
// import 'vue-toastification/dist/index.css'
import '~/components/form-builder/scss/vue/libs/toastification.scss'
import global from '~/mixins/global'
import * as filters from '~/plugins/filters'

Vue.mixin(global)
Vue.component(
  FeatherIcon.name,
  FeatherIcon,
  ToastPlugin,
  ModalPlugin,
  ToastificationContent
)
Vue.filter('camelToNormal', filters.camelToNormal)
Vue.use(InfiniteLoading, {
  /* options */
})
