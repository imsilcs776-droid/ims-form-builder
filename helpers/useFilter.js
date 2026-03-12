import { computed, useContext } from '@nuxtjs/composition-api'

export default function useFilter() {
  const { store } = useContext()
  const filters = computed(() => store.state.filter.filters)

  const visualizes = computed(() => store.state.filter.visualizes)

  return {
    filters,
    visualizes
  }
}
