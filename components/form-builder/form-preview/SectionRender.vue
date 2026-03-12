<template>
  <div>
    <div v-for="(section, index) in sections" :key="index" class="mt-1 mb-1">
      <b-row>
        <b-col cols="12">
          <h2 class="font-weight-bolder">
            {{ section.title }}
          </h2>
          <p class="text-subtitle-1 text-justify">
            {{ section.description }}
          </p>
        </b-col>
      </b-row>
      <b-row>
        <b-col
          v-for="field in section.fields"
          :key="field.id"
          :md="field.properties.decorator.columns || 12"
          class="p-0"
        >
          <field-render v-bind="field"></field-render>
        </b-col>
      </b-row>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    sections: {
      type: Array,
      default: () => []
    }
  }
}
</script>
