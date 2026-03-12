export default {
  namespaced: true,
  state: () => ({
    dataForms: [],
    meta: {},
    loading: false
  }),
  getters: {
    dataForms(state) {
      return state.dataForms
    }
  },
  mutations: {
    SET_DATA_FORMS(state, val) {
      state.dataForms = val
    },
    SET_LOADING(state, val) {
      state.loading = val
    },
    SET_META(state, val) {
      state.meta = val
    }
  },
  actions: {
    async getDataForms({ commit }, { activityId }) {
      try {
        commit('SET_LOADING', true)
        const params = {
          filter: JSON.stringify({
            _and: [{ activity: { _eq: activityId } }]
          }),
          fields: [
            'data',
            'date_updated',
            'id',
            'submission_number',
            'activity',
            'step_order',
            'business'
          ],
          meta: ['filter_count', 'total_count']
        }
        const response = await this.$axios.$get('/items/submissions', {
          params
        })

        commit('SET_DATA_FORMS', response?.data || [])
        commit('SET_META', response?.meta || {})
        commit('SET_LOADING', false)

        return true
      } catch (err) {
        throw new Error(err?.message || err)
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
