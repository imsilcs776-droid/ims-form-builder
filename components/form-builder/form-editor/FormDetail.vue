<template>
  <div class="px-1 pt-1">
    <div class="border-bottom pb-1">
      <p class="mb-0 font-weight-bolder">Form Detail</p>
    </div>
    <div class="pt-1">
      <validation-observer ref="formDetail">
        <b-form>
          <div v-if="id" class="mb-1">
            <p class="mb-0">
              <small>Code</small>
            </p>
            <div>
              <b-form-input
                v-model="code"
                type="text"
                placeholder="Example: machine_inspection"
                :disabled="true"
                @input="formatCode"
              ></b-form-input>
            </div>
          </div>
          <!-- Version -->
          <div>
            <p class="mb-0">
              <small>Version</small>
            </p>
            <div class="d-flex justify-content-between">
              <div class="flex-fill pr-1">
                <validation-provider
                  v-slot="{ errors }"
                  rules="required"
                  name="Version"
                >
                  <v-select
                    v-model="selectedVersion"
                    taggable
                    :options="versions"
                    label="code"
                    tag
                    :reduce="el => el.code"
                    @search="
                      (search, loading) =>
                        onSearchOptions(search, loading, 'searchVersion')
                    "
                  ></v-select>
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </div>
              <div>
                <b-button
                  v-b-tooltip.hover
                  title="Add new version"
                  variant="primary"
                  class="btn-icon"
                  @click="newVersions"
                >
                  <feather-icon icon="PlusIcon"></feather-icon>
                </b-button>
              </div>
            </div>
          </div>
          <!-- /Version -->
          <!-- Step Mode -->
          <div class="mt-2 d-flex">
            <div style="width: 96px;">
              <p class="mb-0 mr-1">
                <small>Step Mode</small>
              </p>
            </div>
            <b-form-checkbox v-model="stepMode" switch inline>
            </b-form-checkbox>
          </div>
          <!-- /Step Mode -->
          <!-- Draftable -->
          <div class="mt-2 d-flex">
            <div style="width: 96px;">
              <p class="mb-0 mr-1">
                <small>Draftable</small>
              </p>
            </div>
            <b-form-checkbox v-model="draftable" switch inline>
            </b-form-checkbox>
          </div>
          <!-- /Draftable -->
          <!-- Category -->
          <div class="mt-2">
            <p class="mb-0">
              <small>Category</small>
            </p>
            <div class="d-flex justify-content-between">
              <div class="flex-fill pr-1">
                <v-select
                  v-model="category"
                  label="name"
                  :options="categories"
                  @search="
                    (search, loading) =>
                      onSearchOptions(search, loading, 'searchCategory')
                  "
                ></v-select>
              </div>
              <div>
                <b-button
                  v-b-tooltip.hover
                  title="Add new category"
                  variant="primary"
                  class="btn-icon"
                  @click="newCategories"
                >
                  <feather-icon icon="PlusIcon"></feather-icon>
                </b-button>
              </div>
            </div>
          </div>
          <!-- /Category -->
          <!-- Tags -->
          <div class="mt-2">
            <p class="mb-0">
              <small>Tags</small>
            </p>
            <b-form-tags
              v-model="selectedTags"
              input-id="form-tags"
              placeholder=""
            />
          </div>
          <!-- /Tags -->
          <!-- Attach file -->
          <div class="mt-2 mb-2">
            <p class="mb-0">
              <small>Attach file</small>
            </p>
            <b-form-file
              v-model="file"
              placeholder="Choose a file or drop it here..."
              drop-placeholder="Drop file here..."
              @input="handleUpload"
            />
          </div>
          <span v-for="(attachment, idxFile) in attachments" :key="idxFile">
            <card-attachment
              :is-preview="true"
              class="mb-1"
              :attachment="attachment"
              @delete="handleDeleteAttachment"
            />
          </span>
          <!-- /Attach file -->
          <!-- Bulk Number -->
          <div v-if="isBulk">
            <p class="mb-0">
              <small>Bulk Number</small>
            </p>
            <div class="mb-2">
              <b-form-input
                v-model="bulkNumber"
                type="number"
                placeholder="Bulk number"
                max=""
                :disabled="formMode === 'editor'"
                @input="checkBulkNumber(bulkNumber)"
              ></b-form-input>
            </div>
          </div>
          <!-- /Bulk number -->
        </b-form>
      </validation-observer>
    </div>
  </div>
</template>

<script>
import vSelect from 'vue-select'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import { v4 as uuidv4 } from 'uuid'

