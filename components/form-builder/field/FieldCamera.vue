<template>
  <div class="d-flex flex-column align-items-center">
    <div id="picture-container" class="mb-1 p-4 border position-relative">
      <span v-if="!file">
        No picture
      </span>
      <template v-else>
        <b-img :src="file" fluid alt="Responsive image"></b-img>
        <div v-if="!disabled" class="delete-button position-absolute">
          <b-button
            v-b-tooltip.hover
            variant="danger"
            title="Delete picture"
            @click="doDelete(fileId)"
          >
            <feather-icon icon="XIcon" size="16"></feather-icon>
          </b-button>
        </div>
      </template>
    </div>
    <div v-if="!disabled">
      <b-button
        v-b-modal.modal-1
        v-b-tooltip.hover
        title="Open camera"
        variant="primary"
        :disabled="disabled"
        @click="streamMedia"
      >
        <feather-icon icon="CameraIcon" size="16"></feather-icon>
      </b-button>
    </div>
    <b-modal
      id="modal-1"
      title="Camera"
      size="lg"
      no-close-on-backdrop
      no-close-on-esc
      @hide="onHideModal"
    >
      <div class="text-center">
        <canvas v-show="!showVideo" ref="canvas" />
        <video v-show="showVideo" ref="player" autoplay playsinline />
      </div>
      <div class="text-center">
        <b-button
          v-b-modal.modal-1
          v-b-tooltip.hover
          title="Take picture"
          variant="primary"
          @click="captureImage"
        >
          <feather-icon icon="CameraIcon" size="16"></feather-icon>
        </b-button>
        <b-button
          v-b-tooltip.hover
          v-b-modal.modal-1
          title="Retake picture"
          variant="primary"
          @click="retake"
        >
          <feather-icon icon="RepeatIcon" size="16"></feather-icon>
        </b-button>
      </div>
    </b-modal>
  </div>
</template>
<script>
import file from '~/mixins/file'
export default {
  mixins: [file],
  props: {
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
      showVideo: false,
      picture: '',
      fileConverted: null
    }
  },
  computed: {
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  },
  mounted() {
    if (this.value) {
      this.file = `${process.env.API_URL}/assets/${this.value}`
    }
  },
  methods: {
    streamMedia() {
      this.showVideo = true
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return
      }
      navigator.mediaDevices
        .getUserMedia({ video: true, width: 1280, height: 720 })
        .then(stream => (this.$refs.player.srcObject = stream))
        .catch(() => {})
    },
    stop() {
      if (!(this.$refs.player && this.$refs.player.srcObject)) return
      this.$refs.player.pause()
      this.$refs.player.srcObject.getTracks().forEach(track => {
        track.stop()
      })
      this.$refs.player.srcObject = null
    },
    onHideModal() {
      this.stop()
    },
    captureImage() {
      this.$refs.canvas.width = this.$refs.player.videoWidth
      this.$refs.canvas.height = this.$refs.player.videoHeight

      const context = this.$refs.canvas.getContext('2d')
      context.drawImage(
        this.$refs.player,
        0,
        0,
        this.$refs.canvas.width,
        this.$refs.canvas.height
      )
      this.showVideo = false
      this.stop()
      this.picture = this.$refs.canvas.toDataURL('image/png')
      const tempFile = this.generateFile(this.picture)
      this.doUploadFile(tempFile, '/files', true).then(res => {
        if (res) {
          this.inputVal = this.fileId
        }
      })
    },
    retake() {
      const context = this.$refs.canvas.getContext('2d')
      context.clearRect(0, 0, this.$refs.canvas.width, this.$refs.canvas.height)
      this.picture = ''
      this.streamMedia()
    },
    generateFile(dataurl) {
      const arr = dataurl.split(',')
      const mime = arr[0].match(/:(.*?);/)[1]
      const bstr = atob(arr[1])
      let n = bstr.length
      const u8arr = new Uint8Array(n)

      while (n--) {
        u8arr[n] = bstr.charCodeAt(n)
      }

      return new File([u8arr], Date.now(), { type: mime })
    },
    async doDelete(file) {
      await this.deleteFile(file, '/files')
        .then(res => {
          this.picture = null
          this.inputVal = null
        })
        .catch(error => {
          console.log(error)
          this.toast('error', `${error?.message ?? error}`)
        })
    }
  }
}
</script>

<style lang="scss">
.delete-button {
  top: 20px;
  right: 20px;
  z-index: 1;
  opacity: 0;
  transition: opacity 500ms;
}
#picture-container {
  &:hover {
    .delete-button {
      opacity: 1;
    }
  }
}
</style>
