<template>
  <div>
    <b-row>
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

    <!-- <div class="d-flex justify-content-end">
      <b-button variant="link" @click="dialog.modal = true">
        + Tambah Data Baru</b-button
      >
    </div> -->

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
    const filter = {
      _and: [
        { formulir_number: { _neq: '0' } },
        { procedure_number: { _neq: '0' } },
        { document_meta: { com_code: { _eq: this.$auth.user.instansi } } }
      ]
    }
    const filterRepo = {
      _and: [
        { instansi: { _eq: this.$auth.user.instansi } },
        { status: { _eq: 14 } },
        {
          type: {
            name_type: { _eq: 'Bisnis Proses Level 5 / Formulir Kerja' }
          }
        }
      ]
    }
    await this.$axios
      .get(
        '/items/file_publishers?fields=*.*&limit=-1&filter=' +
          JSON.stringify(filter)
      )
      .then(response => {
        console.log('this.optionRelatedDocument51', response)

        this.optionRelatedDocument = response.data.data
        console.log('this.optionRelatedDocument5', this.optionRelatedDocument)
        this.optionRelatedDocument.forEach(element => {
          element.label =
            element.document_number + ' - ' + element.document_meta?.judul
        })
      })
    await this.$axios
      .get(
        '/items/repo_document_submissions?fields=*.*&limit=-1&filter=' +
          JSON.stringify(filterRepo)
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
      this.optionRelatedDocument.push(this.dataAdd)
      this.dataAdd.label =
        this.dataAdd.procedure_number_formula +
        ' - ' +
        this.dataAdd.procedure_name
      this.dataTemp.push(this.dataAdd)
      if (this.inputVal) {
        this.inputVal.push(this.dataAdd)
      } else {
        this.inputVal = this.dataTemp
      }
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
