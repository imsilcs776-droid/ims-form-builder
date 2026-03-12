<template>
  <div>
    <!-- <b-button variant="outline-primary" block @click="openModal">{{
      buttonModalText
    }}</b-button> -->
    <!-- <b-modal v-model="dialog.modal" hide-footer size="xl"> -->
    <div class="d-flex justify-content-end">
      <!-- <b-col cols="10" sm="12" md="10" lg="10">
        <b-button v-if="!inputVal" @click="saveData">Save</b-button>
        <b-button v-if="inputVal" @click="saveDataEdit">Close</b-button>
      </b-col> -->
      <!-- <b-col> -->
      <!-- <b-button variant="primary" @click="generatedata">Generate Data</b-button> -->
      <!-- </b-col> -->
    </div>
    <br />
    <div>
      <!-- <span><strong>*drag untuk memindahkan data</strong></span> -->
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
                    <strong>{{ item.header }}</strong>
                    <b-form-textarea
                      v-model="data[item.key]"
                      :disabled="disabled"
                      rows="3"
                    />
                  </div>
                  <div v-else>
                    <strong>{{ item.header }}</strong>
                    <b-form-input v-model="data[item.key]" :type="item.type" />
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
      <!-- <draggable v-model="inputVal" :disabled="disabled"> -->
      <b-card v-for="(item, index) in inputVal" :key="index">
        <b-row class="mb-1 d-flex">
          <b-col cols="10">
            <label for="input-live">Judul:</label>
            <b-form-input v-model="item.title" placeholder="Masukan Judul" />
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
            <b-button variant="primary" @click="openAddModal(index)"
              >Tambah Data Table</b-button
            >
          </div>
          <b-table-simple hover small caption-top>
            <b-thead head-variant="light">
              <b-tr>
                <b-th
                  v-for="(tableItem, colIndex) in item.field"
                  :key="colIndex"
                  class="p-1"
                  :style="item.thStyle"
                >
                  <div
                    class="d-flex justify-content-between align-items-center"
                  >
                    <strong>{{ tableItem.header }}</strong>
                    <div
                      v-if="
                        tableItem.key !== 'index' && tableItem.key !== 'action'
                      "
                      class="d-flex"
                    />
                  </div>
                </b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(tableItem, colIndex) in item.items" :key="colIndex">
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
                      <b-button v-b-tooltip.hover title="Hapus" variant="link">
                        <feather-icon
                          class="text-danger cursor-pointer"
                          size="20"
                          icon="TrashIcon"
                          @click="deleteItems(index, colIndex)"
                        />
                      </b-button>
                      <b-button
                        v-b-tooltip.hover
                        title="Sisipkan data dibawah"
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
                    <pre
                      :id="
                        fieldIndex +
                          colIndex +
                          'desc' +
                          tableItem[tableField.key]
                      "
                      style="white-space: pre-wrap;word-break: break-word;font-size:small;background-color:#fff; border-color:#fff;"
                    >
                    {{
                        typeof tableItem[tableField.key] !== 'object' &&
                        tableItem[tableField.key] !== null &&
                        tableItem[tableField.key] !== ''
                          ? tableItem[tableField.key]
                          : 'N/A'
                      }}</pre
                    >
                    <b-tooltip
                      :target="
                        fieldIndex +
                          colIndex +
                          'desc' +
                          tableItem[tableField.key]
                      "
                      >{{
                        typeof tableItem[tableField.key] !== 'object' &&
                        tableItem[tableField.key] !== null &&
                        tableItem[tableField.key] !== ''
                          ? tableItem[tableField.key]
                          : ' N/A'
                      }}</b-tooltip
                    >
                  </span>

                  <span v-else>{{
                    typeof tableItem[tableField.key] !== 'object' &&
                    tableItem[tableField.key] !== null &&
                    tableItem[tableField.key] !== ''
                      ? tableItem[tableField.key]
                      : 'N/A'
                  }}</span>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        </div>

        <div v-if="item.type === 'excel'">
          <strong>Versi Excel</strong>
          <div v-if="item.items">
            <b-button variant="primary" @click="saveDataExcel(index)"
              >Simpan Data Versi Excel</b-button
            >
            <ejs-spreadsheet
              :ref="'spreadsheetData'"
              :show-ribbon="true"
              :show-sheet-tabs="false"
              :show-formula-bar="false"
              :allow-wrap-text="false"
              :height="400"
              :width="'85%'"
            >
              <e-sheets class="mb-5">
                <e-sheet :name="'data'" :frozen-rows="1">
                  <e-ranges>
                    <e-range :data-source="item.items" />
                  </e-ranges>
                  <e-columns>
                    <e-column index="0" :width="180"></e-column>
                    <e-column :width="180"></e-column>
                    <e-column :width="180"></e-column>
                    <e-column :width="180"></e-column>
                    <e-column :width="180"></e-column>
                    <e-column :width="180"></e-column>
                    <e-column :width="180"></e-column>
                  </e-columns>
                  <e-rows>
                    <e-row :height="30"></e-row>
                    <e-row>
                      <e-cells>
                        <e-cell :index="0" wrap="true"></e-cell>
                      </e-cells>
                    </e-row>
                    <e-row>
                      <e-cells>
                        <e-cell :index="0" wrap="true"></e-cell>
                      </e-cells>
                    </e-row>
                    <e-row>
                      <e-cells>
                        <e-cell :index="0" wrap="true"></e-cell>
                      </e-cells>
                    </e-row>
                    <e-row>
                      <e-cells>
                        <e-cell :index="0" wrap="true"></e-cell>
                      </e-cells>
                    </e-row>
                  </e-rows>
                </e-sheet>
              </e-sheets>
            </ejs-spreadsheet>
          </div>
        </div>
      </b-card>
      <!-- </draggable> -->
      <b-button variant="link" @click="addData">+ Tambah Data</b-button>
    </div>
    <!-- <ejs-spreadsheet
        v-if="!inputVal"
        ref="spreadsheet"
        :show-ribbon="true"
        :show-sheet-tabs="true"
        :show-formula-bar="true"
        :allow-wrap-text="true"
        :height="450"
      >
      </ejs-spreadsheet>
      <div v-if="inputVal">
        <div v-for="(item, idx) in inputVal" :key="idx" class="mb-5">
          <ejs-spreadsheet
            :ref="`spreadsheet${idx}`"
            :show-ribbon="true"
            :show-sheet-tabs="false"
            :show-formula-bar="true"
            :allow-wrap-text="true"
            :height="400"
            :width="'85%'"
          >
            <h5>{{ item.name }}</h5>
            <e-sheets class="mb-5">
              <e-sheet
                :name="item.title"
                :frozen-rows="1"
                :frozen-columns="1"
                :is-protected="true"
                :protect-settings="{ selectCells: true }"
              >
                <e-ranges>
                  <e-range :data-source="item.value" @input="saveData" />
                </e-ranges>
                <e-columns>
                  <e-column index="0" :width="180"></e-column>
                  <e-column :width="180"></e-column>
                  <e-column :width="180"></e-column>
                  <e-column :width="180"></e-column>
                  <e-column :width="180"></e-column>
                  <e-column :width="180"></e-column>
                  <e-column :width="180"></e-column>
                </e-columns>
                <e-rows>
                  <e-row :height="30"></e-row>
                  <e-row>
                    <e-cells>
                      <e-cell :index="0" wrap="true"></e-cell>
                    </e-cells>
                  </e-row>
                  <e-row>
                    <e-cells>
                      <e-cell :index="0" wrap="true"></e-cell>
                    </e-cells>
                  </e-row>
                  <e-row>
                    <e-cells>
                      <e-cell :index="0" wrap="true"></e-cell>
                    </e-cells>
                  </e-row>
                  <e-row>
                    <e-cells>
                      <e-cell :index="0" wrap="true"></e-cell>
                    </e-cells>
                  </e-row>
                </e-rows>
              </e-sheet>
            </e-sheets>
          </ejs-spreadsheet>
        </div>
      </div> -->
    <!-- </b-modal> -->
    <br />
    <br />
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
    properties: {
      type: Object,
      default: () => ({
        field: [
          {
            key: 'index',
            header: 'No',
            type: 'text',
            thStyle: { width: '1px' }
          },
          {
            key: 'aktor',
            label: 'aktor',
            header: 'Aktor',
            type: 'text',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'input',
            label: 'Input',
            header: 'Input',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'Deskripsi Proses',
            label: 'Deskripsi Proses',
            header: 'Deskripsi Proses',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '60px' }
          },
          {
            key: 'output',
            label: 'Output',
            header: 'Output',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'Tools (System Used)',
            label: 'Tools (System Used)',
            header: 'Tools (System Used)',
            type: 'text',
            thStyle: { width: '10px' },
            sortable: true
          },
          {
            key: 'Service Level Nilai',
            label: 'Service Level Nilai',
            header: 'Service Level Nilai',
            type: 'text',
            thStyle: { width: '10px' },
            sortable: true
          },
          {
            key: 'Service Level Satuan',
            label: 'Service Level Satuan',
            header: 'Service Level Satuan',
            type: 'text',
            thStyle: { width: '5px' },
            sortable: true
          },
          {
            key: 'action',
            label: 'Aksi',
            header: 'action',
            type: 'text',
            thStyle: { width: '4px' },
            sortable: false
          }
        ],
        items: [],
        isData: false,
        decorator: {
          appendIcon: '',
          autofocus: false,
          dense: false,
          label: 'Tanggung Jawab',
          placeholder: 'Isi Penjelasan Prosedure',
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
    // eslint-disable-next-line vue/require-default-prop
    idField: String,
    readonly: Boolean,

    decorator: {
      type: Object,
      default: () => ({
        appendIcon: '',
        autofocus: false,
        dense: false,
        label: 'Tanggung Jawab',
        placeholder: 'Isi RACI',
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
          type: 'data',
          field: [
            {
              key: 'index',
              header: 'No',
              type: 'text',
              thStyle: { width: '1px' }
            },
            {
              key: 'aktor',
              label: 'aktor',
              header: 'Aktor',
              type: 'text',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'input',
              label: 'Input',
              header: 'Input',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'Deskripsi Proses',
              label: 'Deskripsi Proses',
              header: 'Deskripsi Proses',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '60px' }
            },
            {
              key: 'output',
              label: 'Output',
              header: 'Output',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'Tools (System Used)',
              label: 'Tools (System Used)',
              header: 'Tools (System Used)',
              type: 'text',
              thStyle: { width: '10px' },
              sortable: true
            },
            {
              key: 'Service Level Nilai',
              label: 'Service Level Nilai',
              header: 'Service Level Nilai',
              type: 'text',
              thStyle: { width: '10px' },
              sortable: true
            },
            {
              key: 'Service Level Satuan',
              label: 'Service Level Satuan',
              header: 'Service Level Satuan',
              type: 'text',
              thStyle: { width: '5px' },
              sortable: true
            },
            {
              key: 'action',
              label: 'Aksi',
              header: 'action',
              type: 'text',
              thStyle: { width: '4px' },
              sortable: false
            }
          ],
          items: []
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
      isInsertBelow: false,
      isInsertAbove: false,
      dataDiagram: [],
      idxEdit: null,
      colEdit: null,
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
    colAtr() {
      return this.dialog.form && this.inputVal[this.dialog.idx].field
    },
    dataSource: {
      get() {
        return (
          this.properties?.decorator?.fieldValue || {
            label: '',
            value: [{ label: '' }]
          }
        )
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
    }
  },
  watch: {
    dataSource: {
      deep: true,
      handler(val) {
        this.$emit('input', val)
      }
    },
    inputVal: {
      deep: true,
      handler(val) {
        this.$emit('input', val)
      }
    }
  },
  mounted() {
    if (!this.inputVal) {
      this.inputVal = [
        {
          type: 'data',
          field: [
            {
              key: 'index',
              header: 'No',
              type: 'text',
              thStyle: { width: '1px' }
            },
            {
              key: 'aktor',
              label: 'aktor',
              header: 'Aktor',
              type: 'text',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'input',
              label: 'Input',
              header: 'Input',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'Deskripsi Proses',
              label: 'Deskripsi Proses',
              header: 'Deskripsi Proses',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '60px' }
            },
            {
              key: 'output',
              label: 'Output',
              header: 'Output',
              type: 'textarea',
              sortable: true,
              thStyle: { width: '10px' }
            },
            {
              key: 'Tools (System Used)',
              label: 'Tools (System Used)',
              header: 'Tools (System Used)',
              type: 'text',
              thStyle: { width: '10px' },
              sortable: true
            },
            {
              key: 'Service Level Nilai',
              label: 'Service Level Nilai',
              header: 'Service Level Nilai',
              type: 'text',
              thStyle: { width: '10px' },
              sortable: true
            },
            {
              key: 'Service Level Satuan',
              label: 'Service Level Satuan',
              header: 'Service Level Satuan',
              type: 'text',
              thStyle: { width: '5px' },
              sortable: true
            },
            {
              key: 'action',
              label: 'Aksi',
              header: 'action',
              type: 'text',
              thStyle: { width: '4px' },
              sortable: false
            }
          ],
          items: []
        }
      ]
    }
  },
  methods: {
    deleteData(key) {
      this.inputVal.splice(key, 1)
    },
    async saveDataExcel(id) {
      const spreadsheet = await this.$refs.spreadsheetData[id]
      console.log(this.$refs)
      await spreadsheet.saveAsJson().then(async res => {
        const data = await this.convertData(res)
        this.inputVal[id].items = await data[0].value
      })
      this.toast('info', 'Data Tersimpan')
    },
    addData() {
      this.inputVal.push({
        title: '',
        desc: '',
        type: 'data',
        field: [
          {
            key: 'index',
            header: 'No',
            type: 'text',
            thStyle: { width: '1px' }
          },
          {
            key: 'aktor',
            label: 'aktor',
            header: 'Aktor',
            type: 'text',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'input',
            label: 'Input',
            header: 'Input',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'Deskripsi Proses',
            label: 'Deskripsi Proses',
            header: 'Deskripsi Proses',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '60px' }
          },
          {
            key: 'output',
            label: 'Output',
            header: 'Output',
            type: 'textarea',
            sortable: true,
            thStyle: { width: '10px' }
          },
          {
            key: 'Tools (System Used)',
            label: 'Tools (System Used)',
            header: 'Tools (System Used)',
            type: 'text',
            thStyle: { width: '10px' },
            sortable: true
          },
          {
            key: 'Service Level Nilai',
            label: 'Service Level Nilai',
            header: 'Service Level Nilai',
            type: 'text',
            thStyle: { width: '10px' },
            sortable: true
          },
          {
            key: 'Service Level Satuan',
            label: 'Service Level Satuan',
            header: 'Service Level Satuan',
            type: 'text',
            thStyle: { width: '5px' },
            sortable: true
          },
          {
            key: 'action',
            label: 'Aksi',
            header: 'action',
            type: 'text',
            thStyle: { width: '4px' },
            sortable: false
          }
        ],
        items: [],
        textAreaIndex: 0
      })
    },
    addItem() {
      if (this.isInsertBelow) {
        this.inputVal[this.dialog.idx].items.splice(
          this.idxEdit + 1,
          0,
          this.data
        )
        this.isInsertBelow = false
      } else if (this.isInsertAbove) {
        this.inputVal[this.dialog.idx].items.splice(this.idxEdit, 0, this.data)
        this.isInsertAbove = false
      } else if (this.idxEdit || this.idxEdit === 0) {
        this.inputVal[this.dialog.idx].items.splice(this.idxEdit, 1, this.data)
      } else {
        this.inputVal[this.dialog.idx].items.push(this.data)
      }
      this.resetValue()
    },
    resetValue() {
      const obj = { ...this.data }
      for (const prob in obj) {
        obj[prob] = null
      }
      this.data = obj
      this.idxEdit = null
      this.isInsertBelow = false
      this.dialog.form = false
    },
    openModal() {
      this.dialog.modal = true
    },
    created() {
      const spreadsheet = this.$refs.spreadsheet
      spreadsheet.cellFormat(
        { fontWeight: 'bold', textAlign: 'center' },
        'F2:G2'
      )
      spreadsheet.cellFormat(
        { fontWeight: 'bold', textAlign: 'center' },
        'A1:G1'
      )
      // Merging the 5th and 6th row cells across 11th, 12th and 13th column
      spreadsheet.merge('A1:A2', 'Vertically')
      spreadsheet.merge('B1:B2', 'Vertically')
      spreadsheet.merge('C1:C2', 'Vertically')
      spreadsheet.merge('D1:D2', 'Vertically')
      spreadsheet.merge('E1:E2', 'Vertically')
      // Merging the 18th and 19th column cells across 2nd, 3rd and 4th row
      spreadsheet.merge('F1:G1', 'Horizontally')
      // spreadsheet.lockCells('A3:G20', false)
    },
    openAddModal(index) {
      // eslint-disable-next-line prefer-const
      let dataTextarea = {}
      this.inputVal[index].field.forEach(element => {
        if (element.type === 'textarea') {
          dataTextarea[element.key] = ''
        } else {
          dataTextarea[element.key] = ''
        }
      })
      this.data = { ...dataTextarea }
      this.dialog.idx = index
      this.dialog.form = true
    },
    async generatedata() {
      this.inputVal = null
      await this.$axios
        .get(
          `items/diagram_actor_activities?filter[form_id]=${
            this.$route.params.id
          }&filter[bussiness_id]=${
            this.$route.query.bu_id ? this.$route.query.bu_id : -1
          }&filter[submission_id]=${
            this.$route.query.su_id ? this.$route.query.su_id : -1
          }&filter[created_by]=${this.$auth.user.id}&sort=-created_at`
        )
        .then(res => {
          // console.log(res.data.data)
          // const spreadsheet = this.$refs.spreadsheet
          const data = res.data.data[0].data.dataDiagram
          // console.log(data)
          this.inputVal = []
          data.forEach(async (element, idx) => {
            const dataSource = []
            await element.dataActor.map(async (el, index) => {
              await dataSource.push({
                Aktor: el,
                Input: '',
                'Deskripsi Proses': element.dataActivity[index],
                Output: '',
                'Tools (Sistem)': '',
                'Service Level Nilai': '',
                'Service Level Satuan': ''
              })
            })

            // spreadsheet.insertSheet([
            //   {
            //     index: idx,
            //     name: element.title,
            //     ranges: [{ dataSource }],
            //     columns: [
            //       { width: 180 },
            //       { width: 180 },
            //       { width: 180 },
            //       { width: 180 },
            //       { width: 180 },
            //       { width: 180 },
            //       { width: 180 }
            //     ]
            //   }
            // ])
            // spreadsheet.cellFormat(
            //   {
            //     fontWeight: 'bold',
            //     textAlign: 'center',
            //     verticalAlign: 'middle'
            //   },
            //   `${element.title}!A1:G1`
            // )
            // console.log(dataSource)
            await this.inputVal.push({
              title: element.title,
              desc: '',
              type: 'data',
              field: [
                {
                  key: 'index',
                  header: 'No',
                  type: 'text',
                  thStyle: { width: '1px' }
                },
                {
                  key: 'aktor',
                  label: 'aktor',
                  header: 'Aktor',
                  type: 'text',
                  sortable: true,
                  thStyle: { width: '10px' }
                },
                {
                  key: 'input',
                  label: 'Input',
                  header: 'Input',
                  type: 'textarea',
                  sortable: true,
                  thStyle: { width: '10px' }
                },
                {
                  key: 'Deskripsi Proses',
                  label: 'Deskripsi Proses',
                  header: 'Deskripsi Proses',
                  type: 'textarea',
                  sortable: true,
                  thStyle: { width: '60px' }
                },
                {
                  key: 'output',
                  label: 'Output',
                  header: 'Output',
                  type: 'textarea',
                  sortable: true,
                  thStyle: { width: '10px' }
                },
                {
                  key: 'Tools (System Used)',
                  label: 'Tools (System Used)',
                  header: 'Tools (System Used)',
                  type: 'text',
                  thStyle: { width: '10px' },
                  sortable: true
                },
                {
                  key: 'Service Level Nilai',
                  label: 'Service Level Nilai',
                  header: 'Service Level Nilai',
                  type: 'text',
                  thStyle: { width: '10px' },
                  sortable: true
                },
                {
                  key: 'Service Level Satuan',
                  label: 'Service Level Satuan',
                  header: 'Service Level Satuan',
                  type: 'text',
                  thStyle: { width: '5px' },
                  sortable: true
                },
                {
                  key: 'action',
                  label: 'Aksi',
                  header: 'action',
                  type: 'text',
                  thStyle: { width: '4px' },
                  sortable: false
                }
              ],
              items: dataSource,
              textAreaIndex: 0
            })
            // spreadsheet.merge(element.title + '!A1:A2', 'Vertically')
            // spreadsheet.merge(element.title + '!B1:B2', 'Vertically')
            // spreadsheet.merge(element.title + '!C1:C2', 'Vertically')
            // spreadsheet.merge(element.title + '!D1:D2', 'Vertically')
            // spreadsheet.merge(element.title + '!E1:E2', 'Vertically')
            // // Merging the 18th and 19th column cells across 2nd, 3rd and 4th row
            // spreadsheet.merge(element.title + '!F1:G1', 'Horizontally')
            // // spreadsheet.lockCells(element.title + '!A3:G20', false)
          })
        })
    },
    async insertSpreadsheet(idx, title, data) {
      const spreadsheet = this.$refs.spreadsheet
      // console.log('data', data)
      await spreadsheet.insertSheet([
        {
          index: idx,
          name: title.name,
          ranges: [{ data }],
          columns: [
            { width: 180 },
            { width: 180 },
            { width: 180 },
            { width: 180 },
            { width: 180 },
            { width: 90 },
            { width: 90 }
          ]
        }
      ])
      spreadsheet.cellFormat(
        {
          fontWeight: 'bold',
          textAlign: 'center',
          verticalAlign: 'middle'
        },
        `${title}!A1:G1`
      )
    },
    editItems(key, index, item) {
      // console.log(item)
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
    saveData() {
      // console.log(this.$refs.spreadsheet)
      const spreadsheet = this.$refs.spreadsheet
      spreadsheet.saveAsJson().then(async res => {
        const arrayTemp = await this.convertData(res)
        // // const returnObj = { ...res, value: arrayTemp }
        this.$emit('input', arrayTemp)
        this.dialog.modal = false
      })
    },
    saveDataEdit() {
      // this.inputVal.forEach((element, idx) => {
      //   // console.log(this.$refs[`spreadsheet${idx}`])
      //   const spreadsheet = this.$refs[`spreadsheet${idx}`]
      //   spreadsheet.saveAsJson().then(async res => {
      //     const arrayTemp = await this.convertData(res)
      //     // console.log(arrayTemp)
      //   })
      // })

      this.dialog.modal = false
    },
    deleteItems(key, index) {
      this.inputVal[key].items.splice(index, 1)
    },
    convertData(excel) {
      return new Promise((resolve, reject) => {
        const dataFinal = []
        const sheets = excel.jsonObject.Workbook.sheets
        // console.log(excel.jsonObject.Workbook.sheets)
        sheets.forEach((element, idx) => {
          if (element.rows) {
            const rows = element.rows
            // console.log('rows', rows)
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
    }
  }
}
</script>
