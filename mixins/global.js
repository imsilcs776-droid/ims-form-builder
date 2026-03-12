import ToastificationContent from '~/components/form-builder/components/toastification/ToastificationContent.vue'
export default {
  methods: {
    toast(type, text, position = 'top-right') {
      const title = this.ucfirst(type)
      let retype = null
      let icon = 'CheckIcon'
      if (type === 'info') {
        icon = 'InfoIcon'
      } else if (type === 'error') {
        retype = 'danger'
        icon = 'XIcon'
      } else if (type === 'warning') {
        icon = 'AlertCircleIcon'
      }
      this.$toast(
        {
          component: ToastificationContent,
          props: {
            title,
            icon,
            variant: retype || type,
            text: text || ''
          }
        },
        {
          position
        }
      )
    },
    ucfirst(string) {
      return string.charAt(0).toUpperCase() + string.slice(1)
    }
  }
}
