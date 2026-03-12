import { v4 as uuidv4 } from 'uuid'
import ToastificationContent from '~/components/form-builder/components/toastification/ToastificationContent.vue'

const setErrorPromise = error => {
  const { success, message } = error
  console.warn(error)

  return {
    success,
    message
  }
}

export default {
  namespaced: true,
  state: () => ({
    forms: [],
    flows: [],
    createForm: false,
    loading: false,
    currentPage: 1,
    totalPage: 1,
    count: 1,
    limit: 8,
    search: '',
    tableLoading: false
  }),
  getters: {},
  mutations: {
    // mutations for forms
    SET_CREATE_FORM: (state, value) => {
      state.createForm = value
    },
    SET_FORMS: (state, value) => {
      state.forms = value || []
    },
    ADD_FORM: (state, data) => {
      state.forms.push(data)
    },
    DELETE_FORM: (state, id) => {
      state.forms = state.forms.filter(form => form.id !== id)
    },
    // mutations for flows
    SET_FLOWS: (state, value) => {
      state.flows = value || []
    },
    DELETE_FLOW: (state, id) => {
      state.flows = state.flows.filter(flow => flow.id !== id)
    },
    ADD_FLOW: (state, data) => {
      state.flows.push(data)
    },
    SET_LOADING: (state, value) => {
      state.loading = value
    },
    INCREMENT_CURRENT_PAGE: state => {
      state.currentPage += 1
    },
    SET_CURRENT_PAGE: (state, value) => {
      state.currentPage = value
    },
    SET_SEARCH: (state, value) => {
      state.search = value
    },
    SET_TABLE_LOADING: (state, value) => {
      state.tableLoading = value
    }
  },
  actions: {
    // actions for forms
    async getForms({ state, commit }, customParam) {
      const param = {
        fields: '*.*',
        sort: '-created_at',
        limit: 8,
        offset: 1,
        page: state.currentPage,
        meta: 'count,total_page,current_page,limit',
        filter: {
          _and: [
            {
              company: {
                _eq: this.$auth.user.company?.id
              }
            }
          ]
        }
      }

      if (state.search && state.search !== '') {
        param.filter = {
          _or: [
            {
              tags: { _contains: state.search }
            },
            {
              title: { _contains: state.search }
            },
            {
              category: {
                name: {
                  _contains: state.search
                }
              }
            }
          ],
          _and: [
            {
              company: {
                _eq: this.$auth.user.company?.id
              }
            }
          ]
        }
      }

      const forms = await this.$axios
        .$get('/items/forms', { params: param })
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

      const { total_page: totalPage, count, limit } = forms.meta

      state.totalPage = totalPage
      state.count = count
      state.limit = limit

      state.forms = forms?.data

      return forms
    },
    deleteForm({ commit }, id) {
      return this.$axios
        .$delete(`/items/forms/${id}`)
        .then(() => {
          commit('DELETE_FORM', id)
          return true
        })
        .catch(err => {
          console.warn(err)
          throw err
        })
    },
    async duplicateForm({ commit }, id) {
      const { data } = await this.$axios
        .$get(
          `/items/forms/${id}?` +
            'fields=*,' +
            'tags.*,' +
            'versions.*,' +
            'versions.attachments.*,' +
            'versions.fields.*,' +
            'versions.sections.*,' +
            'versions.sections.fields.*,' +
            'versions.sections.attachments.*,' +
            'category.*`'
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
      if (data) {
        const currentActiveVersion = data.versions.findIndex(
          version => version.id === data.active_version
        )

        const { data: forms } = await this.$axios.$get('/items/forms')

        let isCodeFormExist = true
        let index = 1
        let title = data.title
        let code = data.code

        do {
          const findForm = forms.find(
            form =>
              form.code === `${data.code}_${index}` &&
              form.title === `${data.title} ${index}`
          )
          if (!findForm) {
            isCodeFormExist = false
            title = `${data.title} ${index}`
            code = `${data.code}_${index}`
          } else {
            index++
          }
        } while (isCodeFormExist === true)

        const mapFieldId = {}
        const attachmentIdMap = {}

        let duplicatedData = {
          ...data,
          title,
          code,
          id: undefined,
          versions: data.versions.map(version => ({
            ...version,
            id: uuidv4(),
            fields: version.fields.map(field => {
              const newFieldId = uuidv4()
              mapFieldId[field.id] = newFieldId
              return field
            }),
            attachments: version.attachments.map(attachment => {
              attachmentIdMap[attachment.directus_files_id] = null
              return attachment
            })
          }))
        }

        duplicatedData = {
          ...duplicatedData,
          versions: duplicatedData.versions.map(version => ({
            ...version,
            sections: version.sections.map(section => ({
              ...section,
              id: uuidv4(),
              fields: section.fields.map(field => {
                delete field.childrens
                return {
                  ...field,
                  id: version.is_bulk ? mapFieldId[field.id] : uuidv4(),
                  parent: field.parent ? mapFieldId[field.parent] : null
                }
              }),
              attachments: section.attachments.map(attachment => {
                attachmentIdMap[attachment.directus_files_id] = null
                return attachment
              })
            })),
            fields: version.fields.map(field => {
              delete field.childrens
              return {
                ...field,
                id: version.is_bulk ? mapFieldId[field.id] : uuidv4(),
                parent: field.parent ? mapFieldId[field.parent] : null
              }
            })
          }))
        }

        const attachmentIds = Object.keys(attachmentIdMap)

        const { data: newAttachmentIds } = await this.$axios.$post(
          '/duplicate-files',
          attachmentIds.map(attachmentId => ({ id: attachmentId }))
        )

        attachmentIds.forEach((attachmentId, i) => {
          attachmentIdMap[attachmentId] = newAttachmentIds[i]
        })

        duplicatedData = {
          ...duplicatedData,
          versions: duplicatedData.versions.map(version => ({
            ...version,
            fields: version.fields
              .sort((a, b) => (a.name < b.name ? -1 : 1))
              .map(field => ({
                ...field,
                version: version.id
              })),
            sections: version.sections.map(section => ({
              ...section,
              fields: section.fields
                .sort((a, b) => (a.name < b.name ? -1 : 1))
                .map(field => ({
                  ...field,
                  version: version.id,
                  section: section.id
                })),
              attachments: section.attachments.map(attachment => ({
                directus_files_id: attachmentIdMap[attachment.directus_files_id]
              }))
            })),
            attachments: version.attachments.map(attachment => ({
              directus_files_id: attachmentIdMap[attachment.directus_files_id]
            }))
          }))
        }

        duplicatedData.active_version =
          duplicatedData.versions[currentActiveVersion].id

        const duplicate = await this.$axios.$post(
          '/items/forms',
          duplicatedData
        )
        if (duplicate?.data) {
          commit('ADD_FORM', {
            ...duplicate?.data
          })
        }

        return true
      }

      return Promise.resolve(false)
    },
    // actions for flows
    async getFlows({ commit }) {
      const flows = await this.$axios.$get('/items/flows')
      commit('SET_FLOWS', flows?.data || flows)
      return flows
    },
    deleteFlow({ commit }, id) {
      return this.$axios
        .$delete(`/items/flows/${id}`)
        .then(() => {
          commit('DELETE_FLOW', id)
          return true
        })
        .catch(err => {
          console.warn(err)
          return false
        })
    },
    async duplicateFlow({ commit }, id) {
      try {
        const respondGetFlow = await this.$axios.$get(`/items/flows/${id}`)
        const {
          success: getFlowSuccess,
          data: getFlowData,
          message: getFlowMessage
        } = respondGetFlow

        if (!getFlowSuccess) {
          throw respondGetFlow
        }

        if (getFlowData && getFlowMessage) {
          const respondDuplicate = await this.$axios.$post(
            '/items/flows',
            getFlowData
          )
          const {
            data: duplicateData,
            success: duplicateSuccess,
            message: duplicateMessage
          } = respondDuplicate

          if (duplicateSuccess && duplicateData) {
            commit('ADD_FLOW', {
              ...duplicateData,
              id: duplicateData?.id
            })
          }
          return { success: duplicateSuccess, message: duplicateMessage }
        }
      } catch (error) {
        setErrorPromise(error)
      }
    }
  }
}
