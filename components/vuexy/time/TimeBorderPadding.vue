<template>
  <b-card-code title="Border and padding">
    <b-card-text>
      Fancy a time control with a border with padding? Use Bootstrap's border
      and padding utility classes to add borders and padding:
    </b-card-text>

    <b-time class="border rounded p-2" locale="en" />

    <template #code>
      {{ codeBorderPadding }}
    </template>
  </b-card-code>
</template>

<script>
import { BTime, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeBorderPadding } from '~/components/vuexy/time/code'

export default {
  components: {
    BCardCode,
    BCardText,
    BTime
  },
  data() {
    return {
      codeBorderPadding
    }
  }
}
</script>
