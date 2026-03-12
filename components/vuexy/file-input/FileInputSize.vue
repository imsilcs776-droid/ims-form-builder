<template>
  <b-card-code title="Control sizing">
    <b-card-text>
      <span>Use the </span>
      <code>size</code>
      <span>
        prop to control the visual size of the input. The default size is
        considered md (medium). Optional sizes are
      </span>
      <code>lg</code>
      <span> (large) and </span>
      <code>sm</code>
      <span> (small).</span>
    </b-card-text>

    <!-- small -->
    <b-form-group
      label="Small:"
      label-for="file-small"
      label-cols-sm="2"
      label-size="sm"
    >
      <b-form-file id="file-small" size="sm" />
    </b-form-group>

    <!-- default -->
    <b-form-group label="Default:" label-for="file-default" label-cols-sm="2">
      <b-form-file id="file-default" />
    </b-form-group>

    <!-- large -->
    <b-form-group
      label="Large:"
      label-for="file-large"
      label-cols-sm="2"
      label-size="lg"
      class="mb-0"
    >
      <b-form-file id="file-large" size="lg" />
    </b-form-group>

    <template #code>
      {{ codeSize }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormFile, BFormGroup, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeSize } from '~/components/vuexy/file-input/code'

export default {
  components: {
    BCardCode,
    BFormFile,
    BFormGroup,
    BCardText
  },
  data() {
    return {
      codeSize
    }
  }
}
</script>
