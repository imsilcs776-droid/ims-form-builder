<template>
  <span>
    <b-form-radio
      v-for="(item, index) in items"
      :key="index"
      v-model="inputVal"
      name="some-radios"
      :disabled="disabled"
      :value="itemValue(item)"
    >
      <span class="text-capitalize">{{ itemText(item) }}</span>
    </b-form-radio>
  </span>
</template>
<script>
export default {
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: [String, Number],
      default: ''
    }
  },
  data: () => ({
    selected: null
  }),
  computed: {
    items() {
      return this.decorator.items.length
        ? this.decorator.items
        : ['Default value']
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  },
  methods: {
    itemValue(item) {
      return item.value || item
    },
    itemText(item) {
      return item.text || item
    }
  }
}
</script>
