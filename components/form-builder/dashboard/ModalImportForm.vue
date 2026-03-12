<template>
  <b-modal
    v-model="show"
    title="Import New Form"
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
        <b-form-group label="Upload file" for="upload-file">
          <b-form-file
            id="upload-file"
            v-model="file"
            placeholder="Choose a file or drop it here..."
            drop-placeholder="Drop file here..."
            accept="application/json"
            :disabled="link !== ''"
          />

          <b-card-text v-if="file" class="my-1 d-flex">
            <strong class="mr-auto">{{ file.name }}</strong>
            <div class="mr-1 pointer" @click="file = null">
              <feather-icon icon="Trash2Icon" size="14" />
              Delete
            </div>
            <div class="pointer" @click="onView()">
              <feather-icon icon="EyeIcon" size="14" />
              View
            </div>
          </b-card-text>
        </b-form-group>
      </validation-observer>
    </b-form>
  </b-modal>
</template>
<script>
import Ajv from 'ajv'
import Ripple from 'vue-ripple-directive'
import { ValidationObserver } from 'vee-validate'
import { mapState, mapMutations } from 'vuex'
import { required } from '~/components/form-builder/utils/validations/validations'

export default {
  components: {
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
    ...mapState('formEditor', ['form']),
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
    ...mapMutations('formEditor', {
      setForm: 'SET_FORM'
    }),
    reset() {
      this.method = null
    },
    cancel(e) {
      e.preventDefault()
      this.reset()
      this.show = false
    },
    async onSubmit(e) {
      this.$store.commit('setLoading', true)
      this.show = false
      e.preventDefault()
      const readFile = file => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader()
          // reader.onload = async e => {
          reader.onload = e => {
            try {
              this.setForm(JSON.parse(e.target.result))
              resolve(this.form)
            } catch (error) {
              reject(error)
            }
          }
          reader.onerror = error => {
            reject(error)
          }
          reader.readAsText(file)
        })
      }
      try {
        const resForm = await readFile(this.file)
        if (resForm) {
          const { success, messages } = this.checkJSON(resForm)
          if (success) {
            await this.$store.dispatch('formEditor/saveForm', this.embedMode)
          } else {
            messages.map(message =>
              this.toast(
                'warning',
                `${message.instancePath} ${message.message}`
              )
            )
          }
          this.$store.commit('setLoading', false)
          this.reset()
          this.$router.push('/')
        } else {
          this.toast('error', 'error while imported form')
          this.$store.commit('setLoading', false)
        }
      } catch (error) {
        this.toast('warning', error?.message ?? error)
        this.$store.commit('setLoading', false)
      }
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
    },
    async onView() {
      const readFile = file => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader()
          // reader.onload = async e => {
          reader.onload = e => {
            try {
              this.setForm(JSON.parse(e.target.result))
              resolve(this.form)
            } catch (error) {
              console.log(error)
              reject(error)
            }
          }
          reader.onerror = error => {
            reject(error)
          }
          reader.readAsText(file)
        })
      }
      try {
        const resForm = await readFile(this.file)
        const { success, messages } = this.checkJSON(resForm)
        if (success) {
          this.$store.commit('formEditor/SET_FORM', resForm)
          this.$emit('toggleModal')
        } else {
          messages.map(message =>
            this.toast('warning', `${message.instancePath} ${message.message}`)
          )
        }
      } catch (error) {
        this.toast('warning', error?.message ?? error)
      }
    },
    checkJSON(data) {
      const ajv = new Ajv({ allErrors: true })
      const schema = {
        type: 'object',
        properties: {
          code: { type: 'string' },
          title: { type: 'string' },
          description: { type: 'string' },
          active_version: { type: 'string' },
          active_version_code: { type: 'string' },
          versions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                code: { type: 'string' },
                draftable: { type: 'boolean' },
                stepMode: { type: 'boolean' },
                stepCounter: { type: 'integer' },
                // is_bulk: { type: 'boolean' },
                // bulk_number: { type: 'integer' },
                sections: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      order: { type: 'integer' },
                      title: { type: 'string' },
                      description: { type: 'string' },
                      fields: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            id: { type: 'string' },
                            name: { type: 'string' },
                            identifier: { type: 'string' }
                          },
                          required: ['id', 'name', 'identifier']
                        }
                      }
                    },
                    required: ['id', 'order', 'title']
                  }
                },
                fields: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      name: { type: 'string' },
                      identifier: { type: 'string' }
                    },
                    required: ['id', 'name', 'identifier']
                  }
                }
              },
              required: ['id', 'code', 'draftable', 'stepMode', 'stepCounter']
            }
          }
        },
        required: [
          'code',
          'title',
          'description',
          'active_version',
          'active_version_code'
        ]
      }
      const validate = ajv.compile(schema)
      const valid = validate(data)

      return { success: valid, messages: validate.errors ?? [] }
    }
  }
}
</script>
