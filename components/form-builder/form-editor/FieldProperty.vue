<template>
  <div v-if="property.length > 0">
    <field-text-editor
      v-if="property[0] === 'textEditor'"
      :property="property"
    ></field-text-editor>
    <field-validator
      v-else-if="property[0] === 'validator'"
      :property="property"
    ></field-validator>
    <field-input-time
      v-else-if="property[0] === 'inputTime' && isTimeInput"
      :property="property"
    ></field-input-time>
    <field-remarks
      v-else-if="property[0] === 'remarks'"
      :property="property"
    ></field-remarks>
    <field-help
      v-else-if="property[0] === 'help'"
      :property="property"
    ></field-help>
    <!-- <field-dragable
      v-else-if="property[0] === 'dragable'"
      :property="property"
    ></field-dragable> -->
    <field-autohide
      v-else-if="property[0] === 'autohide'"
      :property="property"
    ></field-autohide>
    <field-conversions
      v-else-if="property[0] === 'conversions'"
      :property="property"
    ></field-conversions>
    <field-unit
      v-else-if="property[0] === 'unit'"
      :property="property"
    ></field-unit>
    <field-randomize
      v-else-if="property[0] === 'randomize'"
      :property="property"
    ></field-randomize>
    <field-due-date
      v-else-if="property[0] === 'dueDate'"
      :property="property"
    ></field-due-date>
    <field-prop-multiple
      v-else-if="property[0] === 'multiple'"
      :property="property"
    ></field-prop-multiple>
  </div>
</template>
<script>
export default {
  props: {
    property: {
      type: Array,
      default: () => []
    },
    identifier: {
      type: String,
      default: ''
    }
  },
  computed: {
    isTimeInput() {
      const timeInput = [
        'time-picker',
        'range-time',
        'date-time-picker',
        'date-time-range'
      ]
      return timeInput.includes(this.identifier)
    }
  }
}
</script>
