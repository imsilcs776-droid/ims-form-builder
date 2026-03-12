import { set } from 'vue'
import { v4 as uuidv4 } from 'uuid'

export const state = () => ({
  selectedField: null
})

export const getters = {
  fieldSectionIndex: state => {
    if (state.selectedField && state.selectedVersion > -1) {
      const section = state.form.versions[
        state.selectedVersion
      ].sections.reduce((carry, section, index) => {
        const fields = section.fields.map(field => field.id)
        if (fields.includes(state.selectedField)) {
          return {
            index,
            fields
          }
        }
        return carry
      }, null)
      return section
    } else {
      return null
    }
  },
  fieldVersion: state => {
    if (state.selectedField && state.selectedVersion > -1) {
      const field = state.form.versions[state.selectedVersion].fields.find(
        field => {
          return field.id === state.selectedField
        }
      )
      return field
    } else {
      return null
    }
  }
}

export const mutations = {
  SET_SELECTED_FIELD: (state, value) => {
    state.selectedField = value
  },
  SET_FIELD: (state, { index, value, prop }) => {
    const fieldIndex = state.form.versions[state.selectedVersion].sections[
      index
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1) {
      set(
        state.form.versions[state.selectedVersion].sections[index].fields[
          fieldIndex
        ],
        prop,
        value
      )
    }
  },
  SET_VERSION_FIELD: (state, { prop, value }) => {
    const fieldIndex = state.form.versions[
      state.selectedVersion
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1)
      set(
        state.form.versions[state.selectedVersion].fields[fieldIndex],
        prop,
        value
      )
  },
  UPDATE_FIELD_TYPE: (state, { index, prop, value }) => {
    const fieldIndex = state.form.versions[state.selectedVersion].sections[
      index
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1) {
      const field =
        state.form.versions[state.selectedVersion].sections[index].fields[
          fieldIndex
        ]
      set(
        state.form.versions[state.selectedVersion].sections[index].fields,
        fieldIndex,
        {
          ...field,
          ...value
        }
      )
    }
  },
  SET_DECORATOR: (state, { index, prop, value }) => {
    const fieldIndex = state.form.versions[state.selectedVersion].sections[
      index
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1)
      set(
        state.form.versions[state.selectedVersion].sections[index].fields[
          fieldIndex
        ].properties.decorator,
        prop,
        value
      )
  },
  SET_DECORATOR_VERSION_FIELD: (state, { prop, value }) => {
    const fieldIndex = state.form.versions[
      state.selectedVersion
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1)
      set(
        state.form.versions[state.selectedVersion].fields[fieldIndex].properties
          .decorator,
        prop,
        value
      )
  },
  SET_PROPERTIES_VERSION_FIELD: (state, { prop, value }) => {
    const fieldIndex = state.form.versions[
      state.selectedVersion
    ].fields.findIndex(field => field.id === state.selectedField)
    if (fieldIndex > -1)
      set(
        state.form.versions[state.selectedVersion].fields[fieldIndex]
          .properties,
        prop,
        value
      )
  },
  SET_IS_BULK_VERSION_FIELD: (state, { value, activeVersion, fieldId }) => {
    const versionIndex = state.form.versions.findIndex(version => {
      return version.id === activeVersion
    })
    const fieldIndex = state.form.versions[versionIndex].fields.findIndex(
      field => {
        return field.id === fieldId
      }
    )
    state.form.versions[versionIndex].fields[
      fieldIndex
    ].properties.isBulk = value
  },
  SET_PROPERTIES: (state, { index, prop, value, formMode }) => {
    const isBulk = state.form.versions[state.selectedVersion].is_bulk
    if (isBulk) {
      if (formMode === 'builder') {
        const fieldIndex = state.form.versions[
          state.selectedVersion
        ].fields.findIndex(field => field.id === state.selectedField)
        if (fieldIndex > -1) {
          set(
            state.form.versions[state.selectedVersion].fields[fieldIndex]
              .properties,
            prop,
            value
          )
        }
      } else {
        const fieldIndex = state.form.versions[
          state.selectedVersion
        ].fields.findIndex(field => field.id === state.selectedField)
        if (fieldIndex > -1) {
          set(
            state.form.versions[state.selectedVersion].fields[fieldIndex]
              .properties,
            prop,
            value
          )
        }

        const fieldSectionIndex = state.form.versions[
          state.selectedVersion
        ].sections[index].fields.findIndex(
          field => field.id === state.selectedField
        )
        if (fieldSectionIndex > -1) {
          set(
            state.form.versions[state.selectedVersion].sections[index].fields[
              fieldSectionIndex
            ].properties,
            prop,
            value
          )
        }
      }
    } else if (index) {
      const fieldIndex = state.form.versions[state.selectedVersion].sections[
        index
      ].fields.findIndex(field => field.id === state.selectedField)
      if (fieldIndex > -1) {
        set(
          state.form.versions[state.selectedVersion].sections[index].fields[
            fieldIndex
          ].properties,
          prop,
          value
        )
      }
    } else {
      const fieldIndex = state.form.versions[state.selectedVersion].sections[
        index
      ].fields.findIndex(field => field.id === state.selectedField)
      if (fieldIndex > -1) {
        set(
          state.form.versions[state.selectedVersion].sections[index].fields[
            fieldIndex
          ].properties,
          prop,
          value
        )
      }
    }
  },
  DUPLICATE_FORM_FIELD: (state, { index, id }) => {
    const duplicatedField = state.form.versions[state.selectedVersion].sections[
      index
    ].fields.find(field => field.id === id)
    if (duplicatedField) {
      state.form.versions[state.selectedVersion].sections[index].fields.push({
        ...JSON.parse(JSON.stringify(duplicatedField)),
        id: uuidv4().toUpperCase()
      })
    }
  },
  DUPLICATE_FORM_VERSION_FIELD: (state, id) => {
    const duplicatedField = state.form.versions[
      state.selectedVersion
    ].fields.find(field => field.id === id)
    if (duplicatedField) {
      state.form.versions[state.selectedVersion].fields.push({
        ...JSON.parse(JSON.stringify(duplicatedField)),
        id: uuidv4().toUpperCase()
      })
    }
  },
  DELETE_FORM_FIELD: (state, { index, id }) => {
    state.form.versions[state.selectedVersion].sections[
      index
    ].fields = state.form.versions[state.selectedVersion].sections[
      index
    ].fields.filter(field => field.id !== id)
  },
  DELETE_FORM_VERSION_FIELD: (state, { id }) => {
    state.form.versions[state.selectedVersion].fields = state.form.versions[
      state.selectedVersion
    ].fields.filter(field => field.id !== id && field.parent !== id)

    state.form.versions[state.selectedVersion].sections.forEach(section => {
      section.fields = section.fields.filter(
        field => field.id !== id && field.parent !== id
      )
    })
  }
}

