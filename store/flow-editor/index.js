import { v4 as uuidv4 } from 'uuid'

const initValue = () => ({
  flow: {
    name: null,
    description: null,
    companyIds: null,
    productIds: null,
    additional: null,
    forms: []
  },
  step: {
    additional: {
      name: '',
      description: ''
    },
    order: '',
    id: '',
    /**
     * @type {Array<{ id: string, enabled: boolean, entity: string, entityId: string, status: boolean }>}
     */
    verifications: []
  }
})

const setErrorPromise = error => {
  const { success, message } = error
  console.error(error)

  return {
    success,
    message
  }
}

export default {
  namespaced: true,
  state: () => ({
    products: [],
    categories: [],
    companies: [],
    forms: [],
    users: [],
    roles: [],
    flow: initValue().flow,
    step: initValue().step,
    loading: false,
    selected: null
  }),
  getters: {
    formattedFlows: state => {
      return state.flow.forms.map(item => {
        const usersName =
          state.users
            .filter(user =>
              item.verifications
                .map(verification => {
                  if (verification.entity === 'user') {
                    return verification.entityId
                  }
                  return ''
                })
                .includes(user.id)
            )
            .sort((a, b) => a.id - b.id)
            // eslint-disable-next-line camelcase
            .map(({ first_name, last_name }) => `${first_name} ${last_name}`) ||
          []

        const rolesName =
          state.roles
            .filter(role =>
              item.verifications
                .map(verification => {
                  if (verification.entity === 'role') {
                    return verification.entityId
                  }
                  return ''
                })
                .includes(role.id)
            )
            .sort((a, b) => a.id - b.id)
            .map(({ name }) => name) || []

        return {
          ...item,
          form: state.forms.find(form => form.id === item.id)?.title,
          verificationsName: [...usersName, ...rolesName] || []
        }
      })
    },
    isVerificationsExist: state => {
      return state.step.verifications.length !== 0
    },
    formattedVerifications: state => {
      return (
        state.step.verifications.map(verification => {
          if (verification.entity === 'user') {
            // eslint-disable-next-line camelcase
            const { first_name, last_name } = state.users.find(
              user => user.id === verification.entityId
            )
            return {
              ...verification,
              id: verification.id,
              // eslint-disable-next-line camelcase
              name: `${first_name} ${last_name}`
            }
          }
          const { name } = state.roles.find(
            role => role.id === verification.entityId
          )

          return {
            ...verification,
            id: verification.id,
            name
          }
        }) || []
      )
    },
    formattedUsers: state => {
      return (
        state.users
          .filter(
            user =>
              !state.step.verifications
                .map(verification => verification.entityId)
                .includes(user.id)
          )
          // eslint-disable-next-line camelcase
          .map(({ id, first_name, last_name }) => {
            return {
              id,
              // eslint-disable-next-line camelcase
              name: `${first_name} ${last_name}`
            }
          })
      )
    },
    formattedUsersWithCurrentUser: (state, getters) => entityId => {
      if (!entityId) {
        return getters.formattedUsers
      }

      // eslint-disable-next-line camelcase
      const { id, first_name, last_name } = state.users.find(
        user => user.id === entityId
      )
      const currentUser = {
        id,
        // eslint-disable-next-line camelcase
        name: `${first_name} ${last_name}`
      }

      return [currentUser, ...getters.formattedUsers]
    },
    getProductsCode: state => {
      return state.products
        .filter(product => state.flow.productIds?.includes(product.id))
        .map(product => product.code)
    },
    formattedRoles: state => {
      return state.roles
        .filter(
          role =>
            !state.step.verifications
              .map(verification => verification.entityId)
              .includes(role.id)
        )
        .map(({ id, name }) => {
          return {
            id,
            name
          }
        })
    },
    formattedRolesWithCurrentRole: (state, getters) => entityId => {
      if (!entityId) {
        return getters.formattedRoles
      }

      const { id, name } = state.roles.find(role => role.id === entityId)
      const currentRole = {
        id,
        name
      }

      return [currentRole, ...getters.formattedRoles]
    }
  },
  mutations: {
    SET_LOADING(state, val) {
      state.loading = val
    },
    SET_SELECTED(state, val) {
      state.selected = val
    },
    RESET_SELECTED(state, val) {
      state.selected = null
    },
    SET_USERS(state, val) {
      state.users = val
    },
    SET_ROLES(state, val) {
      state.roles = val
    },
    RESET_FLOW(state, val) {
      state.flow = initValue().flow
    },
    SET_FLOW(state, val) {
      state.flow = val
    },
    SET_PRODUCTS(state, val) {
      state.products = val
    },
    SET_CATEGORIES(state, val) {
      state.categories = val
    },
    SET_FORMS(state, val) {
      state.forms = val
    },
    SET_COMPANIES(state, val) {
      state.companies = val
    },
    SET_FLOW_NAME(state, val) {
      state.flow.name = val
    },
    SET_FLOW_DESCRIPTION(state, val) {
      state.flow.description = val
    },
    SET_FLOW_COMPANY(state, val) {
      state.flow.companyIds = val
    },
    SET_FLOW_PRODUCT(state, val) {
      state.flow.productIds = val
    },
    SET_FLOW_CATEGORY(state, val) {
      state.flow.categories = val
    },
    SET_FLOW_FORMS(state, val) {
      state.flow.forms = val
    },
    EDIT_FLOW_FORMS(state, { index, value }) {
      state.flow.forms[index] = { ...state.flow.forms[index], ...value }
    },
    SET_STEP(state, val) {
      state.step = { ...state.step, ...val }
    },
    RESET_STEP(state) {
      state.step = initValue().flow
    },
    ADD_VERIFICATIONS(state, val) {
      state.step.verifications.push({ ...val })
    },
    EDIT_VERIFICATIONS(state, { index, value, order }) {
      state.step.verifications[index] = {
        ...state.step.verifications[index],
        ...value
      }

      const element = state.step.verifications[index]
      state.step.verifications.splice(index, 1)
      state.step.verifications.splice(order, 0, element)
    },
    RESET_VERIFICATIONS(state) {
      state.flow.forms.map(form => (form.verifications = []))
    }
  },
  actions: {
    async getFlowDetail({ commit }, id) {
      try {
        commit('SET_LOADING', true)
        const response = await this.$axios.$get(`/flow/${id}`)
        const { success, data } = response

        if (!success) {
          throw response
        }

        commit('SET_FLOW', data)

        return response
      } catch (error) {
        console.error(error)

        return []
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async getProducts({ commit }) {
      try {
        const products = await this.$axios.$get('/items/products')
        commit('SET_PRODUCTS', products.data || products)
        return products
      } catch (err) {
        console.error(err)
        return []
      }
    },
    async getCompanies({ commit }) {
      try {
        const companies = await this.$axios.$get('/items/companies')
        const messageError = 'Response data must array'
        if (!(companies.data instanceof Array)) throw messageError
        commit('SET_COMPANIES', companies.data || companies)
        return companies
      } catch (err) {
        console.error(err)
        return []
      }
    },
    async getCategories({ commit }) {
      try {
        const categories = await this.$axios.$get('/items/category')
        commit('SET_CATEGORIES', categories.data || categories)
        return categories
      } catch (err) {
        console.error(err)
        return []
      }
    },
    async getForms({ commit }) {
      try {
        const forms = await this.$axios.$get('/items/forms')
        commit('SET_FORMS', forms.data || forms)
        return forms
      } catch (err) {
        console.error(err)
        return []
      }
    },
    async getUsers({ commit }) {
      try {
        commit('SET_LOADING', true)

        const [users, err] = await this.$axios
          .$get('/users')
          .then(res => [res.data, null])
          .catch(err => [null, err])

        if (err) throw err

        commit('SET_USERS', users)
      } catch (error) {
        setErrorPromise(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async getRoles({ commit }, productCodes) {
      try {
        commit('SET_LOADING', true)

        const [roles, err] = await this.$axios
          .$get('/roles')
          .then(res => [res.data, null])
          .catch(err => {
            return [null, err]
          })

        if (err) throw err

        commit('SET_ROLES', roles)
      } catch (error) {
        console.error(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async doSaveFlow({ state, commit }) {
      try {
        commit('SET_LOADING', true)

        const dataForms = state.flow.forms.map(form => ({
          ...form,
          verifications: form.verifications.map(verification => ({
            ...verification,
            id: undefined
          }))
        }))

        commit('SET_FLOW_FORMS', dataForms)

        const response = await this.$axios.$post('/items/flows', state.flow)
        const { success, message } = response

        if (!success) {
          throw response
        }

        return {
          success,
          message
        }
      } catch (error) {
        setErrorPromise(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async doUpdateFlow({ state, commit }, id) {
      try {
        commit('SET_LOADING', true)

        const dataForms = state.flow.forms.map(form => ({
          ...form,
          verifications: form.verifications.map(verification => ({
            ...verification,
            id: undefined
          }))
        }))

        await commit('SET_FLOW_FORMS', dataForms)

        const response = await this.$axios.$put(
          `/items/flows/${id}`,
          state.flow
        )
        const { success, message } = response

        if (!success) {
          throw response
        }

        return {
          success,
          message
        }
      } catch (error) {
        setErrorPromise(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    doAddVerifications({ state, commit }, value) {
      try {
        commit('SET_LOADING', true)
        const uuid = uuidv4()
        const data = { ...value, id: uuid }

        commit('ADD_VERIFICATIONS', data)
      } catch (error) {
        console.error(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    doEditVerification({ state, commit }, { value, order }) {
      try {
        commit('SET_LOADING', true)

        const verificationIndex = state.step.verifications.findIndex(
          verification => verification.id === value.id
        )

        commit('EDIT_VERIFICATIONS', {
          index: verificationIndex,
          value,
          order
        })
      } catch (error) {
        console.error(error)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    doDeleteVerification({ state, commit }, { id }) {
      try {
        commit('SET_LOADING', true)

        const verificationIndex = state.step.verifications.findIndex(
          verification => verification.id === id
        )

        state.step.verifications.splice(verificationIndex, 1)
        state.step.verifications.map(
          (verification, index) => (verification.order = index)
        )

        commit('SET_STEP', state.step)
      } catch (error) {
        console.error(error)
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
