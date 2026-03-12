<template>
  <div id="form-editor">
    <div v-if="embedMode" class="sticky-top" style="top: 24px; z-index: 9">
      <form-action-bar @has-error="e => (error = e)"></form-action-bar>
    </div>
    <div v-else class="sticky-top" style="top: 90px; z-index: 9">
      <form-action-bar @has-error="e => (error = e)"></form-action-bar>
    </div>
    <div v-if="!embedMode" class="pt-5">
      <div class="pt-1"></div>
    </div>
    <b-tabs v-if="isBulk" v-model="tab" align="center">
      <b-tab
        title="Builder"
        :active="formMode === 'builder'"
        @click="changeTab('builder')"
      />
      <b-tab
        v-if="
          bulkNumber > 1 &&
            isBulk &&
            !isFieldDuplicated() &&
            !isFieldNameEmpty() &&
            !isFieldLabelEmpty() &&
            isChecklistFieldExist()
        "
        title="Editor"
        :active="formMode === 'editor'"
        @click="changeTab('editor')"
      />
      <template
        v-if="
          (bulkNumber <= 1 && isBulk) ||
            isFieldDuplicated() ||
            isFieldNameEmpty() ||
            isFieldLabelEmpty() ||
            !isChecklistFieldExist()
        "
        #tabs-end
      >
        <b-nav-item
          v-b-tooltip.hover.top.v-warning="message"
          href="#"
          role="presentation"
          @click="() => {}"
          >Editor</b-nav-item
        >
      </template>
    </b-tabs>
    <b-row class="match-height">
      <b-col md="12">
        <form-header
          :error="error"
          :is-selected="detailMode === 'form'"
          @set-selected="detailMode = 'form'"
        ></form-header>
      </b-col>
      <b-col md="12">
        <div>
          <form-sections></form-sections>
        </div>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      error: false,
      tab: null
    }
  },
  computed: {
    message() {
      let message = ''
      if (this.bulkNumber <= 1) {
        message = 'Bulk number value must be more than 1'
      }
      if (this.isFieldDuplicated()) {
        message = 'Duplicated field name detected'
      }
      if (this.isFieldNameEmpty()) {
        message = 'Empty field name detected'
      }
      if (this.isFieldLabelEmpty()) {
        message = 'Empty field label detected'
      }
      if (!this.isChecklistFieldExist()) {
        message =
          'There must be a field that is checked and bulk number must be filled'
      }
      return message
    },
    detailMode: {
      get() {
        return this.$store.state.formEditor.detailMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_DETAIL_MODE', value)
      }
    },
    formMode: {
      get() {
        return this.$store.state.formEditor.formMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_FORM_MODE', value)
      }
    },
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    id() {
      return this.$route.params?.id
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    isBulk() {
      if (this.activeVersion && this.id) {
        return this.activeVersion?.is_bulk
      } else if (!this.id) {
        return this.tempIsBulk
      } else {
        return false
      }
    },
    bulkNumber() {
      return this.activeVersion?.bulk_number ?? 0
    }
  },
  methods: {
    isFieldDuplicated() {
      return this.$store.getters['formEditor/isFieldDuplicated']
    },
    isFieldNameEmpty() {
      return this.$store.getters['formEditor/isFieldNameEmpty']
    },
    isFieldLabelEmpty() {
      return this.$store.getters['formEditor/isFieldLabelEmpty']
    },
    async changeTab(val) {
      if (
        val === 'editor' &&
        !this.isFieldDuplicated() &&
        !this.isFieldNameEmpty() &&
        this.isChecklistFieldExist()
      ) {
        const success = await this.$store.dispatch(
          'formEditor/handleBulkFields'
        )
        if (success) {
          this.formMode = val
        } else {
          this.toast(
            'warning',
            'there must be a field that is checked and bulk number must be filled!'
          )
        }
      } else {
        this.formMode = val
      }
    },
    isChecklistFieldExist() {
      const totalCheckedFields = this.activeVersion?.fields.reduce(
        (acc, curr) => {
          if (!curr.is_duplicate && curr.properties?.isBulk) acc += 1
          return acc
        },
        0
      )

      return totalCheckedFields > 0
    }
  }
}
</script>

<style lang="scss" scoped></style>
