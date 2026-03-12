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
    <div v-if="property[1].enabled" class="mb-2">
      <div style="width: 96px;">
        <p class="mb-0 text-capitalize">
          <small>Units</small>
        </p>
      </div>
      <div class="d-flex justify-content-between">
        <div class="flex-fill pr-1">
          <v-select
            v-model="units"
            :options="units"
            label="name"
            multiple
            :disabled="checkDisabledInEditor()"
          ></v-select>
        </div>
        <div>
          <b-button
            v-b-modal.modal-conversions
            v-b-tooltip.hover
            title="Add new conversions"
            variant="primary"
            class="btn-icon"
            :disabled="checkDisabledInEditor()"
          >
            <feather-icon icon="PlusIcon"></feather-icon>
          </b-button>
        </div>
      </div>
      <b-modal
        id="modal-conversions"
        title="Conversions"
        ok-title="Add"
        no-close-on-backdrop
        no-close-on-esc
        @cancel="resetItem"
        @ok="addItems"
      >
        <b-form-group label="Name">
          <b-form-input v-model="name" :disabled="checkDisabledInEditor()" />
        </b-form-group>
        <b-form-group label="Constant">
          <b-form-input
            v-model.number="constant"
            type="number"
            :disabled="checkDisabledInEditor()"
          />
        </b-form-group>
      </b-modal>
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
      items: [],
      name: '',
      constant: ''
    }
  },
  computed: {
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
    required: {
      get() {
        return this.property[1].required
      },
      set(value) {
        this.updateProperty(value, 'required')
      }
    },
    units: {
      get() {
        return this.property[1].units
      },
      set(value) {
        this.updateProperty(value, 'units')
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
        prop: 'conversions',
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
    addItems() {
      const deepCopy = JSON.parse(JSON.stringify(this.units))
      deepCopy.push({
        name: this.name,
        constant: this.constant
      })
      this.units = deepCopy
      this.resetItem()
    },
    resetItem() {
      this.name = ''
      this.constant = ''
    },
    checkDisabledInEditor() {
      if (this.isBulk && this.formMode === 'editor') return true
      return false
    }
  }
}
</script>
