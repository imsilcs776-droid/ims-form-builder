import { ref, watch, useContext } from '@nuxtjs/composition-api'

export default function useFolder() {
  const { route, store } = useContext()
  const selectedFolder = ref(
    store.state.folder.folders.find(item => item._id === route.value.params.id)
  )
  const getParent = id => {
    const currentStack = store.state.folder.folders.find(
      item => item._id === id
    )
    const parents = currentStack?.parentId
      ? getParent(currentStack.parentId?._id)
      : []
    if (!currentStack) {
      return []
    }
    return [...parents, currentStack]
  }
  const folderBreadcrumbs = ref(getParent(selectedFolder.value?._id))

  watch(route, value => {
    selectedFolder.value = store.state.folder.folders.find(
      item => item._id === value.params.id
    )
    folderBreadcrumbs.value = getParent(value.params.id)
  })
  return {
    selectedFolder,
    folderBreadcrumbs
  }
}
