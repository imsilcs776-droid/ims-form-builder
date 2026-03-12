<template>
  <b-card-code title="Custom Checkboxes">
    <b-card-text class="mb-0">
      <span>For cross browser consistency, </span>
      <code>&lt;b-form-checkbox-group&gt;</code>
      <span> and </span>
      <code>&lt;b-form-checkbox&gt;</code>
      <span>
        use Bootstrap's custom checkbox input to replace the browser default
        checkbox input.
      </span>
    </b-card-text>

    <div class="demo-inline-spacing">
      <b-form-checkbox v-model="selected" value="A">
        Checked
      </b-form-checkbox>
      <b-form-checkbox v-model="selected" value="B">
        Unchecked
      </b-form-checkbox>
      <b-form-checkbox v-model="selected" value="C" disabled>
        Checked disabled
      </b-form-checkbox>
      <b-form-checkbox v-model="selected" value="D" disabled>
        Unchecked disabled
      </b-form-checkbox>
    </div>

    <template #code>
      {{ codeCustom }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormCheckbox, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeCustom } from '~/components/vuexy/checkbox/code'

export default {
  components: {
    BCardCode,
    BFormCheckbox,
    BCardText
  },
  data() {
    return {
      selected: ['B', 'C'],
      codeCustom
    }
  }
}
</script>
