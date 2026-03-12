<template>
  <div>
    <div v-if="isArray && disabled">
      <b-badge
        v-for="(val, index) in inputVal"
        :key="index"
        style="margin-right: 0.25rem;"
        variant="primary"
      >
        {{ val }}
      </b-badge>
    </div>
    <v-select
      v-else
      v-model="inputVal"
      :dir="false ? 'rtl' : 'ltr'"
      label="text"
      :disabled="disabled"
      :multiple="isMultiple"
      :reduce="option => option.value"
      :options="options"
      :placeholder="placeholder"
    />
  </div>
</template>
<script>
import vSelect from 'vue-select'

export default {
  components: {
    vSelect
  },
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    multiple: {
      type: Object,
      default: () => ({})
    },
    value: {
      type: [String, Array],
      default: ''
    }
  },
  data: () => ({
    selected: null
  }),
  computed: {
    options() {
      return this.decorator.items.length ? this.decorator.items : []
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    placeholder() {
      return this.decorator.placeholder
    },
    isMultiple() {
      return this.multiple.enabled
    },
    isArray() {
      return Array.isArray(this.inputVal)
    }
  }
}
</script>