export const actions = {
  setDecoratorChildrens({ commit, getters, state }, { prop, value }) {
    const childFields = getters.fields.filter(
      field => field.parent === state.selectedField
    )
    const parentField = getters.fields.find(
      field => field.id === state.selectedField
    )

    if (prop !== 'name' && prop !== 'label') {
      if (parentField) set(parentField.properties.decorator, prop, value)
      childFields.forEach(field => {
        set(field.properties.decorator, prop, value)
      })
    } else if (prop === 'label') {
      if (parentField) set(parentField.properties.decorator, prop, value)
      childFields.forEach(field => {
        const increment = field.name.split('_').pop()
        set(field.properties.decorator, prop, `${value} ${increment}`)
      })
    }
  },
  setPropertyChildrens({ commit, getters, state }, { prop, value }) {
    const childFields = getters.fields.filter(
      field =>
        field.parent === state.selectedField || field.id === state.selectedField
    )

    if (prop !== 'name' && prop !== 'label') {
      childFields.forEach(field => {
        set(field.properties, prop, value)
      })
    }
  },
  setFieldChildrens({ commit, getters, state }, { prop, value }) {
    const childFields = getters.fields.filter(
      field => field.parent === state.selectedField
    )
    const parentField = getters.fields.find(
      field => field.id === state.selectedField
    )

    if (parentField) set(parentField, prop, value)
    if (prop !== 'name') {
      childFields.forEach(field => {
        set(field, prop, value)
      })
    }
  }
}
