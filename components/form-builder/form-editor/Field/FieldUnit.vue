<template>
  <div v-if="property.length > 0">
    <div class="mb-2 d-flex">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>{{ property[0] | camelToNormal }}</small>
        </p>
      </div>
      <b-form-checkbox
        v-model="enabled"
        name="enabled"
        :disabled="checkDisabledInEditor()"
        switch
        inline
      >
      </b-form-checkbox>
    </div>
    <div v-if="property[1].enabled" class="pl-1 mb-2">
      <div style="width: 6rem;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>Name</small>
        </p>
      </div>
      <b-form-group>
        <v-select
          :v-model="name"
          dir="ltr"
          label="name"
          placeholder="Select unit"
          :value="name"
          :options="units"
          :reduce="item => item.id"
          :disabled="checkDisabledInEditor()"
          @input="value => updateProperty(value, 'name')"
        />
      </b-form-group>
    </div>
  </div>
</template>

<script>
import vSelect from 'vue-select'
export default {
  components: {
    vSelect
  },
  props: {
    property: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      temp: null
    }
  },
  computed: {
    units() {
      return this.$store.state.formEditor.units
    },
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    isBulk() {
      return this.$store.state.formEditor.form.versions[this.selectedVersion]
        .is_bulk
    },
    enabled: {
      get() {
        return this.property[1].enabled
      },
      set(value) {
        this.updateProperty(value, 'enabled')
      }
    },
    name: {
      get() {
        return this.property[1].name
      },
      set(value) {
        this.updateProperty(value, 'name')
      }
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    updateProperty(value, prop) {
      const obj = {
        index: this.fieldSection?.index,
        prop: 'unit',
        value: {
          ...this.property[1],
          [prop]: value
        },
        formMode: this.formMode
      }
      this.$store.commit('formEditor/SET_PROPERTIES', obj)
      if (this.isBulk && this.formMode === 'builder')
        this.$store.dispatch('formEditor/setPropertyChildrens', obj)
    },
    checkDisabledInEditor() {
      if (this.isBulk && this.formMode === 'editor') return true
      return false
    },
    updateField(value, prop) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_VERSION_FIELD', {
              prop,
              value
            })

            this.$store.dispatch('formEditor/setFieldChildrens', {
              prop,
              value
            })
          } else {
            this.$store.commit('formEditor/SET_FIELD', {
              index: this.fieldSection.index,
              prop,
              value
            })

            this.$store.commit('formEditor/SET_VERSION_FIELD', {
              prop,
              value
            })
          }
        } else {
          // console.log('field index not found')
        }
      } else if (this.fieldSection) {
        this.$store.commit('formEditor/SET_FIELD', {
          index: this.fieldSection.index,
          prop,
          value
        })
      } else {
        console.log('section index not found')
      }
    },
    asrul() {
      console.log(this.name)
    }
  }
}
</script>
