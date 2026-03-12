<template>
  <div class="p-1 px-2">
    <transition :name="routerTransition" mode="out-in">
      <slot />
    </transition>
  </div>
</template>

<script>
import useAppConfig from '~/components/form-builder/app-config/useAppConfig'

export default {
  components: {},
  setup() {
    const { routerTransition, contentWidth } = useAppConfig()

    return {
      routerTransition,
      contentWidth
    }
  }
}
</script>

<style></style>
