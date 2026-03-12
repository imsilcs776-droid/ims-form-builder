<template>
  <div>
    <b-row>
      <b-col>
        <v-select
          v-model="inputVal"
          label="perihal"
          :multiple="true"
          :reduce="subTier => subTier.perihal"
          :disabled="disabled"
          :options="optionsIndexProbis"
        />
      </b-col>
    </b-row>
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
    selected: null,
    optionsIndexProbis: []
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
  },
  async mounted() {
    await this.$axios.get('/items/existing_policies').then(response => {
      this.optionsIndexProbis = response.data.data
    })
  }
}
</script>
