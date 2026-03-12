import { computed, useContext } from '@nuxtjs/composition-api'

export default function useWidget() {
  const { store } = useContext()

  const showImportWidget = computed({
    get: () => store.state.widget.modalWidget,
    set: value => {
      store.commit('widget/modalWidgetUpdate', value)
    }
  })
  const modalEditWidget = computed({
    get: () => store.state.widget.modalEdit,
    set: value => {
      store.commit('widget/toggleModal', value)
    }
  })
  const widgets = computed(() => store.state.widget.widgets)
  const oldWidgets = computed(() => store.state.widget.oldWidgets)
  const widgetCounts = computed(() => store.getters['widget/widgetsCount'])

  return {
    showImportWidget,
    widgets,
    oldWidgets,
    widgetCounts,
    modalEditWidget
  }
}
