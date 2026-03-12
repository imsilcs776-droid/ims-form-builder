<template>
  <b-card-code title="Validation states">
    <b-card-text>
      <code>&lt;b-form-datepicker&gt;</code>
      <span> supports invalid and valid styling via the boolean </span>
      <code>state</code>
      <span> prop.</span>
    </b-card-text>

    <div>
      <label for="datepicker-invalid">Choose a date (invalid style)</label>
      <b-form-datepicker id="datepicker-invalid" :state="false" class="mb-2" />
      <label for="datepicker-valid">Choose a date (valid style)</label>
      <b-form-datepicker id="datepicker-valid" :state="true" />
    </div>

    <template #code>
      {{ codeValidation }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormDatepicker, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeValidation } from '~/components/vuexy/date-picker/code'

export default {
  components: {
    BCardCode,
    BCardText,
    BFormDatepicker
  },
  data() {
    return {
      codeValidation
    }
  }
}
</script>
