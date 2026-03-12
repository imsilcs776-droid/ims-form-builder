<template>
  <b-card
    no-body
    :class="[isSelected ? 'form-header' : '']"
    @click="$emit('set-selected', -1)"
  >
    <div class="p-1">
      <div class="text-right">
        <b-badge v-if="isBulk" class="mt-0" pill variant="primary">
          Bulk Mode
        </b-badge>
      </div>
      <div
        :class="{ 'empty-field': hasError && !editTitle }"
        @click="onEditTitle"
      >
        <h3 v-if="!editTitle" id="form-title" class="font-weight-bolder">
          {{ title || 'Edit form title' }}
        </h3>
        <span v-else>
          <b-form-textarea
            id="form-title-textarea"
            ref="textareaTitle"
            v-model="title"
            rows="3"
            class="font-weight-bolder textarea-inline"
            debounce="500"
            :maxlength="maxLength.title"
            placeholder="Edit form title"
            @blur="editTitle = false"
          ></b-form-textarea>
          <small class="font-italic">
            Char left: {{ maxLength.title - title.length }}
          </small>
        </span>
      </div>
      <small class="has-error">
        {{ hasError ? 'Form title is required' : '' }}
      </small>
      <div class="pt-1">
        <p
          v-if="!editDesc"
          id="form-description"
          class="mb-0"
          :class="{ 'text-secondary': !description }"
          @click="onEditDesc"
        >
          {{ description || 'Edit form description' }}
        </p>
        <span v-else>
          <b-form-textarea
            id="form-description-textarea"
            ref="textareaDesc"
            v-model="description"
            class="textarea-inline"
            rows="3"
            debounce="500"
            :maxlength="maxLength.description"
            @blur="editDesc = false"
          ></b-form-textarea>
          <small class="font-italic">
            Char left: {{ maxLength.description - description.length }}
          </small>
        </span>
      </div>
      <div class="pt-1">
        <!-- Backup Code 5 Juli 2022 -->
        <!-- <b-button
          v-if="!isBulk"
          variant="flat-primary"
          :pressed="formMode === 'builder'"
          @click="changeMode('builder')"
        >
          <feather-icon icon="EditIcon"></feather-icon>
          <span>Builder</span>
        </b-button> -->
        <!-- <b-button
          variant="flat-primary"
          :pressed="formMode === 'condition'"
          @click="changeMode('condition')"
        > -->
        <b-button variant="flat-primary" @click="modal.condition = true">
          <feather-icon icon="LoaderIcon"></feather-icon>
          <span>Condition</span>
        </b-button>
        <b-button
          v-if="false"
          variant="flat-primary"
          :pressed="formMode === 'group'"
          @click="changeMode('group')"
        >
          <feather-icon icon="BoxIcon"></feather-icon>
          <span>Group</span>
        </b-button>
      </div>
    </div>
    <modal-condition
      v-model="modal.condition"
      @close-condition="modal.condition = false"
    />
  </b-card>
</template>

<script>
export default {
  props: {
    isSelected: {
      type: Boolean,
      default: false
    },
    error: Boolean
  },
  data() {
    return {
      editTitle: false,
      editDesc: false,
      tempTitle: null,
      tempDesc: null,
      maxLength: {
        title: 50,
        description: 250
      },
      modal: {
        condition: false
      }
    }
  },
  computed: {
    formMode: {
      get() {
        return this.$store.state.formEditor.formMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_FORM_MODE', value)
      }
    },
    form() {
      return this.$store.state.formEditor.form
    },
    title: {
      get() {
        return this.form.title
      },
      set(value) {
        this.$store.commit('formEditor/SET_TITLE', value)
      }
    },
    description: {
      get() {
        return this.form.description
      },
      set(value) {
        this.$store.commit('formEditor/SET_DESCRIPTION', value)
      }
    },
    hasError() {
      return this.error && this.title === ''
    },
    id() {
      return this.$route.params?.id
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    isBulk() {
      if (this.activeVersion && this.id) {
        return this.activeVersion?.is_bulk
      } else if (this.activeVersion) {
        return this.tempIsBulk
      } else {
        return false
      }
    }
  },
  methods: {
    openCondition() {
      this.modal.condition = true
    },
    onEditTitle() {
      this.editTitle = true
      this.$nextTick(() => {
        if (this.$refs.textareaTitle) this.$refs.textareaTitle.focus()
      })
    },
    onEditDesc() {
      this.editDesc = true
      this.$nextTick(() => {
        if (this.$refs.textareaDesc) this.$refs.textareaDesc.focus()
      })
    },
    async changeMode(val) {
      if (val === 'editor') {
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
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

.form-header {
  border-top: 8px solid $primary;
}

.textarea-inline {
  border: none;
  border-bottom: 3px solid $primary;
}
#textarea-title {
  font-size: 1.5rem;
}
.has-error {
  color: #ea5455;
}
.empty-field {
  border: 1px solid #ea5455;
  border-radius: 5px;
  padding: 5px;
}
</style>
