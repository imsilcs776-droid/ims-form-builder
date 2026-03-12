import { formBuilderHost } from '~/helpers/urls'
export const formMutations = {
  formCategoryUpdate(state, value) {
    state.additional.category = value
  },
  formTitleUpdate(state, value) {
    state.settings.title = value
  },
  formDescriptionUpdate(state, value) {
    state.settings.description = value
  },
  formStepmodeUpdate(state, value) {
    state.settings.stepMode = value
  },
  formStepCounterUpdate(state, value) {
    state.settings.stepCounter = value
  },
  formDraftableUpdate(state, value) {
    state.settings.draftable = value
  },
  formCreate(
    state,
    { id, settings, sections, fields, groups, conditions, additional }
  ) {
    state.id = id
    state.settings = settings
    state.conditions = conditions
    state.fields = fields
    state.groups = groups
    state.sections = sections
    state.additional = additional
  },
  updateVersions(state, value) {
    state.versions = value
  },
  formOverdueUpdate(state, value) {
    state.additional.overdue = value
  },
  formVerificatorUpdate(state, value) {
    state.additional.verificator = value
  },
  formFolderUpdate(state, value) {
    state.additional.folder = value
  },
  formFlowUpdate(state, value) {
    state.additional.flow = value
  }
}

export const formActions = {
  async duplicateForm({ dispatch }, id) {
    const parentForm = await this.$axios.$get(formBuilderHost + '/form/' + id)
    const parentVersions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + id
    )
    const parentVersion = parentVersions.find(
      item => item.id === parentForm.settings.versionId
    )
    const body = {
      code: parentForm.settings.code + '-duplicate',
      title: parentForm.settings.title + ' Duplicate',
      description: parentForm.settings.description,
      companyCode: parentForm.settings.companyCode || '',
      productId: parentForm.settings.productId || '',
      version: {
        code: parentVersion.code,
        draftable: parentVersion.draftable,
        stepMode: parentVersion.stepMode,
        stepCounter: parentVersion.stepCounter,
        isDefault: parentVersion.isDefault,
        conditions: [],
        createdBy: 0,
        additional: parentVersion.additional || null
      },
      createdBy: 0,
      additional: parentForm.settings.additional || null
    }
    const form = await this.$axios.$post(formBuilderHost + '/form', body)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + form.settings.id
    )
    const version = versions.find(item => item.id === form.settings.versionId)

    const formId = form.settings.id
    const versionId = version.id
    // ADD FIELD
    const allField = []
    const addField = async fieldProperty => {
      const newField = {
        name: fieldProperty.name,
        typeId: fieldProperty.typeId,
        formId,
        versionId,
        properties: fieldProperty.properties,
        parameter: fieldProperty.parameter,
        additional: fieldProperty.additional,
        createdBy: fieldProperty.createdBy
      }
      return await this.$axios.$post(formBuilderHost + '/field', newField)
    }
    parentForm.fields.forEach(field => {
      allField.push(addField(field))
    })
    const responseAllField = await Promise.all(allField)
    // ADD CONDITION
    const conditions = []
    parentForm.conditions.forEach(condition => {
      const indexIf = parentForm.fields.findIndex(
        field => field.id === condition.if.id
      )
      const indexThen = parentForm.fields.findIndex(
        field => field.id === condition.then.id
      )
      const ifId = indexIf > -1 ? responseAllField[indexIf].id : null
      const thenId = indexThen > -1 ? responseAllField[indexThen].id : null
      conditions.push({
        ...condition,
        if: {
          ...condition.if,
          id: ifId
        },
        then: {
          ...condition.then,
          id: thenId
        }
      })
    })
    const bodyCondition = {
      version: {
        conditions
      }
    }
    await this.$axios.$put(
      formBuilderHost + '/form/' + form.settings.id,
      bodyCondition,
      {
        progress: true
      }
    )
    // ADD GROUP
    const allGroup = []
    const addGroup = async group => {
      const fields = group.fields
        .map(item => {
          const index = parentForm.fields.findIndex(
            field => field.id === item.id
          )
          if (index > -1) {
            return {
              ...item,
              id: responseAllField[index].id
            }
          }
          return null
        })
        .filter(item => !!item)
      const body = {
        formId,
        versionId,
        name: group.name,
        fields,
        settings: group.settings,
        sets: group.sets.map(set => ({
          ...set,
          fields
        })),
        additional: group.additional,
        createdBy: null
      }
      return await this.$axios.$post(formBuilderHost + '/group', body, {
        progress: true
      })
    }
    parentForm.groups.forEach(group => {
      allGroup.push(addGroup(group))
    })
    await Promise.all(allGroup)

    // ADD SECTION
    const allSections = []
    const addSection = async section => {
      const fields = section.fields
        .map(item => {
          const index = parentForm.fields.findIndex(
            field => field.id === item.id
          )
          if (index > -1) {
            return {
              ...item,
              id: responseAllField[index].id
            }
          }
          return null
        })
        .filter(item => !!item)
      const body = {
        formId,
        versionId,
        order: section.order,
        title: section.title,
        description: section.description,
        attachment: section.attachment,
        additional: section.additional,
        fields,
        createdBy: 0
      }
      return await this.$axios.$post(formBuilderHost + '/section', body, {
        progress: true
      })
    }
    parentForm.sections.forEach(section => {
      allSections.push(addSection(section))
    })
    await Promise.all(allSections)
    dispatch('form/getForms', null, { root: true })
  },
  async loadForm({ commit, dispatch }, id) {
    const form = await this.$axios.$get(formBuilderHost + '/form/' + id)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + id
    )
    commit('formCreate', form)
    commit(
      'updateVersions',
      versions.map(version => {
        const { id, code } = version
        return {
          id,
          code
        }
      })
    )
    dispatch(
      'formBuilderEditor/modeChange',
      {
        propertyMode: 'form',
        propertyId: form.settings.id
      },
      { root: true }
    )
  },
  async editForm({ commit, dispatch }, form) {
    commit('formCreate', form)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + form.settings.id
    )
    commit(
      'updateVersions',
      versions.map(version => {
        const { id, code } = version
        return {
          id,
          code
        }
      })
    )
    dispatch(
      'formBuilderEditor/modeChange',
      {
        propertyMode: 'form',
        propertyId: form.settings.id
      },
      { root: true }
    )
    this.$router.push(`form-builder/builds/form/?id=${form.settings.id}`)
  },
  async createForm({ commit, dispatch }, data) {
    const form = await this.$axios.$post(formBuilderHost + '/form', data)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + form.settings.id
    )
    commit('formCreate', form)
    commit(
      'updateVersions',
      versions.map(version => {
        const { id, code } = version
        return {
          id,
          code
        }
      })
    )
    dispatch(
      'formBuilderEditor/modeChange',
      {
        propertyMode: 'form',
        propertyId: form.settings.id
      },
      { root: true }
    )
    this.$router.push(`form-builder/builds/form/?id=${form.settings.id}`)
  },
  async updateFormDraftable({ commit, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      version: {
        draftable: value ?? false
      }
    })
    commit('formDraftableUpdate', value)
  },
  async updateFormStepmode({ commit, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      version: {
        stepMode: value ?? false
      }
    })
    commit('formStepmodeUpdate', value)
  },
  async updateFormStepCounter({ commit, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      version: {
        stepCounter: value ?? 1
      }
    })
    commit('formStepCounterUpdate', value)
  },
  async updateFormDescription({ commit, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      description: value
    })
    commit('formDescriptionUpdate', value)
  },
  async updateFormTitle({ commit, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      title: value,
      code: value.toLowerCase().replace(/\s/g, '-')
    })
    commit('formTitleUpdate', value)
  },
  async updateFormCategory({ commit, dispatch, state }, { id, value }) {
    await this.$axios.$put(
      formBuilderHost + '/form/' + (id || state.settings.id),
      {
        additional: {
          category: value
        }
      }
    )
    if (!id) {
      commit('formCategoryUpdate', value)
    }
    dispatch('form/getForms', null, { root: true })
  },
  async addVersion({ state, commit }) {
    const id = state.settings.id
    const counter = state.settings.versionCode.substring(2, 1)
    const {
      settings: { draftable, stepMode, stepCounter },
      conditions
    } = state
    const body = {
      formId: id,
      code: 'v' + parseInt(parseInt(counter) + 1),
      draftable,
      stepMode,
      stepCounter,
      conditions,
      createdBy: 0,
      additional: null
    }
    await this.$axios.$post(formBuilderHost + '/form-version', body)
    const form = await this.$axios.$get(formBuilderHost + '/form/' + id)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + id
    )
    commit('formCreate', form)
    commit(
      'updateVersions',
      versions.map(version => {
        const { id, code } = version
        return {
          id,
          code
        }
      })
    )
  },
  async changeVersion({ state, commit }, versionId) {
    const id = state.settings.id

    await this.$axios.$put(formBuilderHost + '/form-version/' + versionId, {
      formId: id
    })
    const form = await this.$axios.$get(formBuilderHost + '/form/' + id)
    const versions = await this.$axios.$get(
      formBuilderHost + '/form-version?formId=' + id
    )
    commit('formCreate', form)
    commit(
      'updateVersions',
      versions.map(version => {
        const { id, code } = version
        return {
          id,
          code
        }
      })
    )
  },
  async updateFormOverdue({ commit, dispatch, state }, { id, value }) {
    await this.$axios.$put(
      formBuilderHost + '/form/' + (id || state.settings.id),
      {
        additional: {
          overdue: value
        }
      }
    )
    if (!id) {
      commit('formOverdueUpdate', value)
    }
    dispatch('form/getForms', null, { root: true })
  },
  async updateFormVerificator({ commit, dispatch, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      additional: {
        verificator: value
      }
    })
    if (!id) {
      commit('formVerificatorUpdate', value)
    }
    dispatch('form/getForms', null, { root: true })
  },
  async updateDefaultFolder({ commit, dispatch, state }, { id, value }) {
    await this.$axios.$put(
      formBuilderHost + '/form/' + (id || state.settings.id),
      {
        additional: {
          folder: value
        }
      }
    )
    if (!id) {
      commit('formFolderUpdate', value)
    }
    dispatch('form/getForms', null, { root: true })
  },
  async updateFormFlow({ commit, dispatch, state }, value) {
    const id = state.settings.id
    await this.$axios.$put(formBuilderHost + '/form/' + id, {
      additional: {
        flow: value
      }
    })
    if (!id) {
      commit('formFlowUpdate', value)
    }
    dispatch('form/getForms', null, { root: true })
  }
}
