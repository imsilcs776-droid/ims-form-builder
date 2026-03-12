<template>
  <b-modal
    v-model="show"
    title="Create New Form"
    ok-title="submit"
    cancel-variant="outline-secondary"
    class="modal-create-form"
    no-close-on-backdrop
    no-close-on-esc
    @cancel="cancel"
    @ok="onSubmit"
  >
    <b-form>
      <validation-observer ref="createForm" tag="form">
        <b-form-group label="Select Method" label-for="method">
          <validation-provider
            v-slot="{ errors }"
            name="Method"
            rules="required"
          >
            <v-select
              id="method"
              v-model="method"
              dir="ltr"
              :options="methods"
            />
            <small class="text-danger">{{ errors[0] }}</small>
          </validation-provider>
        </b-form-group>
        <b-form-group
          v-if="isUploadExcel"
          label="Upload file"
          for="upload-file"
        >
          <b-form-file
            id="upload-file"
            v-model="file"
            placeholder="Choose a file or drop it here..."
            drop-placeholder="Drop file here..."
            accept="application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            :disabled="link !== ''"
          />

          <b-card-text v-if="file" class="my-1 d-flex">
            <strong class="mr-auto">{{ file.name }}</strong>
            <div class="mr-1 pointer" @click="file = null">
              <feather-icon icon="Trash2Icon" size="14" />
              Delete
            </div>
            <div class="pointer">
              <feather-icon icon="EyeIcon" size="14" />
              View
            </div>
          </b-card-text>
        </b-form-group>
        <b-form-group
          v-if="isUploadExcel"
          label="Drop link spreadsheet"
          for="link-file"
        >
          <b-form-input
            id="link-file"
            v-model="link"
            name="link"
            placeholder="Drop link here.."
            :disabled="file"
          />
        </b-form-group>
      </validation-observer>
    </b-form>
  </b-modal>
</template>
<script>
import vSelect from 'vue-select'
import Ripple from 'vue-ripple-directive'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import { required } from '~/components/form-builder/utils/validations/validations'

export default {
  components: {
    vSelect,
    ValidationProvider,
    ValidationObserver
  },
  directives: {
    Ripple
  },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    required,
    methods: ['General form'],
    method: null,
    file: null,
    link: ''
  }),
  computed: {
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    isGeneral() {
      return this.method === 'General form'
    },
    isUploadExcel() {
      return this.method === 'Upload file excel'
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    }
  },
  methods: {
    reset() {
      this.method = null
    },
    cancel(e) {
      e.preventDefault()
      this.reset()
      this.show = false
    },
    onSubmit(e) {
      e.preventDefault()
      this.$refs.createForm.validate().then(success => {
        if (success) {
          if (this.isGeneral) {
            let url = '/form/editor'

            if (this.embedMode) url = `/form/editor?mode=embed`

            this.$router.push(url)
            this.reset()
            this.show = false
          } else if (this.isUploadExcel) {
            console.log('upload')
          }
        }
      })
    },
    async save() {
      const body = {}
      try {
        await this.$store.dispatch('dashboard/uploadFile', body)
        this.toast('info', `upload file`)
      } catch (error) {
        this.toast('error', error)
      }
      this.show = false
    }
  }
}
</script>
