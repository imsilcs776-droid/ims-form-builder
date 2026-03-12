<template>
  <div>
    <b-row>
      <b-col>
        <v-select
          v-model="inputVal"
          label="label"
          :multiple="true"
          :disabled="disabled"
          :options="optionRisk"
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
    optionRisk: []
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
    await this.$axios.get('/items/risks').then(async response => {
      this.optionRisk = response.data.data
      this.optionRisk.forEach(element => {
        element.label = element.code + ' - ' + element.risk_type
      })
      await this.optionRisk.sort((a, b) => {
        const nameA = a.code // ignore upper and lowercase
        const nameB = b.code // ignore upper and lowercase
        if (nameA < nameB) {
          return -1
        }
        if (nameA > nameB) {
          return 1
        }

        // names must be equal
        return 0
      })
    })
  }
}
</script>
