export default {
  methods: {
    async uploadToFileStorage(file) {
      const formData = new FormData()
      formData.append('name', file.name)
      formData.append('description', 'Images of form-builder v1.1.0')
      formData.append('file', file)

      return await this.$axios.$post(
        process.env.FILE_STORAGE_URL + '/pictures',
        formData
      )
    },
    async deleteFile(id) {
      return await this.$axios.$delete(
        `${process.env.FILE_STORAGE_URL}/pictures/${id}`
      )
    }
  }
}
