<template>
  <div>
    <b-row v-if="inputVal">
      <b-col cols="12" class="mb-2">
        <!-- <b-button v-if="dataNoCode.length" v-b-modal.modal-1 variant="danger"
          >*Beberapa Departemen Tidak Teridentifikasi Letter Code
        </b-button> -->

        <b-modal
          id="modal-1"
          title="Departemen Tidak Teridentifikasi Letter Code"
        >
          <b-table
            striped
            hover
            :fields="[
              {
                key: 'code',
                sortable: true
              },
              {
                key: 'name',
                sortable: false
              },
              {
                key: 'i_com_code',
                label: 'Kode Kerja',
                sortable: true,
                // Variant applies to the whole column, including the header and footer
                variant: 'danger'
              }
            ]"
            :items="dataNoCode"
          ></b-table>
        </b-modal>
      </b-col>
      <b-col cols="12">
        <div class="d-flex justify-content-between align-items-center">
          <b-badge variant="warning"
            >*Harap BPO dapat memilih unit sesuai dengan Struktur Organisasi
            terbaru</b-badge
          >
          <b-dropdown
            size="sm"
            variant="link"
            right
            no-caret
            toggle-class="text-decoration-none p-0"
            title="Mode Data Departemen"
          >
            <template #button-content>
              <feather-icon icon="SlidersIcon" size="18" />
            </template>
            <b-dropdown-item
              v-for="mode in dataModeOptions"
              :key="mode.value"
              @click="onChangeDataMode(mode.value)"
            >
              <feather-icon
                :icon="selectedDataMode === mode.value ? 'CheckIcon' : ''"
                :class="
                  selectedDataMode === mode.value ? 'text-success mr-1' : 'mr-1'
                "
                size="14"
                style="width: 14px;"
              />
              {{ mode.label }}
            </b-dropdown-item>
          </b-dropdown>
        </div>
      </b-col>
      <b-col cols="12">
        <small>Direktorat :</small>
        <v-select
          v-model="inputVal.directorate"
          label="label"
          :options="optionsDirectorate"
          placeholder="Direktorat"
          :clearable="false"
          @input="getDivision('reset')"
        />
      </b-col>
      <b-col cols="12">
        <small>Group / Divisi / Wilayah :</small>
        <v-select
          v-model="inputVal.division"
          label="label"
          :disabled="!inputVal.directorate"
          :options="optionsDivision"
          placeholder="Group / Divisi"
          :clearable="false"
          @input="getDepartment('reset')"
        />
      </b-col>
      <b-col cols="12">
        <small>Departemen / Area :</small>
        <v-select
          v-model="inputVal.department"
          label="label"
          :multiple="true"
          :disabled="!inputVal.division"
          :options="optionsDepartment"
          :clearable="true"
          placeholder="Departemen"
          @input="setValueDeptLocal('reset')"
        />
      </b-col>
      <b-col cols="12">
        <small>Unit :</small>
        <v-select
          v-model="inputVal.units"
          label="label"
          :multiple="true"
          :disabled="isUnitDisabled"
          :options="optionsUnit"
          :clearable="true"
          :placeholder="isUnitDisabled ? 'Belum Ada Unit' : 'Unit'"
          @input="setValueUnitLocal('reset')"
        />
      </b-col>
      <b-col cols="12">
        <small>Cakupan Wilayah :</small>
        <v-select
          v-model="inputVal.applicableFor"
          label="name"
          :disabled="!inputVal.department"
          :options="optionsApplicable"
          placeholder="Berlaku Untuk"
          :clearable="true"
          @input="getValueDepartmen"
        />
      </b-col>
      <b-col cols="12">
        <small>Prosedur :</small>
        <v-select
          v-model="inputVal.existingProcedureName"
          label="procedure_name"
          :disabled="!inputVal.department"
          :options="optionsProcedure"
          placeholder="Prosedur"
          :clearable="true"
          @input="getValue"
        />
        <b-form-checkbox
          id="checkbox-1"
          v-model="inputVal.withWorkInsruction"
          name="checkbox-1"
          @input="unCheckWi"
        >
          Berkorelasi dengan Instruksi Kerja
        </b-form-checkbox>
      </b-col>
      <b-col v-if="inputVal.withWorkInsruction" cols="12">
        <small>Instruksi Kerja :</small>
        <v-select
          v-model="inputVal.existingWorkInstruction"
          label="procedure_name"
          :disabled="!inputVal.department"
          :options="optionsIK"
          placeholder="Intruksi Kerja"
          :clearable="false"
          @input="getValue"
        />
      </b-col>
      <!-- <b-col cols="3">
        <small>Counting Index :</small>
        <b-form-input
          v-model="inputVal.countingIndex"
          type="text"
          @blur="getValue"
        />
      </b-col>
      <b-col cols="3">
        <small>Counting Revision :</small>
        <b-form-input
          v-model="inputVal.countingRevision"
          type="text"
          @blur="getValue"
        />
      </b-col> -->
      <b-col cols="12">
        <small>Penomoran Dokumen :</small>
        <b-form-input :value="inputVal.documentNumber" disabled type="text" />
      </b-col>
      <b-row>
        <b-col cols="12" class="mt-1">
          <div
            v-if="Object.keys(diagrams).length > 0"
            :title="diagrams.name"
            class="mb-4 mt-1"
            border-variant="primary"
            style="min-height:100%;max-height:100%;"
          >
            <b-img
              center
              thumbnail
              fluid
              :src="diagrams.image_base64"
              style="max-height:100%"
              @click="modalDetailImage(diagrams.image_base64)"
            />
          </div>
        </b-col>
      </b-row>
      <br />
      <b-modal
        v-model="isModalShown"
        hide-header
        hide-footer
        cancel-title="Discard"
        cancel-variant="text"
        size="xl"
        no-close-on-backdrop
        @close="isModalShown = false"
      >
        <b-button variant="outline-danger" class="mb-1" @click="closeImage"
          >X Close</b-button
        >
        <b-img center thumbnail fluid :src="image" style="max-height:100%" />
      </b-modal>
      <b-col v-if="existingProcedureName" cols="12">
        <small>Nama Prosedur Saat ini :</small>
        <b-form-input v-model="existingProcedureName" disabled type="text" />
      </b-col>
      <b-col cols="6">
        <small>Index Level 1 :</small>
        <v-select
          v-model="inputVal.indexLevelOne"
          label="label"
          :disabled="!inputVal.division"
          :options="optionsIndexLevelOne"
          :clearable="false"
          placeholder="Index Level One"
          @input="getIndexLevelTwo"
        />
      </b-col>
      <b-col cols="6">
        <small>Index Level 2 :</small>
        <v-select
          v-model="inputVal.indexLevelTwo"
          label="label"
          :disabled="!inputVal.division"
          :clearable="false"
          :options="optionsIndexLevelTwo"
          placeholder="Index Level Two"
          @input="getDocumentIndex"
        />
      </b-col>
      <b-col cols="12">
        <small>Indeks Probis :</small>
        <b-form-input :value="inputVal.probisIndex" disabled type="text" />
      </b-col>
      <b-col>
        <small v-if="!isCompleted" class="text-danger">
          * Lengkapi Semua Format Isian Untuk Mendapatkan Nomor Dokumen!
        </small>
        <small v-else class="text-info">
          * Data Sudah Lengkap
        </small>
      </b-col>
    </b-row>
  </div>
