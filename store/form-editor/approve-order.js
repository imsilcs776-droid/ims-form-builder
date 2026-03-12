export const state = () => ({
  approveOrder: {
    datas: [],
    meta: {},
    loading: false
  }
})
export const getters = {}

export const mutations = {
  SET_DATA_APPROVE_ORDER: (state, val) => {
    state.approveOrder.datas = val
  },
  SET_LOADING: (state, val) => {
    state.approveOrder.loading = val
  },
  SET_META: (state, val) => {
    state.approveOrder.meta = val
  }
}

export const actions = {
  async getDataApproveOrders({ commit }, { activity, userId }) {
    try {
      commit('SET_LOADING', true)
      const filter = {
        _and: [
          {
            assign_to: { name: { _contains: 'Data Input' } }
          }
        ]
      }

      if (activity) {
        filter._and.push({ activity: { _eq: activity } })
      }

      if (userId) {
        filter._and.push({
          assign_to: {
            roles: {
              roles_id: { privileges: { user: { _eq: userId } } }
            }
          }
        })
      }

      const params = {
        filter: JSON.stringify(filter),
        fields: ['id', 'activity', 'assign_to.name'],
        meta: ['filter_count', 'total_count']
      }
      const response = await this.$axios.$get('/items/approve_orders', {
        params
      })

      commit('SET_DATA_APPROVE_ORDER', response?.data || [])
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
