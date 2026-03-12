export default {
  namespaced: true,
  state: () => ({
    data: {
      paramId: 0,
      mode: '',
      activity: 0,
      business: 0,
      temp: 0,
      preview: 0,
      token: '',
      company: 0
    }
  }),
  getters: {
    routerData(state) {
      return state.data
    }
  },
  mutations: {
    SET_PARAMETERS(state, val) {
      state.data = val
    }
  },
  actions: {
    setParameters({ commit }, router) {
      const { preview, temp, mode, activity, business, company, token } =
        router.query || {}
      const { paramId } = router.params || {}
      commit('SET_PARAMETERS', {
        preview,
        paramId,
        mode,
        activity,
        business,
        temp,
        token,
        company
      })
    }
  }
}
