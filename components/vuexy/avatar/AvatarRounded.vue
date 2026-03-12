<template>
  <b-card-code title="Rounded">
    <b-card-text class="mb-0">
      <span> You can change the rounding by setting the prop</span>
      <code>rounded</code>
      <span>.</span>
    </b-card-text>

    <div class="demo-inline-spacing">
      <b-avatar rounded="sm" variant="light-primary" />
      <b-avatar rounded variant="light-success" />
      <b-avatar rounded="top" variant="light-danger" />
      <b-avatar rounded="lg" variant="light-warning" />
      <b-avatar rounded="left" variant="light-info" />
      <b-avatar rounded="right" variant="light-primary" />
      <b-avatar rounded="bottom" variant="light-dark" />
    </div>

    <template #code>
      {{ codeRounded }}
    </template>
  </b-card-code>
</template>

<script>
import { BAvatar, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeRounded } from '~/components/vuexy/avatar/code'

export default {
  components: {
    BCardCode,
    BAvatar,
    BCardText
  },
  data() {
    return {
      codeRounded
    }
  }
}
</script>
