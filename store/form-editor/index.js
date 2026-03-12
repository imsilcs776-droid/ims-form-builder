import { v4 as uuidv4 } from 'uuid'
import { set } from 'vue'
import * as field from './field'
import fieldTypes from './field-types'
import * as parameter from './parameter'
import * as unit from './unit'
import * as status from './status'
import * as formLog from './form-log'
import * as approveOrder from './approve-order'
import ToastificationContent from '~/components/form-builder/components/toastification/ToastificationContent.vue'
const initValue = () => ({
  form: {
    active_version: '',
    active_version_code: '',
    tags: [],
    categories: [],
    code: '',
    title: '',
    description: '',
    company: null,
    versions: []
  },
  version: {
    id: '',
    code: 'v1',
    draftable: false,
    stepMode: false,
    stepCounter: 0,
    conditions: [],
    attachments: [],
    sections: [],
    fields: [],
    is_bulk: false,
    bulk_number: null
  },
  section: {
    id: '',
    order: 0,
    title: 'New Section',
    description: 'description',
    attachments: [],
    fields: []
  },
  field: {
    id: '',
    name: 'New fields',
    datatype: '',
    versionId: '',
    typeId: '',
    properties: null,
    parameter: null,
    attachments: [],
    sectionOrder: [],
    order: 0,
    bulk_order: 0
  },
  category: {
    name: 'New category',
    description: '',
    isActive: true
  },
  tag: {
    name: 'New tag',
    description: '',
    isActive: true
  },
  conditions: {
    id: '',
    type: '',
    if: {
      id: '',
      order: 0,
      operator: '',
      value: '',
      name: ''
    },
    then: {
      id: '',
      order: 0,
      operator: ''
    },
    defaultVisibility: false,
    isEdit: true
  },
  submission: {
    id: 0,
    form: 0,
    data: {}
  }
})
export default {
  namespaced: true,
  state: () => ({
    ...field.state(),
    ...parameter.state(),
    ...unit.state(),
    ...status.state(),
    ...formLog.state(),
    ...approveOrder.state(),
    detailMode: 'form', // form, section, field
    formMode: 'builder', // builder, condition, group
    fields: fieldTypes,
    categories: [],
    tags: [],
    form: initValue().form,
    formId: null,
    tempForm: null,
    initForm: initValue().form,
    selectedSection: -1,
    selectedVersion: -1,
    selectedForm: null,
    loading: false,
    attachments: [],
    submission: initValue().submission,
    lastSubmissionNumber: 0,
    tempIsBulk: true,
    generatedFields: [],
    isUpload: false,
    uploadProgress: 0,
    maxBulk: 100,
    maxAttachment: 5
  }),
  getters: {
    ...field.getters,
    ...parameter.getters,
    ...unit.getters,
    ...status.getters,
    ...formLog.getters,
    ...approveOrder.getters,
    formId: state => {
      return state.formid
    },
    version: state =>
      state.selectedVersion > -1
        ? state.form.versions[state.selectedVersion]
        : null,
    sections: state =>
      state.selectedVersion > -1
        ? state.form.versions[state.selectedVersion].sections
        : [],
    conditions: state =>
      state.selectedVersion > -1
        ? state.form.versions[state.selectedVersion].conditions
        : [],
    section: (state, getters) =>
      state.selectedSection > -1 && getters.sections.length
        ? getters.sections[state.selectedSection]
        : null,
    fields: (_state, getters) => {
      return getters.sections.length
        ? getters.sections.reduce((carry, section) => {
            return [...carry, ...section.fields]
          }, [])
        : []
    },
    field: (state, getters) => {
      return state.selectedField
        ? getters.fields.find(_field => {
            return _field.id === state.selectedField
          })
        : null
    },
    versionField: (state, getters) => {
      return state.selectedField
        ? getters.versionFields.find(_field => {
            return _field.id === state.selectedField
          })
        : null
    },
    isFieldDuplicated: (state, getters) => {
      let sectionFields = []
      let versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            sectionFields.push(field.name)
          })
        })
        getters.version.fields.forEach(field => {
          versionFields.push(field.name)
        })
        sectionFields = sectionFields.filter(
          (item, index) =>
            sectionFields.indexOf(item) !== index && item.name !== ''
        )
        versionFields = versionFields.filter(
          (item, index) =>
            versionFields.indexOf(item) !== index && item.name !== ''
        )
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isFieldLabelDuplicated: (state, getters) => {
      let sectionFields = []
      let versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            sectionFields.push(
              field?.properties?.decorator?.label.toLowerCase().trim()
            )
          })
        })
        getters.version.fields.forEach(field => {
          versionFields.push(
            field?.properties?.decorator?.label.toLowerCase().trim()
          )
        })
        sectionFields = sectionFields.filter(
          (item, index) =>
            sectionFields.indexOf(item) !== index &&
            item.properties?.decorator?.label.toLowerCase().trim() !== ''
        )
        versionFields = versionFields.filter(
          (item, index) =>
            versionFields.indexOf(item) !== index &&
            item.properties?.decorator?.label.toLowerCase().trim() !== ''
        )
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isFieldNameEmpty: (state, getters) => {
      const sectionFields = []
      const versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            if (field.name === null || field.name === '') {
              sectionFields.push(field.name)
            }
          })
        })
        getters.version.fields.forEach(field => {
          if (field.name === null || field.name === '') {
            versionFields.push(field.name)
          }
        })
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isFieldLabelEmpty: (state, getters) => {
      const sectionFields = []
      const versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            if (
              field?.properties?.decorator?.label === null ||
              field?.properties?.decorator?.label === ''
            ) {
              sectionFields.push(field?.properties?.decorator?.label)
            }
          })
        })
        getters.version.fields.forEach(field => {
          if (
            field?.properties?.decorator?.label === null ||
            field?.properties?.decorator?.label === ''
          ) {
            versionFields.push(field?.properties?.decorator?.label)
          }
        })
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isCurrentFieldNameExist: (state, getters) => (currentName, fieldId) => {
      const sectionFields = []
      const versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            if (
              field.name &&
              field.name === currentName &&
              field.id !== fieldId
            ) {
              sectionFields.push(field.name)
            }
          })
        })
        getters.version.fields.forEach(field => {
          if (
            field.name &&
            field.name === currentName &&
            field.id !== fieldId
          ) {
            versionFields.push(field.name)
          }
        })
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isCurrentFieldLabelExist: (state, getters) => (currentField, fieldId) => {
      const sectionFields = []
      const versionFields = []
      if (getters.version) {
        getters.version.sections.forEach(section => {
          section.fields.forEach(field => {
            if (
              field?.properties?.decorator?.label &&
              field?.properties?.decorator?.label.toLowerCase().trim() ===
                currentField.toLowerCase().trim() &&
              field.id !== fieldId
            ) {
              sectionFields.push(field?.properties?.decorator?.label)
            }
          })
        })
        getters.version.fields.forEach(field => {
          if (
            field?.properties?.decorator?.label &&
            field?.properties?.decorator?.label.toLowerCase().trim() ===
              currentField.toLowerCase().trim() &&
            field.id !== fieldId
          ) {
            versionFields.push(field?.properties?.decorator?.label)
          }
        })
      }
      return sectionFields.length > 0 || versionFields.length > 0
    },
    isFormHasChanges: state => {
      return JSON.stringify(state.form) !== JSON.stringify(state.tempForm)
    },
    versionFields: state =>
      state.selectedVersion > -1
        ? state.form.versions[state.selectedVersion].fields
        : []
  },
  mutations: {
    ...field.mutations,
    ...parameter.mutations,
    ...unit.mutations,
    ...status.mutations,
    ...formLog.mutations,
    ...approveOrder.mutations,
    SET_DETAIL_MODE: (state, value) => {
      state.detailMode = value
    },
    SET_FORM_MODE: (state, value) => {
      state.formMode = value
    },
    SET_FIELDS: (state, value) => {
      state.fields = value || []
    },
    ADD_CATEGORIES: (state, value) => {
      state.categories.push({
        ...initValue().category,
        ...value
      })
    },
    ADD_TAGS: (state, value) => {
      state.tags = value
    },
    SET_CATEGORIES: (state, value) => {
      state.categories = value || []
    },
    SET_TAGS: (state, value) => {
      state.tags = value || []
    },
    SET_FORM_ID: (state, value) => {
      set(state, 'formId', value)
    },
    SET_FORM: (state, value) => {
      set(state, 'form', value)
    },
    SET_TEMP_FORM: (state, value) => {
      set(state, 'tempForm', value)
    },
    SET_INIT_FORM: (state, value) => {
      set(state, 'initForm', value)
    },
    SET_FORM_FIELDS: (state, fields) => {
      state.form.fields = fields
    },
    NEW_FORM: state => {
      const version = {
        ...initValue().version,
        id: uuidv4()
      }
      version.is_bulk = state.tempIsBulk
      state.form.versions.push(version)
    },
    RESET_FORM: state => {
      state.selectedVersion = -1
      state.selectedSection = -1
      state.form = initValue().form
    },
    SET_SECTION_FIELDS: (state, { value, index }) => {
      const selectedVersion = state.selectedVersion
      if (selectedVersion > -1) {
        state.form.versions[selectedVersion].sections[index].fields = value
      }
    },
    SET_VERSION_FIELDS: (state, { value }) => {
      const selectedVersion = state.selectedVersion
      if (selectedVersion > -1) {
        state.form.versions[selectedVersion].fields = value
      }
    },
    ADD_SECTIONS: (state, index) => {
      const selectedVersion = state.selectedVersion
      if (selectedVersion > -1) {
        state.form.versions[selectedVersion].sections.splice(index, 0, {
          ...initValue().section,
          id: uuidv4()
        })
      }
    },
    DUPLICATE_SECTION: (state, id) => {
      const selectedVersion = state.selectedVersion
      const duplicateSection = state.form.versions[
        selectedVersion
      ].sections.find(section => section.id === id)
      if (duplicateSection) {
        const selectedSection = JSON.parse(JSON.stringify(duplicateSection))
        state.form.versions[selectedVersion].sections.push({
          ...selectedSection,
          id: uuidv4(),
          fields: selectedSection.fields.map(_field => ({
            ..._field,
            id: uuidv4().toUpperCase()
          }))
        })
      }
    },
    DELETE_SECTION: (state, id) => {
      state.form.versions[state.selectedVersion].sections = state.form.versions[
        state.selectedVersion
      ].sections.filter(section => section.id !== id)
    },
    SET_SELECTED_SECTION: (state, value) => {
      state.selectedSection = value
    },
    SET_SECTION_ORDER: state => {
      state.form.versions = state.form.versions.map(version => ({
        ...version,
        sections: version.sections.map((section, index) => ({
          ...section,
          order: index + 1
        }))
      }))
    },
    SET_CODE: (state, value) => {
      state.form.code = value
    },
    SET_VERSION: (state, value) => {
      if (state.selectedVersion > -1)
        state.form.versions.splice(state.selectedVersion, 1, value)
    },
    SET_IS_BULK: (state, value) => {
      state.tempIsBulk = value
    },
    SET_SELECTED_VERSION: (state, index) => {
      state.selectedVersion = index
      if (index > -1) {
        state.form.active_version = state.form.versions[index].id
        state.form.active_version_code = state.form.versions[index].code
      } else if (index === -1) {
        state.form.active_version = ''
        state.form.active_version_code = ''
      }
    },
    ADD_VERSION: (state, version) => {
      state.form.versions.push(version)
    },
    SET_FORM_TAGS: (state, value) => {
      state.form.tags = value
    },
    SET_FORM_CATEGORIES: (state, value) => {
      state.form.categories = value
    },
    SET_FORM_CATEGORY: (state, value) => {
      state.form.category = value
    },
    SET_TITLE: (state, value) => {
      state.form.title = value
    },
    SET_DESCRIPTION: (state, value) => {
      state.form.description = value
    },
    SET_ATTACHMENTS_VERSION: (state, value) => {
      state.form.versions[state.selectedVersion].attachments.push({
        directus_files_id: value
      })
    },
    SET_ATTACHMENTS_SECTION: (state, value) => {
      state.form.versions[state.selectedVersion].sections[
        state.selectedSection
      ].attachments.push({
        directus_files_id: value
      })
    },
    UPDATE_SECTION: (state, value) => {
      const selectedVersion = state.selectedVersion
      if (state.selectedSection > -1 && selectedVersion > -1) {
        state.form.versions[selectedVersion].sections.splice(
          state.selectedSection,
          1,
          value
        )
      }
    },
    SET_LOADING: (state, value) => {
      state.loading = value
    },
    ADD_CONDITION: state => {
      const condition = initValue().conditions
      condition.id = uuidv4()
      state.form.versions[state.selectedVersion].conditions.push(condition)
    },
    DELETE_CONDITION: (state, conditionId) => {
      state.form.versions[
        state.selectedVersion
      ].conditions = state.form.versions[
        state.selectedVersion
      ].conditions.filter(condition => condition.id !== conditionId)
    },
    // DELETE_CONDITION: (state, index) => {
    //   state.form.versions[
    //     state.selectedVersion
    //   ].conditions = state.form.versions[
    //     state.selectedVersion
    //   ].conditions.filter((_item, itemIndex) => itemIndex !== index)
    // },
    DELETE_ATTACHMENT_VERSION: (state, value) => {
      state.form.versions[
        state.selectedVersion
      ].attachments = state.form.versions[
        state.selectedVersion
      ].attachments.filter(attch => attch.directus_files_id.id !== value)
    },
    DELETE_ATTACHMENT_SECTION: (state, value) => {
      state.form.versions[state.selectedVersion].sections[
        state.selectedSection
      ].attachments = state.form.versions[state.selectedVersion].sections[
        state.selectedSection
      ].attachments.filter(attch => attch.directus_files_id.id !== value)
    },
    DUPLICATE_CONDITION: (state, value) => {
      const condition = value
      condition.id = uuidv4()
      state.form.versions[state.selectedVersion].conditions.push(condition)
    },
    UPDATE_CONDITION: (state, { value, index }) => {
      state.form.versions[state.selectedVersion].conditions.splice(
        index,
        1,
        value
      )
    },
    UPDATE_SPECIFIC_CONDITION: (state, { id, value }) => {
      const index = state.form.versions[
        state.selectedVersion
      ].conditions.findIndex(condition => condition.id === id)
      state.form.versions[state.selectedVersion].conditions[index] = value
    },
    SET_ATTACHMENTS: (state, value) => {
      state.attachments = value
    },
    SET_SUBMISSION: (state, value) => {
      state.submission = value
    },
    DELETE_FIELD_FROM_CONDITIONS: (state, value) => {
      state.form.versions[
        state.selectedVersion
      ].conditions = state.form.versions[
        state.selectedVersion
      ].conditions.filter(
        condition => condition.if?.id !== value && condition.then?.id !== value
      )
    }
  },
  actions: {
    ...field.actions,
    ...parameter.actions,
    ...unit.actions,
    ...status.actions,
    ...formLog.actions,
    ...approveOrder.actions,
    async getFields({ commit }) {
      const fields = await this.$axios.$get('/items/field_types')
      commit('SET_FIELDS', fields?.data || fields)
      return fields
    },
    async getTags({ commit }) {
      const tags = await this.$axios.$get('/items/tags')
      commit('SET_TAGS', tags?.data || tags)
      return tags
    },
    async getCategories({ commit }) {
      const categories = await this.$axios.$get('/items/form_categories')
      commit('SET_CATEGORIES', categories?.data || categories)
      return categories
    },
    async saveForm({ state, commit }, isEmbed) {
      try {
        commit('SET_LOADING', true)
        commit('SET_SECTION_ORDER')
        const payload = state.form
        const date = new Date()
        const day = date.getDate().toLocaleString('en-US', {
          minimumIntegerDigits: 2,
          useGrouping: false
        })
        const month = (date.getMonth() + 1).toLocaleString('en-US', {
          minimumIntegerDigits: 2,
          useGrouping: false
        })
        const year = String(date.getFullYear()).slice(-2)
        const hour = date.getHours().toLocaleString('en-US', {
          minimumIntegerDigits: 2,
          useGrouping: false
        })
        const minute = date.getMinutes().toLocaleString('en-US', {
          minimumIntegerDigits: 2,
          useGrouping: false
        })
        const second = date.getSeconds().toLocaleString('en-US', {
          minimumIntegerDigits: 2,
          useGrouping: false
        })
        const formatedDate = `${year}${month}${day}${hour}${minute}${second}`
        payload.company = this.$auth.user.company?.id
        payload.code = `${payload.title
          .toLowerCase()
          .replace(/[^a-zA-Z0-9]/g, '_')}_${formatedDate}`
        payload.versions = state.form.versions.map(version => {
          version.fields
            .filter(
              field =>
                field.is_duplicate === false ||
                field.is_duplicate === null ||
                field.is_duplicate === undefined
            )
            .map((field, idxVersionField) => {
              field.bulk_order = Number(idxVersionField + 1)
              return field
            })
          version.sections.map((section, idxSection) => {
            section.order = Number(idxSection + 1)
            section.fields.map((field, idxField) => {
              field.order = Number(idxField + 1)
              return field
            })
            return section
          })
          return version
        })
        await this.$axios
          .$post('/items/forms', payload)
          .then(res => {
            this.$toast.success(
              {
                component: ToastificationContent,
                props: {
                  title: 'Success',
                  icon: 'CheckIcon',
                  variant: 'success',
                  text: 'Form created'
                }
              },
              {
                position: 'top-right'
              }
            )
            commit('SET_FORM_ID', res.data.id)
            commit('SET_LOADING', false)
            // Tambah kondisi ketika type form bulk
            const activeVersion = payload.versions.find(version => {
              return version.id === payload.active_version
            })
            let url = activeVersion.is_bulk
              ? `/form/editor/bulk/${res.data.id}`
              : `/form/editor/${res.data.id}`
            // if (this.embedMode) url = `/form/editor/${data.id}?mode=embed`
            if (this.embedMode) url = url + '?mode=embed'
            this.$router.push(url)
          })
          .catch(({ response: errors }) => {
            const listErrors = errors?.data?.errors ?? []
            listErrors.forEach(err => {
              this.$toast.error(
                {
                  component: ToastificationContent,
                  props: {
                    title: 'Error',
                    icon: 'XCircleIcon',
                    variant: 'danger',
                    text: err.message
                  }
                },
                {
                  position: 'top-right'
                }
              )
            })
            commit('SET_LOADING', false)
          })
      } catch (error) {
        commit('SET_LOADING', false)
        this.$toast.error(
          {
            component: ToastificationContent,
            props: {
              title: 'Error',
              icon: 'XCircleIcon',
              variant: 'danger',
              text: error?.message ?? error
            }
          },
          {
            position: 'top-right'
          }
        )
      }
    },
    async updateForm({ state, commit, dispatch }, id) {
      commit('SET_LOADING', true)
      commit('SET_SECTION_ORDER')
      const listMessages = []
      try {
        const payload = state.form
        payload.versions = state.form.versions.map(version => {
          version.fields
            .filter(
              field =>
                field.is_duplicate === false ||
                field.is_duplicate === null ||
                field.is_duplicate === undefined
            )
            .map((field, idxVersionField) => {
              field.bulk_order = Number(idxVersionField + 1)
              return field
            })
          version.sections.map((section, idxSection) => {
            section.order = Number(idxSection + 1)
            section.fields.map((field, idxField) => {
              field.order = Number(idxField + 1)
              return field
            })
            return section
          })
          return version
        })
        await this.$axios
          .$patch(`/items/forms/${id}`, payload)
          .then(res => {
            this.$toast.success(
              {
                component: ToastificationContent,
                props: {
                  title: 'Success',
                  icon: 'CheckIcon',
                  variant: 'success',
                  text: 'Successfully edit form'
                }
              },
              {
                position: 'top-right'
              }
            )
            commit('SET_FORM_ID', id)
            commit('SET_LOADING', false)
            dispatch('getFormDetail', id)
          })
          .catch(({ response }) => {
            const listErrors = response?.data?.errors ?? []
            listErrors.forEach(err => {
              listMessages.push(err.message)
              this.$toast.error(
                {
                  component: ToastificationContent,
                  props: {
                    title: 'Error',
                    icon: 'XCircleIcon',
                    variant: 'danger',
                    text: err.message
                  }
                },
                {
                  position: 'top-right'
                }
              )
            })
            commit('SET_LOADING', false)
            return Promise.reject(listMessages)
          })
      } catch (error) {
        commit('SET_LOADING', false)
        return error?.message ?? error
      }
    },
    async getSubmissionDetail({ commit }, id) {
      commit('SET_LOADING', true)
      await this.$axios.$get(`/items/submissions/${id}`).then(res => {
        // console.log('res', JSON.stringify(res))
      })
    },
    async getFormDetail({ commit }, id) {
      commit('SET_LOADING', true)
      const { data } = await this.$axios
        .$get(
          `/items/forms/${id}?` +
            'fields=*,' +
            'tags.*,' +
            'versions.*,' +
            'versions.attachments.*.*,' +
            'versions.fields.*,' +
            'versions.sections.*,' +
            'versions.sections.fields.*,' +
            'versions.sections.attachments.*.*,' +
            'category.*'
        )
        .catch(({ response }) => {
          const listErrors = response?.data?.errors ?? []
          listErrors.forEach(err => {
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
        })
      const formDetail = data
      formDetail.versions = data.versions.map(version => {
        const orderedSections = version.sections.sort((before, after) => {
          return before.order - after.order
        })
        version.sections = orderedSections
        version.sections.map(section => {
          const orderedFields = section.fields.sort((before, after) => {
            return before.order - after.order
          })
          section.fields = orderedFields
          return section
        })
        version.fields = version.fields.sort((a, b) =>
          a.bulk_order > b.bulk_order ? 1 : -1
        )
        return version
      })
      commit('SET_FORM_ID', id)
      commit('SET_FORM', formDetail)
      commit('SET_TEMP_FORM', JSON.parse(JSON.stringify(formDetail)))
      commit('SET_INIT_FORM', JSON.parse(JSON.stringify(formDetail)))
      commit('SET_LOADING', false)
    },
    async submitNewSubmission({ commit, dispatch }, payload) {
      commit('SET_LOADING', true)
      try {
        const listMessages = []
        const options = {
          method: payload.method,
          data: payload.body,
          url: payload.urlPost
        }
        const { data: submissions } = await this.$axios(options)
          .then(({ data }) => {
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Success',
                  icon: 'XCircleIcon',
                  variant: 'success',
                  text: data.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
          .catch(({ response }) => {
            const listErrors = response?.data?.errors ?? []
            listErrors.forEach(err => {
              listMessages.push(err.message)
              this.$toast.error(
                {
                  component: ToastificationContent,
                  props: {
                    title: 'Error',
                    icon: 'XCircleIcon',
                    variant: 'danger',
                    text: err.message
                  }
                },
                {
                  position: 'top-right'
                }
              )
            })
          })

        const [status] = await dispatch(
          'formEditor/getDataStatuses',
          { code: 'WAITN' },
          { root: true }
        ).catch(({ response }) => {
          const listErrors = response?.data?.errors ?? []
          listErrors.forEach(err => {
            listMessages.push(err.message)
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
        })

        const [approveOrders] = await dispatch(
          'formEditor/getDataApproveOrders',
          { activity: submissions.activity, userId: this.$auth.user.id },
          { root: true }
        ).catch(({ response }) => {
          const listErrors = response?.data?.errors ?? []
          listErrors.forEach(err => {
            listMessages.push(err.message)
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
        })

        await dispatch(
          'formEditor/setFormLog',
          [
            {
              status: status.id,
              activity: submissions.activity,
              business: submissions.business,
              company: submissions.company,
              form: submissions.form,
              plant: submissions.plant,
              submission: submissions.id,
              submission_number: submissions.submission_number,
              approve_order: approveOrders.id
            }
          ],
          { root: true }
        ).catch(({ response }) => {
          const listErrors = response?.data?.errors ?? []
          listErrors.forEach(err => {
            listMessages.push(err.message)
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
        })

        commit('SET_LOADING', false)
        commit('SET_SUBMISSION', payload.body)

        this.$toast.success(
          {
            component: ToastificationContent,
            props: {
              title: 'Success',
              icon: 'CheckIcon',
              variant: 'success',
              text: 'Form Submitted!'
            }
          },
          {
            position: 'top-right'
          }
        )
      } catch (error) {
        commit('SET_LOADING', false)
        console.log(error)
        return error
      }
    },
    async addCategory({ commit }, body) {
      await this.$axios
        .$post('/items/form_categories', body)
        .then(res => {
          this.$toast.success(
            {
              component: ToastificationContent,
              props: {
                title: 'Success',
                icon: 'CheckIcon',
                variant: 'success',
                text: 'Form Categories Created!'
              }
            },
            {
              position: 'top-right'
            }
          )
          commit('ADD_CATEGORIES', body)
          commit('SET_LOADING', false)
        })
        .catch(({ response: errors }) => {
          const listErrors = errors?.data?.errors ?? []
          listErrors.forEach(err => {
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
          commit('SET_LOADING', false)
        })
    },
    async getLastSubmission({ state }, id) {
      const { data } = await this.$axios
        .$get(`/submissions/last?form_id=${id}`)
        .catch(({ response }) => {
          const listErrors = response?.data?.errors ?? []
          listErrors.forEach(err => {
            this.$toast.error(
              {
                component: ToastificationContent,
                props: {
                  title: 'Error',
                  icon: 'XCircleIcon',
                  variant: 'danger',
                  text: err.message
                }
              },
              {
                position: 'top-right'
              }
            )
          })
        })
      state.lastSubmissionNumber = data?.submission_number ?? 0
    },
    createNewVersion({ state, commit }) {
      commit('SET_LOADING', true)
      try {
        const currentVersion = state.form.versions[state.selectedVersion]
        const versionCode = currentVersion.code
        const newVersionCode = `v${parseInt(
          versionCode.substring(1, versionCode.length)
        ) + 1}`
        const activeVersionId = uuidv4()
        const newVersion = {
          ...currentVersion,
          id: activeVersionId,
          code: newVersionCode,
          sections: currentVersion.sections.map(section => ({
            ...section,
            id: uuidv4(),
            fields: section.fields.map(field => ({
              ...field,
              id: uuidv4().toUpperCase()
            }))
          }))
        }

        commit('ADD_VERSION', newVersion)

        const selectedVersion = state.form.versions.findIndex(
          version => version.code === newVersionCode
        )

        state.form.active_version = activeVersionId
        state.form.active_version_code = newVersionCode
        state.selectedVersion = selectedVersion

        this.$toast.success(
          {
            component: ToastificationContent,
            props: {
              title: 'Success',
              icon: 'CheckIcon',
              variant: 'success',
              text: 'Successfully create new version'
            }
          },
          {
            position: 'top-right'
          }
        )

        commit('SET_LOADING', false)
      } catch (error) {
        console.log(error)
        commit('SET_LOADING', false)
        return error
      }
    },
    handleBulkFields({ state, commit }) {
      commit('SET_LOADING', true)

      let isBulk = false
      let bulkNumber = null

      let fields = state.form.versions[state.selectedVersion]?.fields ?? []
      let sections = state.form.versions[state.selectedVersion]?.sections ?? []

      if (state.selectedVersion > -1) {
        isBulk = state.form.versions[state.selectedVersion].is_bulk
        bulkNumber = state.form.versions[state.selectedVersion].bulk_number
      }

      let success = true

      if (isBulk && bulkNumber) {
        const bulkFields = fields.filter(field => !field.is_duplicate)
        const activeBulkFields = bulkFields.filter(bk => bk.properties?.isBulk)

        if (activeBulkFields.length > 0) {
          bulkFields.forEach(bulkField => {
            if (bulkField?.properties?.isBulk === true) {
              const childFields = fields.filter(
                cf => cf.parent === bulkField.id
              )
              childFields.forEach((childField, i) => {
                const fieldIdx = fields.findIndex(
                  fl => fl?.id === childField?.id
                )
                if (fieldIdx > -1) {
                  if (fields[fieldIdx].name !== `${bulkField.name}_${i + 1}`) {
                    fields[fieldIdx].name = `${bulkField.name}_${i + 1}`
                  }
                }
              })
              if (childFields.length > bulkNumber - 1) {
                // * TODO: Ganti Pake Slice & Indexnya ga di pake ganti pake random aja
                for (let i = childFields.length; i > bulkNumber - 1; i--) {
                  const fieldIdx = fields.findIndex(
                    field => field.name === `${bulkField.name}_${i}`
                  )
                  if (fieldIdx > -1) {
                    fields.splice(fieldIdx, 1)
                    sections = sections.map(section => {
                      return {
                        ...section,
                        fields: section.fields.filter(
                          field => field.name !== `${bulkField.name}_${i}`
                        )
                      }
                    })
                  }
                }
              } else {
                // * TODO: Buat Array Random terus di foreach
                for (let i = childFields.length + 1; i <= bulkNumber - 1; i++) {
                  fields.push({
                    ...bulkField,
                    id: uuidv4(),
                    name: `${bulkField.name}_${i}`,
                    properties: {
                      ...bulkField?.properties,
                      decorator: {
                        ...bulkField?.properties?.decorator,
                        label: `${bulkField?.properties?.decorator?.label} ${i}`
                      }
                    },
                    is_duplicate: true,
                    childrens: [],
                    parent: bulkField.id
                  })
                }
              }
            } else {
              fields = fields.filter(field => field.parent !== bulkField.id)
              sections = sections.map(section => {
                return {
                  ...section,
                  fields: section.fields.filter(
                    field => field.parent !== bulkField.id
                  )
                }
              })
            }
          })
        } else {
          success = false
        }

        state.form.versions[state.selectedVersion].fields = fields
        state.form.versions[state.selectedVersion].sections = sections
      } else {
        success = false
      }

      commit('SET_LOADING', false)
      return success
    },
    async doUploadFile(
      { state },
      {
        file,
        endpoint = '',
        isReturn = true,
        propErr = 'errFile',
        maxSize = 1000000,
        field = 'file'
      }
    ) {
      if (file) {
        if (file.size > maxSize) {
          const maxSizeMessage = maxSize / 1000000
          this[
            propErr
          ] = `File size should be less than ${maxSizeMessage.toString()} MB`
          this.$toast.error(
            {
              component: ToastificationContent,
              props: {
                title: 'Error',
                icon: 'XCircleIcon',
                variant: 'danger',
                text: this[propErr]
              }
            },
            {
              position: 'top-right'
            }
          )
        } else {
          state.isUpload = true
          const formData = new FormData()
          formData.append(field, file)
          const config = {
            headers: {
              'content-type': 'multipart/form-data'
            },
            onUploadProgress(progressEvent) {
              state.uploadProgress = parseInt(
                Math.round((progressEvent.loaded * 100) / progressEvent.total)
              )
            }
          }
          const data = await this.$axios
            .post(endpoint, formData, config)
            .then(res => {
              state.isUpload = false
              state.uploadProgress = 0
              if (isReturn) {
                return res.data
              }
            })
            .catch(({ res: { data } }) => {
              state.isUpload = false
              state.uploadProgress = 0
              this.$toast.error(
                {
                  component: ToastificationContent,
                  props: {
                    title: 'Error',
                    icon: 'XCircleIcon',
                    variant: 'danger',
                    text: data
                  }
                },
                {
                  position: 'top-right'
                }
              )
            })
          if (isReturn) {
            return data
          }
        }
      }
    },
    async doDeleteRelationVersionFile({ dispatch }, { id, fileId }) {
      await this.$axios
        .delete('/items/form_versions_files', { data: [id] })
        .then(res => {
          dispatch('doDeleteVersionFile', { fileId, relationId: id })
        })
    },
    async doDeleteRelationSectionFile({ dispatch }, { id, fileId }) {
      await this.$axios
        .delete('/items/form_sections_files', { data: [id] })
        .then(res => {
          dispatch('doDeleteSectionFile', { fileId, relationId: id })
        })
    },
    async doDeleteVersionFile({ commit }, { fileId }) {
      await this.$axios.delete('/files', { data: [fileId] }).then(res => {
        commit('DELETE_ATTACHMENT_VERSION', fileId)
        this.$toast.error(
          {
            component: ToastificationContent,
            props: {
              title: 'Success',
              icon: 'CheckIcon',
              variant: 'success',
              text: 'File deleted'
            }
          },
          {
            position: 'top-right'
          }
        )
      })
    },
    async doDeleteSectionFile({ commit }, { fileId }) {
      await this.$axios.delete('/files', { data: [fileId] }).then(res => {
        commit('DELETE_ATTACHMENT_SECTION', fileId)
        this.$toast.error(
          {
            component: ToastificationContent,
            props: {
              title: 'Success',
              icon: 'CheckIcon',
              variant: 'success',
              text: 'File deleted'
            }
          },
          {
            position: 'top-right'
          }
        )
      })
    }
  }
}
