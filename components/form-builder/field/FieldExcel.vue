<template>
  <div>
    <div>
      <!-- <b-button variant="outline-primary" block @click="openModal">{{
        buttonModalText
      }}</b-button> -->
      <!-- <b-modal v-model="dialog.modal" hide-footer size="xl"> -->
      <div class="d-flex justify-content-end">
        <!-- <b-col cols="10" sm="12" md="10" lg="10">
          <b-button v-if="!inputVal" @click="saveData">Save</b-button>
          <b-button v-if="inputVal" @click="dialog.modal = false"
            >Close</b-button
          >
        </b-col> -->
        <!-- <b-button variant="primary" @click="generatedata"
          >Generate Data</b-button
        > -->
      </div>
      <b-col cols="12" class="mt-5">
        <span><strong>RASCI MATRIKS</strong></span>
        <figure class="table">
          <table>
            <tbody>
              <tr>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">R</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">=</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">Responsible</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">:</span></span>
                </td>
                <td style="padding:1px;">
                  <span
                    ><span dir="ltr" lang="en-GB"
                      >Pihak yang melaksanakan proses/aktivitas tertentu</span
                    ></span
                  >
                </td>
              </tr>
              <tr>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">A</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">=</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">Accountable</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">:</span></span>
                </td>
                <td style="padding:1px;">
                  <span
                    ><span dir="ltr" lang="en-GB"
                      >Pihak yang memastikan bahwa proses/aktivitas telah
                      selesai dilakukan dengan benar, serta memiliki otoritas
                      untuk mengambil keputusan akhir.</span
                    ></span
                  >
                </td>
              </tr>
              <tr>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">S</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">=</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">Support</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">:</span></span>
                </td>
                <td style="padding:1px;">
                  <span
                    ><span dir="ltr" lang="en-GB"
                      >Pihak yang wajib memberikan input agar pihak
                      "Responsible" dapat menyelesaikan pekerjaannya (umumnya
                      berbentuk input dokumen)</span
                    ></span
                  >
                </td>
              </tr>
              <tr>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">C</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">=</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">Consulted</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">:</span></span>
                </td>
                <td style="padding:1px;">
                  <span
                    ><span dir="ltr" lang="en-GB"
                      >Pihak yang dimintakan saran/pendapat/masukan, sebelum
                      aktivitas dilaksanakan atau keputusan diambil</span
                    ></span
                  >
                </td>
              </tr>
              <tr>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">I</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">=</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">Informed</span></span>
                </td>
                <td style="padding:1px;">
                  <span><span dir="ltr" lang="en-GB">:</span></span>
                </td>
                <td style="padding:1px;">
                  <span
                    ><span dir="ltr" lang="en-GB"
                      >Pihak yang wajib diinformasikan bahwa proses/aktivitas
                      telah dilakukan, atau output telah tersedia</span
                    ></span
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </figure>
        <!-- <span><strong>*drag untuk memindahkan data</strong></span> -->
      </b-col>
      <div>
        <b-modal
          v-model="dialog.form"
          size="xl"
          hide-footer
          hide-header
          no-close-on-backdrop
          no-close-on-esc
        >
          <b-row>
            <b-col cols="12">
              <b-form-group>
                <h3>
                  Masukan Data
                </h3>
                <br />
                <div v-for="(item, index) in colAtr" :key="index">
                  <div v-if="item.key !== 'index' && item.key !== 'action'">
                    <div v-if="item.type === 'textarea'">
                      <b-form-textarea
                        v-model="data[item.key]"
                        :disabled="disabled"
                        rows="3"
                      />
                    </div>
                    <div v-else>
                      <strong>{{ item.header }}</strong>
                      <b-form-input v-model="data[item.key]" />
                    </div>
                    <br />
                  </div>
                </div>
              </b-form-group>
            </b-col>
          </b-row>

          <b-row>
            <b-col cols="4"> </b-col>
            <b-col cols="4">
              <b-button variant="flat" block @click="cancel">Cancel</b-button>
            </b-col>
            <b-col cols="4">
              <b-button block @click="addItem">Save</b-button>
            </b-col>
          </b-row>
        </b-modal>
        <b-modal
          v-model="colDialog.form"
          size="xl"
          hide-footer
          hide-header
          no-close-on-backdrop
          no-close-on-esc
        >
          <b-row>
            <b-col cols="12">
              <b-form-group>
                <h3>
                  Tambah Aktor
                </h3>
                <br />
                <div>
                  <strong>Aktor</strong>
                  <b-form-input v-model="colData.key" />
                  <br />
                  <!-- <strong>Header</strong>
                  <b-form-input v-model="colData.header" />
                  <br />
                  <strong>Label</strong>
                  <b-form-input v-model="colData.label" />
                  <br />
                  <strong>Type</strong>
                  <v-select
                    v-model="colData.type"
                    :options="['text', 'textarea', 'image']"
                    :disabled="disabled"
                    :clearable="false"
                  /> -->
                  <br />
                  <b-alert
                    v-if="colEdit !== null"
                    class="py-1 px-1"
                    show
                    variant="warning"
                    >Warning changing column 'type' will affect column
                    data</b-alert
                  >
                </div>
              </b-form-group>
            </b-col>
          </b-row>

          <b-row>
            <b-col cols="4"> </b-col>
            <b-col cols="4">
              <b-button variant="flat" block @click="closeColDialog"
                >Cancel</b-button
              >
            </b-col>
            <b-col cols="4">
              <b-button block @click="addColumn">Save</b-button>
            </b-col>
          </b-row>
        </b-modal>
        <!-- <draggable v-model="inputVal" :disabled="disabled"> -->
        <b-card v-for="(item, index) in inputVal" :key="index">
          <b-row class="mb-1 d-flex">
            <b-col cols="10">
              <label for="input-live">Judul:</label>
              <b-form-input v-model="item.name" placeholder="Masukan Judul" />
            </b-col>
            <b-col cols="2">
              <b-button
                variant="link"
                :disabled="disabled"
                @click="deleteData(index)"
                ><span class="mdi mdi-close-box-outline" /> Hapus Data
              </b-button>
            </b-col>
          </b-row>

          <!-- <b-form-group v-slot="{ ariaDescribedby }" label="Mode :">
                <b-form-radio-group
                  id="btn-radios-2"
                  v-model="item.type"
                  :options="options"
                  :aria-describedby="ariaDescribedby"
                  button-variant="outline-primary"
                  size="md"
                  name="radio-btn-outline"
                  buttons
                ></b-form-radio-group>
              </b-form-group> -->
          <div v-if="item.type === 'data'">
            <strong>Create Data</strong>
            <div class="mb-1 d-flex justify-content-end">
              <b-button
                v-if="item.isAddEnable"
                class="mr-1"
                variant="outline-primary"
                @click="
                  colDialog.form = true
                  colDialog.idx = index
                "
                >+ Tambah Aktor</b-button
              >
              <b-button variant="primary" @click="openAddModal(index)"
                >Tambah Data Table</b-button
              >
            </div>
            <b-table-simple hover small caption-top :responsive="true">
              <b-thead head-variant="light">
                <b-tr>
                  <b-th
                    v-for="(tableItem, colIndex) in item.field"
                    :key="colIndex"
                    class="p-1"
                  >
                    <div
                      class="d-flex justify-content-between align-items-center"
                    >
                      <strong>{{ tableItem.header }}</strong>
                      <div
                        v-if="
                          tableItem.key !== 'index' &&
                            tableItem.key !== 'activity' &&
                            tableItem.key !== 'action'
                        "
                        class="d-flex"
                      >
                        <feather-icon
                          class="text-primary cursor-pointer"
                          size="20"
                          icon="EditIcon"
                          @click="editCol(index, colIndex, tableItem)"
                        />
                        <feather-icon
                          class="text-danger cursor-pointer ml-1"
                          size="20"
                          icon="TrashIcon"
                          @click="deleteCol(index, colIndex)"
                        />
                      </div>
                    </div>
                  </b-th>
                </b-tr>
              </b-thead>
              <b-tbody>
                <b-tr
                  v-for="(tableItem, colIndex) in item.value"
                  :key="colIndex"
                >
                  <b-td
                    v-for="(tableField, fieldIndex) in item.field"
                    :key="fieldIndex"
                    class="p-1"
                  >
                    <span v-if="tableField.key === 'index'">{{
                      colIndex + 1
                    }}</span>
                    <span v-else-if="tableField.key === 'action'">
                      <div>
                        <b-button v-b-tooltip.hover title="Edit" variant="link">
                          <feather-icon
                            class="text-primary cursor-pointer mr-1"
                            size="20"
                            icon="EditIcon"
                            @click="editItems(index, colIndex, tableItem)"
                          />
                        </b-button>
                        <b-button
                          v-b-tooltip.hover
                          title="Hapus"
                          variant="link"
                        >
                          <feather-icon
                            class="text-danger cursor-pointer"
                            size="20"
                            icon="TrashIcon"
                            @click="deleteItems(index, colIndex)"
                          />
                        </b-button>
                        <b-button
                          v-b-tooltip.hover
                          title="Sisipkan data di bawah"
                          variant="link"
                        >
                          <feather-icon
                            class="text-danger cursor-pointer"
                            size="20"
                            icon="CornerDownLeftIcon"
                            @click="addDataBelow(index, colIndex)"
                          />
                        </b-button>
                        <b-button
                          v-b-tooltip.hover
                          title="Sisipkan data di atas"
                          variant="link"
                        >
                          <feather-icon
                            class="text-danger cursor-pointer"
                            size="20"
                            icon="CornerUpLeftIcon"
                            @click="addDataAbove(index, colIndex)"
                          />
                        </b-button>
                      </div>
                    </span>
                    <span v-else-if="tableField.type === 'image'">
                      <b-img
                        class="object-fit-cover"
                        :src="tableItem[tableField.key + 'Id']"
                        width="150px"
                      />
                    </span>

                    <span v-else-if="tableField.type === 'textarea'">
                      <div
                        v-for="(dataTa, indexTa) in tableItem[tableField.key]"
                        :key="indexTa"
                      >
                        <span>
                          {{ dataTa.text }}
                        </span>
                        <br />
                        <br />
                        <b-img
                          v-if="dataTa.isImage"
                          class="object-fit-cover"
                          :src="dataTa.imageId"
                          width="150px"
                        />
                        <br />
                        <br />
                      </div>
                    </span>

                    <span v-else>{{
                      typeof tableItem[tableField.key] !== 'object' &&
                      tableItem[tableField.key] !== null
                        ? tableItem[tableField.key]
                        : 'Data is Image Format'
                    }}</span>
                  </b-td>
                </b-tr>
              </b-tbody>
            </b-table-simple>
          </div>

          <div v-if="item.type === 'excel'">
            <strong>Versi Excel</strong>
            <div v-if="item.value">
              <b-button variant="primary" @click="saveDataExcel(index)"
                >Simpan Data Versi Excel</b-button
              >
              <ejs-spreadsheet
                :ref="'spreadsheetData'"
                :show-ribbon="true"
                :show-sheet-tabs="false"
                :show-formula-bar="false"
                :allow-wrap-text="true"
                :height="400"
                :width="'85%'"
              >
                <e-sheets class="mb-5">
                  <e-sheet :name="item.name" :frozen-rows="1">
                    <e-ranges>
                      <e-range :data-source="item.value" />
                    </e-ranges>
                  </e-sheet>
                </e-sheets>
              </ejs-spreadsheet>
            </div>
          </div>
        </b-card>
        <!-- </draggable> -->
        <b-button variant="link" @click="addData">+ Tambah Data</b-button>
      </div>

      <!-- </b-modal> -->
    </div>
  </div>
