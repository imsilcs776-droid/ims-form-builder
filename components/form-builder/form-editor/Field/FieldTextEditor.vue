<template>
  <div v-if="property.length > 0">
    <div
      v-for="(text, textIndex) in Object.entries(property[1])"
      :key="`textEditor_${textIndex}`"
    >
      <div v-if="text[0] === 'size'">
        <p class="mb-0 text-capitalize">
          <small>Font {{ text[0] | camelToNormal }}</small>
        </p>
        <b-form-group>
          <b-form-input
            :value="text[1]"
            type="number"
            placeholder="Enter font size here.."
            debounce="500"
            :disabled="checkDisabledInEditor()"
            @update="value => updateTextEditor(value, text[0])"
          />
        </b-form-group>
      </div>
      <div v-else-if="text[0] === 'style'">
        <p class="mb-0 text-capitalize">
          <small>Font {{ text[0] | camelToNormal }}</small>
        </p>
        <b-form-group>
          <v-select
            :value="text[1]"
            dir="ltr"
            :options="styles"
            :disabled="checkDisabledInEditor()"
            @input="value => updateTextEditor(value, text[0])"
          />
        </b-form-group>
      </div>
      <div v-else-if="text[0] === 'align'">
        <p class="mb-0 text-capitalize">
          <small>{{ text[0] | camelToNormal }}</small>
        </p>
        <b-form-group>
          <v-select
            :value="text[1]"
            dir="ltr"
            :options="aligns"
            :disabled="checkDisabledInEditor()"
            @input="value => updateTextEditor(value, text[0])"
          />
        </b-form-group>
      </div>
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
      aligns: ['left', 'center', 'right'],
      styles: ['italic', 'bold']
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
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    updateTextEditor(value, prop) {
      const obj = {
        index: this.fieldSection?.index,
        prop: 'textEditor',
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
