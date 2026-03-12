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
    <div v-if="property[1].enabled" class="pl-1">
      <!-- Temporary desabled -->
      <!-- <p class="mb-0 text-capitalize">
        <small>Image</small>
      </p>
      <b-form-group>
        <b-form-file
          v-model="file"
          placeholder="Choose a file or drop it here..."
          drop-placeholder="Drop file here..."
          accept="image/jpeg, image/png, image/svg+xml"
        />
      </b-form-group> -->
      <p class="mb-0 text-capitalize">
        <small>Description</small>
      </p>
      <b-form-group>
        <b-form-textarea
          v-model="description"
          placeholder="enter description"
          rows="3"
          :disabled="checkDisabledInEditor()"
        />
      </b-form-group>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    property: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      file: null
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
        this.update(value, 'enabled')
      }
    },
    description: {
      get() {
        return this.property[1].description
      },
      set(value) {
        this.update(value, 'description')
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
    update(value, prop) {
      const obj = {
        index: this.fieldSection?.index,
        prop: 'help',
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
    }
  }
}
</script>