export default {
  components: {
    vSelect,
    ValidationProvider,
    ValidationObserver
  },
  data() {
    return {
      searchVersion: '',
      searchCategory: '',
      searchTag: '',
      file: null
    }
  },
  computed: {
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
    maxBulk() {
      return this.$store.state.formEditor.maxBulk
    },
    maxAttachment() {
      return this.$store.state.formEditor.maxAttachment
    },
    form() {
      return this.$store.state.formEditor.form
    },
    code: {
      get() {
        return this.form?.code
      },
      set(value) {
        this.$store.commit('formEditor/SET_CODE', value)
      }
    },
    versions() {
      return this.form?.versions || []
    },
    tags: {
      get() {
        return this.$store.state.formEditor.tags
      },
      set(value) {
        this.$store.commit('formEditor/ADD_TAGS', {
          name: value
        })
      }
    },
    categories: {
      get() {
        return this.$store.state.formEditor.categories
      },
      async set(value) {
        // this.$store.commit('formEditor/ADD_CATEGORIES', {
        //   id: uuidv4(),
        //   name: value
        // })
        await this.$store.dispatch('formEditor/addCategory', value)
      }
    },
    version: {
      get() {
        return this.$store.getters['formEditor/version']
      },
      set(value) {
        this.$store.commit('formEditor/SET_VERSION', {
          ...this.$store.getters['formEditor/version'],
          ...value
        })
      }
    },
    stepMode: {
      get() {
        return this.version?.stepMode
      },
      set(value) {
        this.version = {
          stepMode: value
        }
      }
    },
    draftable: {
      get() {
        return this.version?.draftable
      },
      set(value) {
        this.version = {
          draftable: value
        }
      }
    },
    selectedVersion: {
      get() {
        const selectedVersion = this.$store.state.formEditor.selectedVersion
        return selectedVersion > -1 ? this.versions[selectedVersion].code : null
      },
      set(value) {
        const index = this.versions.findIndex(version => version.code === value)
        this.$store.commit('formEditor/SET_SELECTED_VERSION', index)
      }
    },
    category: {
      get() {
        return this.form.category?.name
      },
      set(value) {
        // if (value) this.$store.commit('formEditor/SET_FORM_CATEGORIES', value)
        // else this.$store.commit('formEditor/SET_FORM_CATEGORIES', [])

        if (value) this.$store.commit('formEditor/SET_FORM_CATEGORY', value)
        else this.$store.commit('formEditor/SET_FORM_CATEGORY', null)

        // this.$store.dispatch('formEditor/addCategory', {
        //   id: uuidv4(),
        //   name: value
        // })
      }
    },
    selectedTags: {
      get() {
        return this.form.tags
      },
      set(value) {
        this.$store.commit('formEditor/SET_FORM_TAGS', value)
      }
    },
    attachments() {
      return this.version?.attachments || []
    },
    bulkNumber: {
      get() {
        return this.version?.bulk_number
      },
      set(value) {
        this.version = {
          bulk_number: value
        }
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
    uploadProgress() {
      return this.$store.state.formEditor.uploadProgress
    }
  },
  methods: {
    onSearchOptions(search, loading, prop) {
      if (search) this[prop] = search
    },
    newVersions() {
      this.$store.dispatch('formEditor/createNewVersion')
    },
    newCategories() {
      if (this.searchCategory) {
        const newCategory = {
          id: uuidv4(),
          name: this.searchCategory
        }
        this.categories = newCategory
        this.category = newCategory
        this.searchCategory = ''
      }
    },
    newTags() {
      if (this.searchTag) {
        this.tags = this.searchTag
        this.selectedTags = [
          ...this.selectedTags,
          this.tags[this.tags.length - 1]
        ]
        this.searchTag = ''
        this.$refs.selectTag.search = ''
      }
    },
    formatCode() {
      this.code = this.code.toLowerCase().replace(/[^a-zA-Z0-9]/g, '_')
    },
    checkBulkNumber(val) {
      if (val < 0) {
        this.bulkNumber = 0
      } else if (this.maxBulk < val) {
        this.bulkNumber = Number(this.maxBulk)
      } else {
        this.bulkNumber = Number(val)
      }
    },
    handleUpload() {
      if (this.attachments.length >= this.maxAttachment) {
        this.toast('error', 'Maximum attachment is 5')
      } else {
        this.doUpload(this.file)
      }
    },
    async doUpload(file) {
      await this.$store
        .dispatch('formEditor/doUploadFile', {
          file,
          endpoint: '/files',
          maxSize: 1000000 // 1 MB
        })
        .then(res => {
          if (res) {
            this.$store.commit('formEditor/SET_ATTACHMENTS_VERSION', res.data)
          }
        })
    },
    handleDeleteAttachment(val) {
      if (val.id) {
        this.$store.dispatch('formEditor/doDeleteRelationVersionFile', {
          id: val.id,
          fileId: val.directus_files_id.id
        })
      } else {
        this.$store.dispatch('formEditor/doDeleteVersionFile', {
          fileId: val.directus_files_id.id
        })
      }
    }
  }
}
</script>
