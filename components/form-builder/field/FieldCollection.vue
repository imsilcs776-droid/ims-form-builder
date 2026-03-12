<template>
  <b-card
    :class="isDark ? 'mb-0 border-color-dark' : 'mb-0 border-color-light'"
    border-variant="secondary"
  >
    <div v-for="(val, idx) in config" :key="idx">
      <b-form-group :label="generateLabel(val.selected)">
        <v-select
          :id="idx"
          :disabled="disabled"
          :label="val.selected.field"
          :placeholder="`Select value`"
          :options="val.options"
          :clearable="false"
          :reduce="option => option.id"
          :value="val.value"
          @input="value => handleSelect(idx, value)"
        />
      </b-form-group>
    </div>
  </b-card>
</template>
<script>
import vSelect from 'vue-select'
import { computed } from '@nuxtjs/composition-api'
import useAppConfig from '~/components/form-builder/app-config/useAppConfig'
export default {
  components: {
    vSelect
  },
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    collections: {
      type: Array,
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: String,
      default: ''
    },
    name: {
      type: String,
      default: ''
    }
  },
  setup() {
    const { skin } = useAppConfig()
    const isDark = computed(() => skin.value === 'dark')
    return { skin, isDark }
  },
  data: () => ({
    selected: null,
    config: []
  }),
  computed: {
    options() {
      return this.decorator?.items?.length ? this.decorator.items : []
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
    submission() {
      return this.$store.state.formEditor.submission
    },
    detailSubmission() {
      return this.submission.data.detail[this.name]
    }
  },
  watch: {
    collections() {
      this.generateConfig()
    }
  },
  async mounted() {
    await this.generateConfig()
  },
  methods: {
    async getItems(endpoint, filters) {
      let url = endpoint
      if (filters) {
        url = `${endpoint}&filter=${JSON.stringify(filters)}`
      }
      const items = await this.$axios.$get(url)
      return items?.data || []
    },
    async generateConfig() {
      const tempConfig = JSON.parse(JSON.stringify(this.collections))
      this.config = []
      if (this.collections.length > 0) {
        this.config = tempConfig.map(res => {
          const item = {
            value: null,
            endpoint: this.generateEndpoint(res.selected),
            label: res.label ? res.label : null,
            selected: res.selected,
            meta: {
              filterField: null
            },
            options: []
          }
          return item
        })
        const options = await this.getItems(this.config[0].endpoint)
        this.config[0].options = options
        if (this.inputVal) {
          for (let i = 0; i < this.config.length; i++) {
            const compareVal = this.detailSubmission.collection[
              this.config[i].selected.collection.name
            ]
            const options = await this.getItems(this.config[i].endpoint)
            this.config[i].options = options
            this.config[i].value = compareVal ?? null
          }
        }
      }
    },
    async handleSelect(index, val) {
      this.config[index].value = val
      this.$emit('add-collection', {
        name: this.config[index].selected.collection.name,
        value: val
      })
      if (index < this.config.length - 1) {
        this.config[index].meta.filterField = await this.getFilterField(
          this.generateSelectedCollection(this.config[index + 1].selected),
          this.generateSelectedCollection(this.config[index].selected)
        )
        const filters = await this.generateFilters(index)
        this.clearValues(index)
        this.config[index + 1].options = await this.getItems(
          this.config[index + 1].endpoint,
          filters
        )
      }
      if (index === this.config.length - 1) {
        this.$emit('input', String(val))
      }
    },
    generateFilters(inputIndex) {
      const filters = []
      for (let index = 0; index < inputIndex + 1; index++) {
        filters.push({
          [this.config[index].meta.filterField]: {
            _eq: this.config[index].value
          }
        })
      }
      const filter = {
        _and: filters
      }
      return filter
    },
    clearValues(inputIndex) {
      for (let index = inputIndex + 1; index < this.config.length; index++) {
        this.config[index].value = null
        this.config[index].options = []
      }
    },
    async getFilterField(collection, selected) {
      const fields = await this.$axios.$get(`/fields/${collection}`)
      let filterField = null
      fields?.data.forEach(val => {
        if (val?.schema?.foreign_key_table !== undefined) {
          if (val?.schema?.foreign_key_table === selected) {
            filterField = val.field
          }
        }
      })
      return filterField
    },
    generateEndpoint(selected) {
      if (selected.collection) {
        let endpoint = ''
        if (selected.collection.meta.type === 'directus') {
          endpoint = `/${selected.collection.name}?fields=*.*`
        } else if (selected.collection.meta.type === 'general') {
          endpoint = `/items/${selected.collection.name}?fields=*.*`
        }
        return endpoint
      } else {
        return null
      }
    },
    generateSelectedCollection(selected) {
      if (selected.collection?.meta?.type === 'directus') {
        return selected.collection?.meta?.original
      } else if (selected.collection?.meta?.type === 'general') {
        return selected.collection?.name
      } else {
        return null
      }
    },
    generateLabel(selected) {
      if (selected.collection) {
        return (
          selected.collection.name.charAt(0).toUpperCase() +
          selected.collection.name.slice(1)
        )
      } else {
        return ''
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.border-color-light {
  border-color: #ced4da !important;
}
.border-color-dark {
  border-color: #3c424c !important;
}
</style>
