<template>
  <b-card-code title="Default">
    <b-card-text>
      <span>BootstrapVue's custom range component, </span>
      <code>&lt;b-form-rating&gt;</code>
      <span>, is for entering or displaying a rating value. </span>
    </b-card-text>

    <b-form-rating v-model="value" no-border variant="warning" />

    <template #code>
      {{ codeBasic }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormRating, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeBasic } from '~/components/vuexy/rating/code'

export default {
  components: {
    BCardCode,
    BFormRating,
    BCardText
  },
  data() {
    return {
      value: null,
      value2: 2.67,
      codeBasic
    }
  }
}
</script>
