<template>
  <div>
    <b-form-file
      v-model="fileUpload"
      :accept="acceptedFileType"
      :disabled="disabled"
      :placeholder="placeholder"
      @input="uploadFile(fileUpload)"
    />
    <b-progress
      v-if="progress !== 0"
      animated
      :value="progress"
      variant="primary"
      class="mb-1 progress-bar-primary"
      height="5px"
    />
    <div v-if="file">
      <b-img
        v-if="isImage"
        :src="preview()"
        fluid
        thumbnail
        width="100"
        class="mt-1"
      />
      <div v-else>
        <b-media class="mt-1" no-body>
          <b-media-aside>
            <b-avatar
              style="margin-right: 2px"
              size="25"
              variant="light-success"
            >
              <feather-icon icon="FileIcon" />
            </b-avatar>
          </b-media-aside>
          <b-media-body>
            <h5 v-if="fileObj" class="mt-0">
              {{ fileObj ? fileObj.title : fileId }}
            </h5>
            <a v-else :href="getFile(fileId)">
              {{ fileId }}
            </a>
            <b-card-text v-if="fileObj">{{
              `File size: ${fileObj.filesize} KB`
            }}</b-card-text>
          </b-media-body>
          <b-media-aside v-if="!disabled">
            <b-avatar
              v-b-tooltip.hover
              size="sm"
              variant="danger"
              button
              :title="isImage ? 'Remove Picture' : 'Remove File'"
              @click="onDelete"
            >
              <feather-icon icon="XIcon" />
            </b-avatar>
          </b-media-aside>
        </b-media>
      </div>
      <b-avatar
        v-if="!disabled && fileId && isImage"
        v-b-tooltip.hover
        style="margin-left: 5px; margin-top: 5px"
        class="position-absolute"
        size="sm"
        variant="danger"
        button
        :title="isImage ? 'Remove Picture' : 'Remove File'"
        @click="onDelete"
      >
        <feather-icon icon="XIcon" />
      </b-avatar>
    </div>
  </div>
</template>
<script>
import { acceptedFiles } from '~/utils/accepted-file-upload'
import file from '~/mixins/file'

export default {
  mixins: [file],
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      acceptedFiles,
      fileUpload: null
    }
  },
  computed: {
    acceptedFileType() {
      if (this.decorator.rules.length) {
        return this.decorator.rules
          .map(file => this.acceptedFiles[file].value)
          .join(', ')
      }
      return Object.keys(this.acceptedFiles)
        .map(file => this.acceptedFiles[file].value)
        .join(', ')
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    isImage() {
      if (this.fileObj) {
        if (this.fileObj.type.includes('image')) {
          return true
        } else {
          return false
        }
      } else {
        return false
      }
    },
    placeholder() {
      return this.decorator.placeholder || 'Select file'
    }
  },
  mounted() {
    if (this.value) {
      this.file = `${process.env.API_URL}/assets/${this.value}`
      this.fileId = this.value
    }
  },
  methods: {
    getFile(val) {
      return `${process.env.API_URL}/assets/${val}?download`
    },
    async uploadFile(file) {
      await this.doUploadFile(file, '/files', true).then(res => {
        if (res) {
          this.inputVal = this.fileId
        }
      })
    },
    async onDelete() {
      await this.deleteFile(this.fileId, '/files')
        .then(res => {
          this.fileUpload = null
          this.inputVal = null
        })
        .catch(error => {
          // console.log(error)
          this.toast('error', `${error?.message ?? error}`)
        })
    }
  }
}
</script>
