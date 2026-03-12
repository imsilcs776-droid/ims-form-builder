import { fieldActions, fieldMutations } from '../field'
import { groupActions, groupMutations } from './group'
import { formMutations, formActions } from './form'
import { sectionActions, sectionMutations } from './section'
import { conditionActions, conditionMutations } from './condition'

export default {
  namespaced: true,
  state: {
    settings: {
      id: null,
      code: 'BLANK',
      title: 'Form Title',
      description: '',
      draftable: false,
      stepMode: false,
      versionCode: 'v1',
      theme: null
    },
    conditions: [],
    fields: [],
    groups: [],
    sections: [],
    versions: [],
    additional: {
      category: null
    }
  },
  getters: {},
  mutations: {
    ...sectionMutations,
    ...fieldMutations,
    ...groupMutations,
    ...formMutations,
    ...conditionMutations
  },
  actions: {
    ...formActions,
    ...fieldActions,
    ...groupActions,
    ...sectionActions,
    ...conditionActions
  }
}