</template>
<script>
import vSelect from 'vue-select'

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
      type: Object,
      default: () => ({
        documentNumber: '',
        probisIndex: '',
        directorate: null,
        division: null,
        department: null,
        units: [],
        countingIndex: 'xx',
        countingRevision: 'xx',
        withWorkInsruction: false,
        existingWorkInstruction: null,
        existingProcedureName: null,
        indexLevelOne: null,
        indexLevelTwo: null,
        applicableFor: null
      })
    }
  },
  data: () => ({
    selectedDataMode: 1,
    dataModeOptions: [
      {
        value: 1,
        label:
          'Data departemen sesuai instansi, company code, nama cabang dan status aktif'
      },
      {
        value: 2,
        label:
          'Data departemen sesuai instansi, company code, nama cabang, status aktif dan non aktif'
      },
      {
        value: 3,
        label:
          'Data departemen sesuai instansi, company code, status aktif dan non aktif'
      },
      {
        value: 4,
        label: 'Data departemen sesuai instansi, status aktif dan non aktif'
      }
    ],
    dataNoCode: [],
    isModalShown: false,
    image: null,
    diagrams: {},
    idBuildingBlockUsed: null,
    isCompleted: false,
    selected: null,
    optionsUnit: [],
    optionsIK: [],
    optionsIndexProbis: [],
    optionsDirectorate: [],
    optionsDivision: [],
    optionsDepartment: [],
    optionsApplicable: [],
    optionsIndexLevelOne: [],
    optionsIndexLevelTwo: [],
    applicableFor: null,
    department: null,
    division: null,
    directorate: null,
    units: [],
    countingIndex: 'xx',
    countingRevision: 'xx',
    existingProcedureName: null,
    indexLevelOne: null,
    indexLevelTwo: null,
    numberDocumentFormat: '',
    numberDocumentIndex: '',
    optionsProcedure: [],
    docValue: {
      documentNumber: '',
      probisIndex: '',
      directorate: null,
      division: null,
      department: null,
      units: [],
      countingIndex: 'xx',
      countingRevision: 'xx',
      withWorkInsruction: false,
      existingWorkInstruction: null,
      existingProcedureName: null,
      indexLevelOne: null,
      indexLevelTwo: null,
      applicableFor: null
    }
  }),
  computed: {
    isUnitDisabled() {
      return !this.inputVal.department || this.optionsUnit.length === 0
    },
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
    await this.getIndexProbis()

    await this.getDirectorate()
    const filterNoCode = {
      _and: [
        { code: { _eq: '-' } },
        { i_endda: { _eq: '9999-12-31T00:00:00' } },
        { i_com_code: { _in: ['1000', '1310', '1320', '1330', '1340'] } }
      ]
    }
    await this.$axios
      .get(
        '/items/mt_departments?sort=i_com_code&limit=-1&fields=code,name,i_com_code&filter=' +
          JSON.stringify(filterNoCode)
      )
      .then(respons => {
        this.dataNoCode = respons.data.data
      })
    // await this.$axios
    //   .get('/items/mt_departments?filter[department_level][_eq]=1')
    //   .then(response => {
    //     this.optionsDirectorate = response.data.data
    //     this.optionsDirectorate.forEach(element => {
    //       element.label = element.code + ' - ' + element.name
    //     })
    //   })
    await this.getApplicable()
    this.getDataDefault()
    this.getDataDefaultIndex()
    localStorage.setItem(
      'department',
      this.inputVal.department ? JSON.stringify(this.inputVal.department) : []
    )
  },
  methods: {
    async setValueDeptLocal(data = null) {
      localStorage.setItem(
        'department',
        JSON.stringify(this.inputVal.department)
      )
      const array = this.inputVal.department.map(department => department.code)
      await this.$axios
        .get(
          `/items/mt_departments?filter[parent][code][_in]=${array}&limit=-1`
        )
        .then(response => {
          this.optionsUnit = []
          this.optionsUnit = response.data.data
          this.optionsUnit.forEach(element => {
            element.label = element.code + ' - ' + element.name
          })
        })
      if (data) {
        this.inputVal.units = []
        this.inputVal.applicableFor = null
      }
    },
    setValueUnitLocal(data = null) {
      localStorage.setItem('units', JSON.stringify(this.inputVal.units))
      if (data) {
        this.inputVal.applicableFor = null
      }
    },
    closeImage() {
      this.isModalShown = false
    },
    modalDetailImage(data) {
      this.image = data
      this.isModalShown = true
    },
    async getDataDefaultIndex() {
      this.$axios
        .get('/items/building_block_image_versions?sort=-created_at&limit=1')
        .then(response => {
          // console.log('response', response)
          this.diagrams = {
            id: 101,
            name: response.data.data[0]?.name || `Diagram Building Block`,
            isImage: response.data.data[0]?.isImage,
            diagram: response.data.data[0]?.diagram,
            image_base64: response.data.data[0]?.base64_image,
            nodes: [],
            connectors: [],
            dataMap: response.data.data[0].dataMap
          }
          // console.log('data default', this.dataDefault)
        })
      if (this.$route.query.is_renewal) {
        this.inputVal.is_revice = 1
      }
      if (this.$route.query.su_id && this.$route.query.is_renewal) {
        // this.inputVal.old = this.inputVal
        // console.log('value', this.inputVal)
        this.inputVal.old = {
          directorate: JSON.parse(JSON.stringify(this.inputVal.directorate)),
          division: JSON.parse(JSON.stringify(this.inputVal.division)),
          department: JSON.parse(JSON.stringify(this.inputVal.department)),
          numberProbis: Number(
            this.inputVal.documentNumber.split('/')[2].split('.')[1]
          ),
          numberIk: Number(
            this.inputVal.documentNumber.split('/')[2].split('.')[2]
          ),
          numberForm: Number(
            this.inputVal.documentNumber.split('/')[2].split('.')[3]
          ),
          revision: Number(
            this.inputVal.documentNumber.split('/')[3].split('-')[0]
          ),
          year: Number(
            this.inputVal.documentNumber.split('/')[3].split('-')[1]
          ),
          applicableFor: this.inputVal.applicableFor
        }
        this.getDivision()
        this.getDepartment()
        this.inputVal.countingIndex = 'xx'
        this.inputVal.countingRevision = 'xx'
      }
      if (this.$route.query.is_repo) {
        this.inputVal.is_repo = 1
        await this.$axios
          .get(
            '/items/repo_document_submissions?fields=*.*,multi_department_ids.department_id.*&filter[id]=' +
              this.$route.query.repo_number
          )
          .then(response => {
            const data = response.data.data[0]
            this.inputVal.documentNumber = data.number
            this.inputVal.probisIndex = ''
            this.inputVal.directorate = data.directorate
            this.inputVal.directorate.label =
              data.directorate.code + ' - ' + data.directorate.name
            this.inputVal.division = data.division
            this.inputVal.division.label =
              data.division.code + ' - ' + data.division.name
            this.inputVal.department = data.multi_department_ids.map(item => {
              return {
                ...item.department_id,
                label: item.department_id.code + ' - ' + item.department_id.name
              }
            })
            this.inputVal.countingIndex = 'xx'
            this.inputVal.countingRevision = 'xx'
            this.inputVal.applicableFor = data.scope
            this.inputVal.is_from_repo = 1
            this.inputVal.old = {
              directorate: data.directorate,
              division: data.division,
              department: data.multi_department_ids.map(item => {
                return {
                  ...item.department_id,
                  label:
                    item.department_id.code + ' - ' + item.department_id.name
                }
              }),
              numberProbis: Number(data.number.split('/')[2].split('.')[1]),
              numberIk: Number(data.number.split('/')[2].split('.')[2]),
              numberForm: Number(data.number.split('/')[2].split('.')[3]),
              revision: Number(data.number.split('/')[3].split('-')[0]),
              year: Number(data.number.split('/')[3].split('-')[1]),
              applicableFor: data.scope
            }
            localStorage.setItem(
              'department',
              JSON.stringify(this.inputVal.department)
            )
            this.getDivision()
            this.getDepartment()
          })
      }
    },
    getDataDefault() {
      this.$axios
        .get(
          '/items/building_block_image_versions?sort=created_at&limit=1&filter[company][_eq]=' +
            this.$auth.user.instansi
        )
        .then(response => {
          // console.log('response', response)
          this.idBuildingBlockUsed = response.data.data[0]?.id
          const filter = {
            _and: [
              { version_image: { _eq: this.idBuildingBlockUsed } },
              { level: { _eq: 1 } }
            ]
          }
          this.$axios
            .get(
              '/items/building_blocks?sort=created_at&?filter=' +
                JSON.stringify(filter)
            )
            .then(async res => {
              // console.log(res)
              this.optionsIndexLevelOne = res.data.data
              this.optionsIndexLevelOne.forEach(element => {
                element.label =
                  element.process_id + ' - ' + element.process_name
              })
              await this.optionsIndexLevelOne.sort((a, b) => {
                const nameA = Number(a.process_id) // ignore upper and lowercase
                const nameB = Number(b.process_id) // ignore upper and lowercase
                if (nameA < nameB) {
                  return -1
                }
                if (nameA > nameB) {
                  return 1
                }

                // names must be equal
                return 0
              })
            })
          // console.log('data default', this.dataDefault)
        })
    },
    async onChangeDataMode(mode) {
      this.selectedDataMode = mode
      await this.getDirectorate()
    },
    getModeFilters(translateBranch = false) {
      const mode = this.selectedDataMode
      // Selalu difilter berdasarkan instansi
      const conditions = [{ instansi: { _eq: this.$auth.user.instansi } }]
      // Company code: mode 1, 2, 3
      if ([1, 2, 3].includes(mode)) {
        conditions.push({ i_com_code: { _eq: this.$auth.user.i_com_code } })
      }
      // Nama cabang: mode 1, 2
      if ([1, 2].includes(mode)) {
        if (
          translateBranch &&
          this.$auth.user.i_nama_cabang === 'Kantor Pusat'
        ) {
          // Kantor Pusat mencakup beberapa penamaan (termasuk 'Head Office')
          conditions.push({
            _or: [
              { i_nama_cabang: { _eq: 'Kantor Pusat' } },
              { i_nama_cabang: { _eq: this.$auth.user.i_nama_cabang } },
              { i_nama_cabang: { _eq: 'Head Office' } }
            ]
          })
        } else {
          conditions.push({
            i_nama_cabang: { _eq: this.$auth.user.i_nama_cabang }
          })
        }
      }
      // Status aktif saja: mode 1 (mode lain = aktif & non aktif, tanpa filter)
      if (mode === 1) {
        conditions.push({ is_active: { _eq: true } })
      }
      return conditions
    },
    async getIndexProbis() {
      if (!this.inputVal) {
        this.inputVal = this.docValue
      } else {
        this.docValue = this.inputVal
      }
      await this.$axios.get('/items/business_process_index').then(response => {
        this.optionsIndexProbis = response.data.data
      })
    },
    async getApplicable() {
      await this.$axios
        .get(
          '/items/area_numbering_applies?sort=created_at&filter[instansi][_eq]=' +
            this.$auth.user.instansi
        )
        .then(response => {
          this.optionsApplicable = response.data.data
          this.optionsApplicable.forEach(element => {
            element.label = element.code + ' - ' + element.name
          })
        })
    },
    async getDirectorate() {
      const filter = {
        _and: [
          {
            _or: [
              { i_level_organisasi: { _eq: 2 } },
              { i_level_organisasi: { _eq: 1 } }
            ]
          },
          { i_version: { _nnull: true } },
          ...this.getModeFilters()
        ]
      }
      await this.$axios
        .get(
          '/items/mt_departments?filter=' + JSON.stringify(filter) + '&limit=-1'
        )
        .then(response => {
          this.optionsDirectorate = response.data.data
          this.optionsDirectorate.forEach(element => {
            const werk = element.i_nama_cabang
            const active = element.is_active ? '(aktif)' : '(tidak aktif)'
            element.label =
              element.code + ' - ' + element.name + ' - ' + werk + active
          })
        })
    },
    async getDivision(data = null) {
      let filter
      if (this.$auth.user.instansi === 'PLJM') {
        filter = {
          _and: [
            {
              _or: [
                { i_level_organisasi: { _eq: 1 } },
                { i_level_organisasi: { _eq: 2 } },
                { i_level_organisasi: { _eq: 3 } },
                { i_level_organisasi: { _eq: 4 } }
              ]
            },
            { i_version: { _nnull: true } },
            ...this.getModeFilters(true)
          ]
        }
      } else if (this.$auth.user.instansi === 'PLND') {
        filter = {
          _and: [
            { parent: { code: { _eq: this.inputVal.directorate?.code } } },
            ...this.getModeFilters(true)
          ]
        }
      } else {
        filter = {
          _and: [
            { parent: { code: { _eq: this.inputVal.directorate?.code } } },
            ...this.getModeFilters(true)
          ]
        }
      }
      await this.$axios
        .get(
          '/items/mt_departments?filter=' + JSON.stringify(filter) + '&limit=-1'
        )
        .then(response => {
          this.optionsDivision = response.data.data
          this.optionsDivision.forEach(element => {
            const werk = element.i_nama_cabang
            const active = element.is_active ? '(aktif)' : '(tidak aktif)'
            element.label =
              element.code + ' - ' + element.name + ' - ' + werk + active
          })
        })
      if (data) {
        this.inputVal.division = null
        this.inputVal.department = []
        this.inputVal.units = []
        this.inputVal.applicableFor = null
      }
    },
    async getDepartment(data = null) {
      // console.log(item)
      let filter
      if (this.$auth.user.instansi === 'PLJM') {
        filter = {
          _and: [
            {
              _or: [
                { i_level_organisasi: { _eq: 2 } },
                { i_level_organisasi: { _eq: 3 } },
                { i_level_organisasi: { _eq: 4 } }
              ]
            },
            { i_version: { _nnull: true } },
            ...this.getModeFilters(true)
          ]
        }
      } else if (this.$auth.user.instansi === 'PLND') {
        filter = {
          _and: [
            { code: { _neq: '-' } },
            { parent: { code: { _eq: this.inputVal.division?.code } } },
            ...this.getModeFilters(true)
          ]
        }
      } else {
        filter = {
          _and: [
            { code: { _neq: '-' } },
            { parent: { code: { _eq: this.inputVal.division?.code } } },
            ...this.getModeFilters(true)
          ]
        }
      }
      await this.$axios
        .get(
          '/items/mt_departments?filter=' + JSON.stringify(filter) + '&limit=-1'
        )
        .then(response => {
          this.optionsDepartment = response.data.data
          this.optionsDepartment.forEach(element => {
            const werk = element.i_nama_cabang
            const active = element.is_active ? '(aktif)' : '(tidak aktif)'
            element.label =
              element.code + ' - ' + element.name + ' - ' + werk + active
          })
        })
      if (data) {
        this.inputVal.department = []
        this.inputVal.units = []
        this.inputVal.applicableFor = null
      }
    },
    async getValueDepartmen() {
      const data = `${this.inputVal.division.code}/${this.inputVal.applicableFor.code}/PD.`
      this.numberDocumentFormat = data
      const filter = {
        _and: [
          { status: { code: { _contains: 'PUBLS' } } },
          { document_number: { _icontains: data } }
        ]
      }
      await this.$axios
        .get(
          `/items/file_publishers?fields=*,document_meta.*,submission.*,document_meta.area_numbering_apply.*,document_meta.department_division.*&filter=${JSON.stringify(
            filter
          )}`
        )
        .then(response => {
          // console.log('response', response.data.data)
          this.optionsProcedure = []
          this.optionsProcedure = response.data.data
          this.optionsProcedure.forEach(element => {
            element.procedure_name =
              element.document_meta.judul + ' - ' + element.document_number
          })
        })
    },
    getValue() {
      const data = `${this.inputVal.division?.code}/${
        this.inputVal.applicableFor?.code
      }/FM.${this.inputVal.existingProcedureName?.procedure_number}.${
        this.inputVal.withWorkInsruction
          ? this.inputVal.existingWorkInstruction?.ik_number
          : '00'
      }.XX/XX-${new Date().getFullYear()}`
      this.inputVal.documentNumber = data
      this.inputVal.procedure_number = this.inputVal.existingProcedureName?.procedure_number
      this.inputVal.ik_number = this.inputVal.existingProcedureName?.ik_number
      this.inputVal.formulir_number = this.inputVal.existingProcedureName?.formulir_number
    },
    getIndexLevelTwo(item) {
      // console.log(item)
      const filter = {
        _and: [
          { version_image: { _eq: this.idBuildingBlockUsed } },
          { level: { _eq: 2 } },
          { parent: { _eq: item.process_id } }
        ]
      }
      this.$axios
        .get(
          `/items/building_blocks?sort=created_at&filter=${JSON.stringify(
            filter
          )}`
        )
        .then(async response => {
          if (response.data.data.length) {
            this.optionsIndexLevelTwo = response.data.data
            this.optionsIndexLevelTwo.forEach(element => {
              element.label = element.process_id + ' - ' + element.process_name
            })
            await this.optionsIndexLevelTwo.sort((a, b) => {
              const nameA = Number(a.process_id) // ignore upper and lowercase
              const nameB = Number(b.process_id) // ignore upper and lowercase
              if (nameA < nameB) {
                return -1
              }
              if (nameA > nameB) {
                return 1
              }

              // names must be equal
              return 0
            })
          } else {
            this.optionsIndexLevelTwo = null
          }
        })
    },
    getDocumentIndex() {
      this.docValue.probisIndex = `${
        this.docValue.indexLevelOne.process_id.length === 1
          ? '0' + this.docValue.indexLevelOne.process_id
          : this.docValue.indexLevelOne.process_id
      }.${
        this.docValue.indexLevelTwo.process_id.length === 1
          ? '0' + this.docValue.indexLevelTwo.process_id
          : this.docValue.indexLevelTwo.process_id
      }/${this.docValue.division.code}`
      this.inputVal = this.docValue
      this.isCompleted = true
    },
    unCheckWi() {
      if (this.existingProcedureName) {
        this.getValueIK()
      }
      if (!this.inputVal.withWorkInsruction) {
        this.inputVal.existingWorkInstruction = null
      }
    },
    async getValueIK() {
      // console.log(this.docValue.division)
      // console.log(this.docValue.applicableFor)
      const data = `${this.docValue.division?.code}/${
        this.docValue.applicableFor?.code
      }/IK.${this.existingProcedureName.document_number.split('.')[1]}`
      this.numberDocumentFormat = data
      this.inputVal = []
      const filter = {
        _and: [
          { status: { code: { _contains: 'PUBLS' } } },
          { document_number: { _contains: data } }
        ]
      }
      await this.$axios
        .get(
          `/items/file_publishers?fields=*,document_meta.*,document_meta.area_numbering_apply.*,document_meta.department_division.*&filter=${JSON.stringify(
            filter
          )}`
        )
        .then(response => {
          if (response.data.data.length) {
            this.optionsIK = response.data.data
            this.optionsIK.forEach(element => {
              element.procedure_name =
                element.document_meta.judul + ' - ' + element.document_number
            })
            // this.getValueIndex()
            // this.inputVal.push(data)
          } else {
            this.optionsIK = []
            // this.getValueIndex()
            // this.inputVal.push(data)
          }
        })
    }
  }
}
</script>
