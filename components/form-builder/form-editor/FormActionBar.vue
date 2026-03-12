<template>
  <div>
    <b-card no-body class="action-bar border" :class="actionBarClass">
      <div class="p-1 d-flex justify-content-between">
        <div class="d-inline">
          <b-button
            v-b-tooltip.hover
            title="Back"
            :variant="afterMark ? 'flat-white' : 'outline-primary'"
            :class="afterMark ? 'text-white' : ''"
            @click="handleBack"
          >
            <feather-icon icon="ArrowLeftIcon" />
          </b-button>
        </div>
        <div
          v-if="
            (formMode === 'editor' && isBulk) ||
              (formMode === 'builder' && !isBulk)
          "
          class="d-flex justify-content-center align-items-center"
        >
          <div>
            <p class="mb-0 font-weight-bolder" style="line-height: 32px;">
              Jump to section
            </p>
          </div>
          <div style="max-width: 100px" class="ml-1">
            <b-form-select
              v-model="sectionSelected"
              :options="options"
              label-field="name"
              @change="scrollToSection"
            />
          </div>
        </div>
        <div class="d-inline">
          <b-button
            v-b-tooltip.hover
            title="Preview form"
            :variant="afterMark ? 'flat-white' : 'outline-primary'"
            :class="afterMark ? 'text-white' : ''"
            @click="handlePreview"
          >
            <feather-icon icon="EyeIcon"></feather-icon>
          </b-button>
          <b-button
            v-if="id"
            v-b-tooltip.hover
            title="Publish form"
            :variant="afterMark ? 'flat-white' : 'outline-primary'"
            :class="afterMark ? 'text-white' : ''"
            @click="showPublish = !showPublish"
          >
            <feather-icon icon="UploadIcon" />
            <span>Publish</span>
          </b-button>
          <b-button
            v-b-tooltip.hover
            title="Save form"
            :variant="afterMark ? 'white' : 'primary'"
            :class="afterMark ? 'text-white' : ''"
            @click="onSaveForm"
          >
            <span>Save</span>
          </b-button>
        </div>
      </div>
    </b-card>
    <modal-publish
      v-model="showPublish"
      :link="link"
      @onSaveForm="onSaveForm"
    ></modal-publish>
  </div>
</template>

<script>
export default {
  data() {
    return {
      afterMark: false,
      showPublish: false
    }
  },
  computed: {
    form() {
      return this.$store.state.formEditor.form
    },
    isFormHasChanges() {
      return this.$store.getters['formEditor/isFormHasChanges']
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
    isVersionSelected() {
      return this.$store.state.formEditor.selectedVersion > -1
    },
    saveDisabled() {
      return (
        !this.isVersionSelected ||
        this.$store.state.formEditor.form.title === ''
      )
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    },
    actionBarClass() {
      return this.afterMark
        ? ['bg-secondary', 'bg-lighten-3', 'text-white']
        : ['top-bar']
    },
    iconClass() {
      return this.afterMark ? ['text-white'] : []
    },
    sectionSelected: {
      get() {
        return this.$store.state.formEditor.selectedSection
      },
      set(value) {
        this.$store.commit('formEditor/SET_SELECTED_SECTION', value)
      }
    },
    detailMode: {
      get() {
        return this.$store.state.formEditor.detailMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_DETAIL_MODE', value)
      }
    },
    sections() {
      return this.$store.getters['formEditor/sections'] || []
    },
    options() {
      return this.sections.map((section, index) => {
        const val = {
          value: index,
          text: section.title
        }
        return val
      })
    },
    embedMode() {
      if (!this.$route.query.mode) return false
      return this.$route.query.mode === 'embed'
    },
    link() {
      const { origin } = window.location

      return `${origin}/#/form/preview/${this.id}?mode=embed`
    }
  },
  mounted() {
    document.addEventListener('scroll', this.onScroll)
  },
  destroyed() {
    document.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    isFieldDuplicated() {
      return this.$store.getters['formEditor/isFieldDuplicated']
    },
    isFieldLabelDuplicated() {
      return this.$store.getters['formEditor/isFieldLabelDuplicated']
    },
    isFieldNameEmpty() {
      return this.$store.getters['formEditor/isFieldNameEmpty']
    },
    isFieldLabelEmpty() {
      return this.$store.getters['formEditor/isFieldLabelEmpty']
    },
    onScroll() {
      const currentOffsetTop = window.pageYOffset
      if (currentOffsetTop >= 100) {
        this.afterMark = true
      } else {
        this.afterMark = false
      }
    },
    async onSaveForm() {
      const { id } = this.$route.params
      try {
        if (this.saveDisabled) {
          this.$emit('has-error', true)
          const message = !this.isVersionSelected
            ? 'Form version not selected'
            : 'Form title is empty'
          throw message
        }
        if (this.isFieldNameEmpty()) {
          this.$emit('has-error', true)
          const message = 'Cannot save form. Empty field name detected.'
          throw message
        }
        if (this.isFieldLabelEmpty()) {
          this.$emit('has-error', true)
          const message = 'Cannot save form. Empty field label detected.'
          throw message
        }
        if (this.isFieldDuplicated()) {
          this.$emit('has-error', true)
          const message = 'Cannot save form. Duplicate field name detected.'
          throw message
        }
        if (this.isFieldLabelDuplicated()) {
          this.$emit('has-error', true)
          const message = 'Cannot save form. Duplicate field label detected.'
          throw message
        }
        this.$emit('has-error', false)
        if (!id) {
          await this.$store.dispatch('formEditor/saveForm', this.embedMode)
        } else {
          await this.$store.dispatch(
            'formEditor/updateForm',
            id,
            this.embedMode
          )
        }
      } catch (error) {
        let displayError = 'Something Wrong'
        if (Array.isArray(error)) displayError = error.join(', ')
        else if (error?.message) displayError = error?.message
        else displayError = error
        this.toast('error', displayError)
      }
    },
    async handlePreview() {
      let message = null
      if (this.isFieldDuplicated()) {
        message = 'Duplicate field name detected'
        this.toast('error', message)
      } else if (this.isFieldNameEmpty()) {
        message = 'Empty field name detected'
        this.toast('error', message)
      } else {
        await this.previewForm()
      }
    },
    previewForm() {
      let { id } = this.$route.params

      if (id === undefined || this.isFormHasChanges) {
        id = -1
      }
      // else {
      //   await this.onSaveForm()
      // }

      let url = `/form/preview/${id}`
      if (this.embedMode) url = `/form/preview/${id}?mode=embed&preview=1`

      this.$router.push(url)
    },
    previousSection() {
      this.sectionSelected = this.sectionSelected - 1
      this.scrollToSection()
    },
    nextSection() {
      this.sectionSelected = this.sectionSelected + 1
      this.scrollToSection()
    },
    scrollToSection() {
      this.detailMode = 'section'
      const sectionElement = document.querySelector(
        `#${this.detailMode}-${this.sectionSelected + 1}`
      )

      sectionElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest'
      })
    },
    handleBack() {
      let url = `/dashboard`
      if (this.embedMode) url = `/dashboard?mode=embed`

      return this.$router.replace(url)
    }
  }
}
</script>
<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';
.action-bar {
  transition: background 500ms, color 300ms;
}

.top-bar {
  box-shadow: 0px 2px 2px rgba(103, 103, 103, 0.2);
}
</style>
