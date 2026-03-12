<template>
  <b-card-code title="Sizing">
    <div class="demo-vertical-spacing">
      <!-- large -->
      <b-input-group prepend="@" size="lg">
        <b-form-input placeholder="Username" />
      </b-input-group>

      <!-- default -->
      <b-input-group prepend="@">
        <b-form-input placeholder="Username" />
      </b-input-group>

      <!-- small -->
      <b-input-group size="sm" prepend="@">
        <b-form-input placeholder="Username" />
      </b-input-group>
    </div>

    <template #code>
      {{ codeSize }}
    </template>
  </b-card-code>
</template>

<script>
import { BInputGroup, BFormInput } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeSize } from '~/components/vuexy/input-group/code'

export default {
  components: {
    BCardCode,
    BFormInput,
    BInputGroup
  },
  data() {
    return {
      codeSize
    }
  }
}
</script>
