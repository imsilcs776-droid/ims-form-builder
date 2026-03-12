<template>
  <b-card-code title="Float">
    <b-card-text>Using float utility classes:</b-card-text>
    <div class="clearfix">
      <b-spinner class="float-right" label="Floated Right" />
    </div>

    <template #code>
      {{ codeFloat }}
    </template>
  </b-card-code>
</template>

<script>
import { BSpinner, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeFloat } from '~/components/vuexy/spinner/code'

export default {
  components: {
    BCardCode,
    BSpinner,
    BCardText
  },
  data() {
    return {
      codeFloat
    }
  }
}
</script>
