<template>
  <b-modal
    v-model="show"
    title="Attachment"
    ok-title="Post"
    no-close-on-backdrop
    cancel-variant="flat-secondary"
    no-close-on-esc
    :ok-disabled="!uploadCompleted"
    @cancel="cancel"
    @hidden="cancel"
    @ok="saveAttachments"
  >
    <template #modal-title>
      <h4>Attachment</h4>
      <small>Please wait until everything is done</small>
    </template>
    <template v-if="section">
      <div>
        <small class="mb-0">
          Uploading {{ totalUploaded }} of {{ attachments.length }} files
        </small>
        <b-progress
          :value="currentUploaded"
          max="100"
          class="progress-bar-success mb-1"
          variant="success"
        />
      </div>
      <b-list-group>
        <b-list-group-item
          v-for="(file, index) in attachments"
          :key="index"
          class="d-flex justify-content-between align-items-center"
        >
          <span>{{ file.name }}</span>
          <b-button variant="outline-danger" @click="deleteAttachment(file.id)">
            <feather-icon icon="Trash2Icon" class="text-danger"></feather-icon>
          </b-button>
        </b-list-group-item>
      </b-list-group>
    </template>
  </b-modal>
</template>
<script>
import file from '~/mixins/upload'

export default {
  mixins: [file],
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      currentUploaded: 0,
      totalUploaded: 0
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    section() {
      return this.$store.getters['formEditor/section']
    },
    attachments() {
      return this.$store.state.formEditor.attachments
    },
    fileRatio() {
      return 100 / this.attachments.length
    },
    uploadCompleted() {
      return this.currentUploaded === 100
    }
  },
  watch: {
    show(value) {
      if (value) {
        this.$nextTick(() => {
          this.uploadingFile()
        })
      } else {
        this.currentUploaded = 0
        this.totalUploaded = 0
      }
    }
  },
  methods: {
    closeModal() {
      setTimeout(() => {
        this.show = false

        this.$nextTick(() => {
          this.$store.commit('formEditor/SET_ATTACHMENTS', [])
          this.currentUploaded = 0
          this.totalUploaded = 0
        })
      }, 500)
    },
    async uploadingFile() {
      if (this.section && this.attachments.length >= 0) {
        for (let i = 0; i < this.attachments.length; i++) {
          try {
            await this.uploadFile(this.attachments[i])
          } catch (error) {
            this.toast('error', `Upload file failed`)
          }
        }
      }
    },
    async uploadFile({ file, id }) {
      const { data, success } = await this.uploadToFileStorage(file)

      if (success) {
        this.$store.commit('formEditor/UPDATE_SECTION', {
          ...this.section,
          attachments: [
            ...this.section.attachments,
            ...this.attachments.map(item => {
              if (id === item.id) {
                return {
                  file: data.uri,
                  name: data.name,
                  id: data.id,
                  new: true
                }
              }
              return item
            })
          ]
        })
        this.currentUploaded += this.fileRatio
      }
      this.totalUploaded++
    },
    saveAttachments() {
      this.$store.commit('formEditor/UPDATE_SECTION', {
        ...this.section,
        attachments: this.section.attachments.map(item => ({
          file: item.file,
          name: item.name,
          id: item.id
        }))
      })

      if (this.uploadCompleted) {
        this.closeModal()
      }
    },
    async cancel() {
      const attachments = JSON.parse(JSON.stringify(this.section.attachments))

      if (attachments.length) {
        for (let i = 0; i < attachments.length; i++) {
          try {
            if (attachments[i].new) {
              await this.deleteAttachment(attachments[i].id)
            } else if (typeof attachments[i].id === 'string') {
              this.$store.commit('formEditor/UPDATE_SECTION', {
                ...this.section,
                attachments: this.section.attachments.filter(
                  item => item.id !== attachments[i].id
                )
              })
              this.$store.commit('formEditor/SET_ATTACHMENTS', [])
            }
          } catch (error) {
            this.toast('error', `Delete file failed`)
          }
        }
      }

      this.closeModal()
    },
    async deleteAttachment(id) {
      if (typeof id === 'number') await this.deleteFile(id)

      this.$store.commit('formEditor/UPDATE_SECTION', {
        ...this.section,
        attachments: this.section.attachments.filter(item => item.id !== id)
      })
      this.$store.commit(
        'formEditor/SET_ATTACHMENTS',
        this.attachments.filter(item => item.id !== id)
      )

      if (!this.attachments.length) {
        this.closeModal()
      }
    }
  }
}
</script>
