<template>
  <b-card
    border-variant="secondary"
    bg-variant="transparent"
    no-body
    class="p-1"
  >
    <b-form-group label="Select Collection">
      <v-select
        :value="collection.selected.collection"
        label="label"
        :disabled="disabled"
        :clearable="false"
        :placeholder="`Select collection`"
        :options="collection.collections"
        @input="value => handleSelectCollection(value, index)"
      />
    </b-form-group>
    <b-form-group label="Select Header">
      <v-select
        :value="collection.selected.field"
        label="field"
        :clearable="false"
        :disabled="disabled"
        :placeholder="`Select field`"
        :options="collection.fields"
        :reduce="option => option.field"
        @input="value => setField(value, index)"
      />
    </b-form-group>
  </b-card>
</template>

<script>
import vSelect from 'vue-select'
export default {
  components: {
    vSelect
  },
  props: {
    collection: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    id() {
      return this.$route.params?.id
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    isBulk() {
      if (this.activeVersion && this.id) {
        return this.activeVersion?.is_bulk
      } else if (!this.id) {
        return this.tempIsBulk
      } else {
        return false
      }
    },
    field() {
      return this.isBulk && this.formMode === 'builder'
        ? this.$store.getters['formEditor/versionField']
        : this.$store.getters['formEditor/field']
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    fieldVersion() {
      return this.$store.getters['formEditor/fieldVersion']
    },
    collections() {
      return this.field?.properties.collections || []
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    async handleSelectCollection(collection, index) {
      await this.setCollection(collection, index)
      await this.setFields(collection, index)
      await this.setField(null, index)
      this.$emit('update-child', this.collections, 'collections')
    },
    setCollection(collection, index) {
      const collections = JSON.parse(JSON.stringify(this.collections))
      collections.splice(index, 1, {
        ...collections[index],
        selected: {
          ...collections[index].selected,
          collection
        }
      })
      this.updateProperty(collections, 'collections')
    },
    setField(field, index) {
      const collections = JSON.parse(JSON.stringify(this.collections))
      collections.splice(index, 1, {
        ...collections[index],
        selected: {
          ...collections[index].selected,
          field
        }
      })
      this.updateProperty(collections, 'collections')
      this.$emit('update-child', this.collections, 'collections')
    },
    async setFields(collection, index) {
      const fields = await this.getFields(collection.meta?.original)
      const collections = JSON.parse(JSON.stringify(this.collections))
      collections.splice(index, 1, {
        ...collections[index],
        fields
      })
      this.updateProperty(collections, 'collections')
    },
    updateProperty(value, property) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_PROPERTIES_VERSION_FIELD', {
              prop: property,
              value
            })
          } else {
            this.$store.commit('formEditor/SET_PROPERTIES_VERSION_FIELD', {
              prop: property,
              value
            })

            this.$store.commit('formEditor/SET_PROPERTIES', {
              index: this.fieldSection.index,
              prop: property,
              value
            })
          }
        }
      }
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_PROPERTIES', {
          index: this.fieldSection.index,
          prop: property,
          value
        })
      }
    },
    async getFields(collection) {
      const fields = await this.$axios.$get(`/fields/${collection}`)
      return fields?.data || []
    }
  }
}
</script>
