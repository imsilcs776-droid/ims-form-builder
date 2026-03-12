export default {
  data() {
    return {
      progress: 0,
      isUploading: false,
      isLoading: {
        delete: false
      },
      file: '',
      fileObj: null,
      fileId: null,
      tempFileId: null
    }
  },
  methods: {
    /**
     *
     * @param {file} file
     * @param {string} endpoint
     * @param {string} propErr
     * @param {number} maxSize
     * @param {string} field
     */
    async doUploadFile(
      file,
      endpoint = '',
      isReturn = false,
      propErr = 'errFile',
      maxSize = 1000000,
      field = 'file'
    ) {
      if (file) {
        if (file.size > maxSize) {
          const maxSizeMessage = maxSize / 1000000
          this[
            propErr
          ] = `File size should be less than ${maxSizeMessage.toString()} MB`
          this.toast('warning', this[propErr])
        } else {
          this[propErr] = ''
          this.progress = 0
          this.isUploading = true
          const formData = new FormData()
          formData.append(field, file)
          const config = {
            headers: {
              'content-type': 'multipart/form-data'
            },
            onUploadProgress: function(progressEvent) {
              this.progress = parseInt(
                Math.round((progressEvent.loaded * 100) / progressEvent.total)
              )
            }.bind(this)
          }
          const data = await this.$axios
            .post(endpoint, formData, config)
            .then(res => {
              this.isUploading = false
              this.fileId = res.data.data.id
              this.fileObj = res.data.data
              this.file = `${process.env.API_URL}/assets/${res.data.data.id}`
              this.progress = 0
              // if (!res.data.success) {
              //   this.toast('error', res.data.message)
              // }
              if (isReturn) {
                return res
              }
            })
            .catch(({ res: { data } }) => {
              this.isUploading = false
              this.toast('error', data.message)
            })
          if (isReturn) {
            return data
          }
        }
      }
    },
    async deleteFile(fileId, endpoint) {
      this.isLoading.delete = true
      await this.$axios
        .delete(`${endpoint}/${fileId}`)
        .then(res => {
          this.isLoading.delete = false
          this.fileId = null
          this.file = null
          this.fileObj = null
          this.clearFiles()
          if (res.data.success) {
            this.toast('success', 'File deleted')
          }
        })
        .catch(({ res: { data } }) => {
          this.isLoading.delete = false
          this.toast('error', data.message)
        })
    },
    clearFiles() {
      // this.$refs['file-input'].reset()
    },
    preview() {
      if (this.fileId) {
        return `${process.env.API_URL}/assets/${this.fileId}`
      } else {
        // return require('~/assets/images/illustration/no_image_available.svg')
        return null
      }
    },
    deleteTemporaryFile() {
      this.tempFileId = this.fileId
      this.fileId = null
    }
  }
}
