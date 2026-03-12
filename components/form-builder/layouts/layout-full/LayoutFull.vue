<template>
  <div :class="contentWidth === 'boxed' ? 'container p-0' : null">
    <!-- <router-view /> -->
    <Nuxt />
  </div>
</template>

<script>
import useAppConfig from '~/components/form-builder/app-config/useAppConfig'

export default {
  setup() {
    const { contentWidth } = useAppConfig()
    return { contentWidth }
  }
}
</script>
