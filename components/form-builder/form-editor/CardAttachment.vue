<template>
  <b-row>
    <b-col md="10">
      <p class="mb-0 text-truncate">
        <b-avatar style="margin-right: 2px" size="25" variant="light-success">
          <feather-icon icon="FileIcon" />
        </b-avatar>
        <a :href="getFile(attachment.directus_files_id.id)">
          {{
            attachment.directus_files_id.filename_download ||
              attachment.directus_files_id.id
          }}
        </a>
      </p>
    </b-col>
    <b-col v-if="isPreview" md="2">
      <b-button
        variant="flat-danger"
        class="btn-icon p-0"
        size="sm"
        @click="handleDelete(attachment)"
      >
        <feather-icon icon="XIcon" />
      </b-button>
    </b-col>
  </b-row>
</template>

<script>
export default {
  props: {
    attachment: {
      type: Object,
      default: () => {}
    },
    isPreview: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    getFile(val) {
      return `${process.env.API_URL}/assets/${val}?download`
    },
    handleDelete(val) {
      this.$emit('delete', val)
    }
  }
}
</script>

<style>
.attachment {
  box-shadow: 0px 1px 2px 2px rgba(103, 103, 103, 0.2);
}
</style>
