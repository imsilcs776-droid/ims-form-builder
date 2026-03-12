<template>
  <b-card-code title="Inline">
    <b-card-text>
      <span
        >The spin button will automatically adjust it's width to fit the
        displayed value. Use the prop
      </span>
      <code>inline</code>
    </b-card-text>

    <div>
      <label for="sb-inline" class="mr-1">Inline spin button</label>
      <b-form-spinbutton id="sb-inline" v-model="value" inline />
    </div>

    <template #code>
      {{ codeInline }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormSpinbutton, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeInline } from '~/components/vuexy/spinbutton/code'

export default {
  components: {
    BFormSpinbutton,
    BCardText,
    BCardCode
  },
  data() {
    return {
      value: 50,
      codeInline
    }
  }
}
</script>
