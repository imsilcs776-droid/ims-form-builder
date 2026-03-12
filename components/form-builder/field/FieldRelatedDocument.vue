<template>
  <div>
    <b-row>
      <b-col v-if="title === 'Referensi Kebijakan'" cols="12" class="mb-2">
        <b-card bg-variant="success" text-variant="white">
          <blockquote class="card-blockquote">
            <feather-icon icon="AlertCircleIcon" />
            <small>
              *BPO yang belum memiliki kebijakan maka dapat mencantumkan
              "Peraturan Direksi sebelum merger" dengan mencantumkan juga
              "Peraturan Direksi PT Pelabuhan Indonesia (Persero) Tentang
              Pemberlakuan Sementara Peraturan Direksi PT Pelabuhan Indonesia I,
              III dan IV (Persero) Pada Pelabuhan Indonesia (Persero)" sebagai
              dasar kebijakan
            </small>
          </blockquote>
        </b-card>
      </b-col>
      <b-col>
        <v-select
          v-model="inputVal"
          label="label"
          :multiple="true"
          :disabled="disabled"
          :options="optionRelatedDocument"
        />
      </b-col>
    </b-row>

    <div class="d-flex justify-content-end">
      <b-button variant="link" @click="dialog.modal = true">
        + Tambah Data Baru</b-button
      >
    </div>

    <b-modal v-model="dialog.modal" hide-footer size="lg" title="Tambah Data">
      <b-row>
        <b-col cols="12">
          <small>Judul Dokumen:</small>
          <b-form-input
            v-model="dataAdd.procedure_name"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
          />
        </b-col>
        <b-col cols="12">
          <small>Penomoran Dokumen :</small>
          <b-form-input
            v-model="dataAdd.procedure_number_formula"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
          />
        </b-col>
      </b-row>
      <div class="my-1 d-flex justify-content-end">
        <b-button @click="saveData">Save</b-button>
      </div>
    </b-modal>
  </div>
</template>
<script>
import vSelect from 'vue-select'
import { v4 as uuidv4 } from 'uuid'

export default {
  components: {
    vSelect
  },
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    multiple: {
      type: Object,
      default: () => ({})
    },
    value: {
      type: [String, Array],
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  },
  data: () => ({
    selected: null,
    optionRelatedDocument: [],
    dialog: { modal: false },
    dataTemp: [],
    dataAdd: {
      bussiness_process_level_1: '',
      bussiness_process_level_2: '',
      child_procedure_number: '',
      departement: '',
      departement_code: '',
      directorate: '',
      directorate_code: '',
      division: '',
      division_code: '',
      id: '',
      index_level_1: '',
      index_level_2: '',
      index_level_3: '',
      is_critical: null,
      procedure_name: '',
      procedure_number_formula: '',
      scope: ''
    }
  }),
  computed: {
    options() {
      return this.decorator.items.length ? this.decorator.items : []
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    placeholder() {
      return this.decorator.placeholder
    },
    isMultiple() {
      return this.multiple.enabled
    },
    isArray() {
      return Array.isArray(this.inputVal)
    }
  },
  async mounted() {
    if (!this.inputVal) {
      this.inputVal = []
    }
    await this.$axios.get('/items/business_process_index').then(response => {
      this.optionRelatedDocument = response.data.data
      this.optionRelatedDocument.forEach(element => {
        element.label =
          element.procedure_number_formula + ' - ' + element.procedure_name
      })
    })
    const filter = {
      _and: [{ instansi: { _eq: this.$auth.user.instansi } }]
    }
    await this.$axios
      .get(
        '/items/repo_document_submissions?fields=*.*&limit=-1&filter=' +
          JSON.stringify(filter)
      )
      .then(response => {
        response.data.data.forEach(element => {
          this.optionRelatedDocument.push({
            ...element,
            label: element.number + ' - ' + element.title
          })
        })
      })
  },
  methods: {
    saveData() {
      // this.$axios
      //   .post('/items/business_process_index', this.dataAdd)
      //   .then(res => {
      //     console.log(res)
      //     this.toast('success', 'Berhasil Menambah Data')
      //     const responseData = res.data.data
      //     responseData.label =
      //       responseData.procedure_number_formula +
      //       ' - ' +
      //       responseData.procedure_name
      //     this.inputVal.push(res.data.data)
      //     this.dialog.modal = false
      //     this.dataAdd = {
      //       bussiness_process_level_1: '',
      //       bussiness_process_level_2: '',
      //       child_procedure_number: '',
      //       departement: '',
      //       departement_code: '',
      //       directorate: '',
      //       directorate_code: '',
      //       division: '',
      //       division_code: '',
      //       id: '',
      //       index_level_1: '',
      //       index_level_2: '',
      //       index_level_3: '',
      //       is_critical: null,
      //       procedure_name: '',
      //       procedure_number_formula: '',
      //       scope: ''
      //     }
      //   })
      this.dataAdd.id = uuidv4()
      this.dataAdd.label =
        this.dataAdd.procedure_number_formula +
        ' - ' +
        this.dataAdd.procedure_name
      this.optionRelatedDocument.push(this.dataAdd)
      this.inputVal.push(this.dataAdd)
      this.dialog.modal = false
      this.dataAdd = {
        bussiness_process_level_1: '',
        bussiness_process_level_2: '',
        child_procedure_number: '',
        departement: '',
        departement_code: '',
        directorate: '',
        directorate_code: '',
        division: '',
        division_code: '',
        id: '',
        index_level_1: '',
        index_level_2: '',
        index_level_3: '',
        is_critical: null,
        procedure_name: '',
        procedure_number_formula: '',
        scope: ''
      }
    }
  }
}
</script>
