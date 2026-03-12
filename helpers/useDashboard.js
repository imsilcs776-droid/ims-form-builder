import { computed, useContext } from '@nuxtjs/composition-api'

export default function useDashboard() {
  const { route, store } = useContext()
  const id = computed(() => route.value.params?.id)
  const dashboard = computed(() => store.state.dashboardBuilder)
  const editLayout = computed(() => store.state.dashboardBuilder.editLayout)
  const expanded = computed(() => store.state.dashboardBuilder.expanded)
  const light = computed(() => store.state.dashboardBuilder.light)
  const settingFilter = computed(
    () => store.state.dashboardBuilder.settingFilter
  )
  const editFilter = computed({
    get: () => store.state.dashboardBuilder.editFilter,
    set: value => store.commit('dashboardBuilder/setEditFilter', value)
  })
  const filterPos = computed({
    get: () => store.state.dashboardBuilder.filterPos,
    set: value => store.commit('dashboardBuilder/setfilterPos', value)
  })
  const settingParameter = computed(
    () => store.state.dashboardBuilder.settingParameter
  )

  return {
    id,
    dashboard,
    editLayout,
    expanded,
    light,
    settingFilter,
    editFilter,
    filterPos,
    settingParameter
  }
}
