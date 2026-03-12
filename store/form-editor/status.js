export const state = () => ({
  status: {
    datas: [],
    meta: {},
    loading: false
  }
})
export const getters = {}

export const mutations = {
  SET_DATA_STATUS: (state, val) => {
    state.status.datas = val
  },
  SET_LOADING: (state, val) => {
    state.status.loading = val
  },
  SET_META: (state, val) => {
    state.status.meta = val
  }
}

export const actions = {
  async getDataStatuses({ commit }, { id, name, code }) {
    try {
      commit('SET_LOADING', true)
      const filter = {
        _and: [{ category: { _eq: 'FORM' } }]
      }

      if (id) {
        filter._and.push({ id: { _eq: id } })
      }

      if (name) {
        filter._and.push({ name: { _contains: name } })
      }

      if (code) {
        filter._and.push({ code: { _eq: code } })
      }

      const params = {
        filter: JSON.stringify(filter),
        fields: ['id', 'code', 'name', 'description', 'category'],
        meta: ['filter_count', 'total_count']
      }
      const response = await this.$axios.$get('/items/statuses', {
        params
      })

      commit('SET_DATA_STATUS', response?.data || [])
      commit('SET_META', response?.meta || {})
      commit('SET_LOADING', false)

      return response?.data || []
    } catch (err) {
      throw new Error(err?.message || err)
    } finally {
      commit('SET_LOADING', false)
    }
  }
}