</template>

<script>
// import draggable from 'vuedraggable'
import spreadsheet from '~/mixins/spreadsheet'
export default {
  // components: {
  //   draggable
  // },
  mixins: [spreadsheet],
  props: {
    // eslint-disable-next-line vue/require-default-prop
    idField: String,
    properties: {
      type: Object,
      default: () => ({
        isData: false,
        decorator: {
          appendIcon: '',
          autofocus: false,
          dense: false,
          label: 'Tanggung Jawab',
          placeholder: 'Isi RASCI',
          prependIcon: '',
          prefix: '',
          min: 0,
          max: 99999999999,
          fields: [],
          fieldValue: []
        },
        classifications: [],
        unit: {
          enabled: false,
          name: ''
        },
        conversions: {
          enabled: false,
          units: []
        },
        textEditor: {
          size: '',
          style: '',
          align: ''
        },
        validator: {
          enabled: false,
          required: false
        },
        inputTime: {
          enabled: false
        },
        tool: {
          id: ''
        },
        help: {
          enabled: false,
          image: '',
          description: ''
        },
        remarks: {
          enabled: false
        },
        dragable: false,
        autohide: false,
        cols: 12,
        identifier: 'spreadsheet'
      })
    },
    decorator: {
      type: Object,
      default: () => ({
        appendIcon: '',
        autofocus: false,
        dense: false,
        label: 'Tanggung Jawab',
        placeholder: 'Isi RASCI',
        prependIcon: '',
        prefix: '',
        min: 0,
        max: 99999999999,
        fields: [],
        fieldValue: []
      })
    },
    textEditor: {
      type: Object,
      default: () => ({ size: '', style: '', align: '' })
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: Array,
      default: () => [
        {
          name: 'diagram0',
          type: 'data',
          isAddEnable: true,
          field: [
            { key: 'index', header: 'No', type: 'text' },
            {
              key: 'activity',
              label: 'Aktivitas',
              header: 'Aktivitas',
              type: 'text',
              sortable: true
            },
            {
              key: 'action',
              label: 'Aksi',
              header: 'action',
              type: 'text',
              sortable: false
            }
          ],
          value: []
        }
      ]
    }
  },
  data() {
    return {
      options: [
        { text: 'Data Tabel', value: 'data' },
        { text: 'Excel', value: 'excel' }
      ],
      dataDiagram: [],
      idxEdit: null,
      colEdit: null,
      isInsertBelow: false,
      isInsertAbove: false,
      file: null,
      dialog: {
        idx: 0,
        form: false,
        modal: false
      },
      data: {},
      colDialog: {
        idx: 0,
        form: false
      },
      colData: {
        key: '',
        header: '',
        label: '',
        type: ''
      }
    }
  },
  computed: {
    buttonModalText() {
      return this.properties?.decorator?.placeholder || 'Open Modal'
    },
    dataSource: {
      get() {
        return this.properties?.decorator?.fieldValue || []
      },
      set(val) {
        // eslint-disable-next-line vue/no-mutating-props
        return (this.properties.decorator.fieldValue = val)
      }
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    colAtr() {
      return this.dialog.form && this.inputVal[this.dialog.idx].field
    },
    items: {
      get() {
        return this.value?.value || []
      }
    }
  },
  watch: {
    dataSource: {
      deep: true,
      handler(val) {
        this.$emit('input', val)
      }
    }
  },
  async mounted() {
    await this.loadSpreadsheet()
    if (!this.inputVal) {
      this.inputVal = [
        {
          name: '',
          type: 'data',
          isAddEnable: true,
          field: [
            { key: 'index', header: 'No', type: 'text' },
            {
              key: 'activity',
              label: 'Aktivitas',
              header: 'Aktivitas',
              type: 'text',
              sortable: true
            },
            {
              key: 'action',
              label: 'Aksi',
              header: 'action',
              type: 'text',
              sortable: false
            }
          ],
          value: []
        }
      ]
    }
  },
  methods: {
    async saveDataExcel(id) {
      const spreadsheet = await this.$refs.spreadsheetData[id]
      // console.log(this.$refs)
      await spreadsheet.saveAsJson().then(async res => {
        const data = await this.convertData(res)
        this.inputVal[id].value = await data[0].value
      })
      this.toast('info', 'Data Tersimpan')
    },
    onChange(event) {
      this.file = event.target.files ? event.target.files[0] : null
      // console.log(this.file)
    },
    // async saveData(index, data) {
    //   this.inputVal[index].dataExcel = await data
    //   // console.log(this.inputVal[index].dataExcel)
    //   this.dialog.modal = false
    // },
    // convertData(excel) {
    //   return new Promise((resolve, reject) => {
    //     const sheets = excel.jsonObject.Workbook.sheets[0]
    //     const rows = sheets.rows
    //     // console.log(rows)
    //     const initObject = rows[0].cells.reduce((r, a, i) => {
    //       r[a.value] = null
    //       return r
    //     }, {})
    //     const arraySheet = []
    //     for (let i = 1; i < rows.length; i++) {
    //       const temp = Object.assign({}, initObject)
    //       let idx = 0
    //       for (const prop in temp) {
    //         temp[prop] = rows[i]?.cells[idx]?.value || ''
    //         idx++
    //       }
    //       if (rows[i]) {
    //         arraySheet.push(temp)
    //       }
    //     }
    //     // console.log(arraySheet)
    //     resolve(arraySheet)
    //   })
    // },
    log(msg) {
      console.log(msg)
    },
    resetValue() {
      const obj = { ...this.data }
      for (const prob in obj) {
        obj[prob] = null
      }
      this.data = obj
      this.idxEdit = null
      this.dialog.form = false
    },
    resetColData() {
      this.colData = {
        key: '',
        header: '',
        label: '',
        type: ''
      }
      this.colEdit = null
      this.colDialog.form = false
    },
    addData() {
      this.inputVal.push({
        title: '',
        desc: '',
        type: 'data',
        isAddEnable: true,
        field: [
          { key: 'index', header: 'No', type: 'text' },
          {
            key: 'activity',
            label: 'Aktivitas',
            header: 'Aktivitas',
            type: 'text',
            sortable: true
          },
          {
            key: 'action',
            label: 'Aksi',
            header: 'action',
            type: 'text',
            sortable: false
          }
        ],
        value: [],
        textAreaIndex: 0
      })
    },
    deleteData(key) {
      this.inputVal.splice(key, 1)
    },
    addItem() {
      if (this.isInsertBelow) {
        this.inputVal[this.dialog.idx].value.splice(
          this.idxEdit + 1,
          0,
          this.data
        )
        this.isInsertBelow = false
      } else if (this.isInsertAbove) {
        this.inputVal[this.dialog.idx].value.splice(this.idxEdit, 0, this.data)
        this.isInsertAbove = false
      } else if (this.idxEdit || this.idxEdit === 0) {
        this.inputVal[this.dialog.idx].value.splice(this.idxEdit, 1, this.data)
      } else {
        this.inputVal[this.dialog.idx].value.push(this.data)
      }
      this.resetValue()
    },
    deleteTextArea(key, index) {
      // eslint-disable-next-line prefer-const
      let dataTextarea = { ...this.data }
      dataTextarea[key].splice(index, 1)
      this.data = { ...dataTextarea }
    },
    addColumn() {
      this.colData = {
        key: this.colData.key,
        header: this.colData.key,
        label: this.colData.key,
        type: 'text'
      }
      if (this.colEdit || this.colEdit === 0) {
        if (
          this.colData.key !==
          this.inputVal[this.colDialog.idx].field[this.colEdit].key
        ) {
          this.inputVal[this.colDialog.idx].value.forEach(element => {
            const oldKey = this.inputVal[this.colDialog.idx].field[this.colEdit]
              .key
            element[this.colData.key] = element[oldKey]
            if (this.colData.type === 'image') {
              element[this.colData.key + 'Id'] = element[oldKey + 'Id']
            }
          })
        }
        this.inputVal[this.colDialog.idx].field.splice(
          this.colEdit,
          1,
          this.colData
        )
      } else if (this.inputVal[this.colDialog.idx].field.length > 6) {
        const arrayb = [
          this.inputVal[this.colDialog.idx].field[0],
          this.inputVal[this.colDialog.idx].field[1],
          this.colData,
          this.inputVal[this.colDialog.idx].field[6]
        ]
        this.inputVal[this.colDialog.idx].isAddEnable = false
        this.inputVal.splice(this.colDialog.idx + 1, 0, {
          type: 'data',
          isAddEnable: true,
          name: this.inputVal[this.colDialog.idx].name + '(2)',
          field: arrayb,
          value: this.inputVal[this.colDialog.idx].value
        })
      } else if (this.inputVal[this.colDialog.idx].field.length < 7) {
        this.inputVal[this.colDialog.idx].field.splice(
          this.inputVal[this.colDialog.idx].field.length - 1,
          0,
          this.colData
        )
      }
      if (this.colData.type === 'image') {
        this.data = {
          ...this.data,
          [this.colData.key]: null,
          [this.colData.key + 'Id']: ''
        }
      }
      this.resetColData()
    },
    addMoreTextarea(itemKey) {
      this.data[itemKey].push({
        text: '',
        isImage: false,
        image: null,
        imageId: null
      })
    },
    deleteItems(key, index) {
      this.inputVal[key].value.splice(index, 1)
    },
    deleteCol(key, index) {
      this.inputVal[key].field.splice(index, 1)
      this.inputVal[key].value.splice(index, 1)
      if (this.inputVal[key].field.length < 7) {
        this.inputVal[key].isAddEnable = true
      }
    },
    editItems(key, index, item) {
      this.dialog.idx = key
      this.idxEdit = index
      for (const k in item) this.data[k] = item[k]
      this.dialog.form = true
    },
    addDataBelow(key, index, item) {
      this.dialog.idx = key
      this.idxEdit = index
      for (const k in item) this.data[k] = item[k]
      this.dialog.form = true
      this.isInsertBelow = true
    },
    addDataAbove(key, index, item) {
      this.dialog.idx = key
      this.idxEdit = index
      for (const k in item) this.data[k] = item[k]
      this.dialog.form = true
      this.isInsertAbove = true
    },
    editCol(key, index, item) {
      const itemData = { ...item }
      this.colDialog.idx = key
      this.colEdit = index
      this.colData = { ...itemData }
      this.colDialog.form = true
    },
    cancel() {
      this.idxEdit = null
      this.resetValue()
    },
    closeColDialog() {
      this.colDialog.form = false
      this.resetColData()
    },
    doUploadLocal(key) {
      const reader = new FileReader()
      reader.readAsDataURL(this.data[key])
      reader.onload = () => {
        this.data[key + 'Id'] = reader.result
      }
      reader.onerror = function(error) {
        console.log('Error: ', error)
      }
    },
    doUploadImage(key) {
      const reader = new FileReader()
      reader.readAsDataURL(this.inputVal[key].dataImage)
      reader.onload = () => {
        this.inputVal[key].dataImageBase64 = reader.result
      }
      reader.onerror = function(error) {
        console.log('Error: ', error)
      }
    },

    doUploadTextArea(itemKey, index) {
      // eslint-disable-next-line prefer-const
      let dataTextArea = { ...this.data }
      const reader = new FileReader()
      reader.readAsDataURL(dataTextArea[itemKey][index].image)
      reader.onload = () => {
        dataTextArea[itemKey][index].imageId = reader.result
      }
      reader.onerror = function(error) {
        console.log('Error: ', error)
      }
      this.data = { ...dataTextArea }
    },
    openAddModal(index) {
      // eslint-disable-next-line prefer-const
      let dataTextarea = {}
      this.inputVal[index].field.forEach(element => {
        if (element.type === 'textarea') {
          dataTextarea[element.key] = []
          dataTextarea[element.key].push({
            text: '',
            isImage: false,
            image: null,
            imageId: null
          })
        } else if (element.type === 'image') {
          dataTextarea[element.key] = null
          dataTextarea[element.key + 'Id'] = null
        } else {
          dataTextarea[element.key] = ''
        }
      })
      this.data = { ...dataTextarea }
      this.dialog.idx = index
      this.dialog.form = true
    },
    insertExcel(idx, title, property) {
      const dataSource = property

      const spreadsheet = this.$refs.spreadsheetraci
      spreadsheet.insertSheet([
        {
          index: idx,
          name: title,
          ranges: [{ dataSource }]
        }
      ])
      // spreadsheet.cellFormat(
      //   {
      //     fontWeight: 'bold',
      //     textAlign: 'center',
      //     verticalAlign: 'middle'
      //   },
      //   `${title}!A1:G1`
      // )
    },
    openModal() {
      this.dialog.modal = true
      if (this.value) {
        this.dataSource = this.value
      } else {
        // this.generatedata()
      }
    },
    created() {
      const spreadsheetraci = this.$refs.spreadsheetraci
      spreadsheetraci.cellFormat(
        { fontWeight: 'bold', textAlign: 'center' },
        'A1:Z1'
      )

      // spreadsheetraci.lockCells('A2:Z40', false)
    },
    generatedata() {
      this.inputVal = null
      this.$axios
        .get(
          `items/diagram_actor_activities?filter[form_id]=${
            this.$route.params.id
          }&filter[bussiness_id]=${
            this.$route.query.bu_id ? this.$route.query.bu_id : -1
          }&filter[submission_id]=${
            this.$route.query.su_id ? this.$route.query.su_id : -1
          }&filter[created_by]=${this.$auth.user.id}&sort=-created_at`
        )
        .then(async res => {
          const data = res.data.data[0].data.dataDiagram
          // console.log(data)
          this.inputVal = []
          await data.forEach(async (element, idx) => {
            const property = await this.dataToExcel(element)
            const header = await this.dataToHeader(property)
            const totaldata = header.length / 7
            if (totaldata >= 1) {
              const arraya = []
              for (let i = 0; i < totaldata; i++) {
                const arrayb = []
                for (let d = 1; d < 7; d++) {
                  if (d === 1) {
                    arrayb.push(header[Object.keys(header)[0]])
                  }
                  if (d === 1 && i > 0) {
                    arrayb.push(header[Object.keys(header)[1]])
                  }

                  if (header[Object.keys(header)[i * 7 + d]]) {
                    arrayb.push(header[Object.keys(header)[i * 6 + d]])
                    console.log(arrayb)
                  }
                  if (d === 6 && i < totaldata - 1) {
                    arrayb.push({
                      key: 'action',
                      label: 'Aksi',
                      header: 'action',
                      type: 'text',
                      sortable: false
                    })
                  }
                }
                arraya.push(arrayb)
                console.log(arraya)
                this.inputVal.push({
                  type: 'data',
                  isAddEnable: true,
                  name: element.title + i + 1,
                  field: arrayb,
                  value: property
                })
                // arraya.push(header[Object.keys(header)[1]])
              }
            } else {
              this.inputVal.push({
                type: 'data',
                isAddEnable: true,
                name: element.title,
                field: header,
                value: property
              })
            }

            // this.dataSource.push(property)
            // console.log('firstproperty', property)
            // console.log(this.dataSource)

            // spreadsheetraci.cellFormat(
            //   {
            //     fontWeight: 'bold',
            //     textAlign: 'center',
            //     textJustify: 'center'
            //   },
            //   'A1:Z1'
            // )
            // console.log(`property${idx}`, property)
            await this.insertExcel(idx, element.title, property)
            // spreadsheetraci.cellFormat(
            //   {
            //     fontWeight: 'bold',
            //     textAlign: 'center',
            //     verticalAlign: 'middle'
            //   },
            //   `${element.title}!A1:G1`
            // )

            // spreadsheetraci.lockCells('A2:Z40', false)
          })
        })
    },
    saveData() {
      const spreadsheetraci = this.$refs.spreadsheetraci
      spreadsheetraci.saveAsJson().then(async res => {
        const arrayTemp = await this.convertData(res)
        // console.log('arrayTemp', arrayTemp)
        // const returnObj = { ...res, value: arrayTemp }
        // console.log(returnObj)
        this.$emit('input', arrayTemp)
        this.dialog.modal = false
      })
    },
    convertData(excel) {
      return new Promise((resolve, reject) => {
        const dataFinal = []
        const sheets = excel.jsonObject.Workbook.sheets
        // console.log(excel.jsonObject.Workbook.sheets)
        sheets.forEach((element, idx) => {
          if (element.rows) {
            const rows = element.rows
            const initObject = rows[0].cells.reduce((r, a, i) => {
              r[a.value] = null
              return r
            }, {})
            const arraySheet = []
            for (let i = 1; i < rows.length; i++) {
              const temp = Object.assign({}, initObject)
              let idx = 0
              for (const prop in temp) {
                temp[prop] = rows[i]?.cells[idx]?.value || ''
                idx++
              }
              if (rows[i]) {
                arraySheet.push(temp)
              }
            }
            dataFinal.push({
              name: element.name,
              value: arraySheet
            })
            // console.log(dataFinal)
          }
        })
        resolve(dataFinal)
      })
    },
    dataToExcel(element) {
      return new Promise((resolve, reject) => {
        const property = []
        element.dataActivity.forEach((el, index) => {
          // console.log(el)
          const value = {}
          value.activity = el
          element.dataActor.forEach(elm => {
            value[elm] = ' '
            // console.log('value', value)
          })
          // if (element.dataActivity.length === index + 1) {
          // }
          // console.log('val', value)
          property.push(value)
          // console.log('property', property)
        })
        // console.log(arraySheet)
        resolve(property)
      })
    },
    dataToHeader(element) {
      return new Promise((resolve, reject) => {
        const property = []
        // console.log('element', element)
        Object.keys(element[0]).forEach((el, index) => {
          if (index === 0) {
            property.push({ key: 'index', header: 'No', type: 'text' })
          }
          // console.log(el)
          property.push({
            key: el,
            label: el,
            header: el,
            type: 'text',
            sortable: true
          })
          if (index + 1 === Object.keys(element[0]).length) {
            property.push({
              key: 'action',
              label: 'Aksi',
              header: 'action',
              type: 'text',
              sortable: false
            })
          }
          // console.log('property', property)
        })
        // console.log(arraySheet)
        resolve(property)
      })
    }
  }
}
</script>
