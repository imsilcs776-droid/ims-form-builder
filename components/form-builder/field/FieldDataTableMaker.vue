<template>
  <div>
    <b-modal
      v-model="dialog.form"
      hide-footer
      hide-header
      no-close-on-backdrop
      no-close-on-esc
    >
      <b-row>
        <b-col cols="12">
          <b-form-group>
            <h3>
              Tambah Data
            </h3>
            <br />
            <div v-for="(item, index) in colAtr" :key="index">
              <div v-if="item.key !== 'index' && item.key !== 'action'">
                <div v-if="item.type === 'image'">
                  <strong>{{ item.header }}</strong>
                  <b-form-file
                    v-model="data[item.key]"
                    accept=".jpg, .png,
                  .jpeg"
                    placeholder="Choose a file or drop it here..."
                    drop-placeholder="Drop file here..."
                    @input="doUploadLocal(item.key)"
                  />
                  <b-img
                    v-if="data[item.key + 'Id'] !== null"
                    :src="data[item.key + 'Id']"
                    height="100px"
                  />
                </div>
                <div v-else-if="item.type === 'textarea'">
                  <strong>{{ item.header }}</strong>
                  <div v-for="(ta, indexTa) in data[item.key]" :key="indexTa">
                    <b-form-textarea
                      v-model="ta.text"
                      :disabled="disabled"
                      rows="3"
                    />
                    <div class="d-flex jus justify-content-between">
                      <label class="my-1">
                        <input
                          :id="indexTa"
                          v-model="ta.isImage"
                          type="checkbox"
                          place
                        />
                        Use Image
                      </label>
                      <b-button
                        variant="link"
                        :disabled="disabled"
                        @click="deleteTextArea(item.key, indexTa)"
                        ><span class="mdi mdi-close-box-outline" /> Hapus
                      </b-button>
                    </div>
                    <div v-if="ta.isImage === true">
                      <b-form-file
                        v-model="ta.image"
                        accept=".jpg, .png, .jpeg"
                        placeholder="Choose a file or drop it here..."
                        drop-placeholder="Drop file here..."
                        @input="doUploadTextArea(item.key, indexTa)"
                      />
                      <b-img
                        v-if="ta.isImage === true && ta.imageId !== null"
                        :src="ta.imageId"
                        class="mt-1"
                        height="100px"
                      />
                    </div>
                    <br />
                  </div>
                  <b-button variant="primary" @click="addMoreTextarea(item.key)"
                    >Tambah</b-button
                  >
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
          <b-button :disabled="isUploading" block @click="addItem"
            >Save</b-button
          >
        </b-col>
      </b-row>
    </b-modal>

    <b-modal
      v-model="colDialog.form"
      hide-footer
      hide-header
      no-close-on-backdrop
      no-close-on-esc
    >
      <b-row>
        <b-col cols="12">
          <b-form-group>
            <h3>
              Tambah Kolom
            </h3>
            <br />
            <div>
              <strong>Key</strong>
              <b-form-input v-model="colData.key" />
              <br />
              <strong>Header</strong>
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
              />
              <br />
              <b-alert
                v-if="colEdit !== null"
                class="py-1 px-1"
                show
                variant="warning"
                >Waning changing column 'type' will affect column data</b-alert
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
          <b-button :disabled="isUploading" block @click="addColumn"
            >Save</b-button
          >
        </b-col>
      </b-row>
    </b-modal>

    <b-card v-for="(item, index) in inputVal" :key="index">
      <div class="mb-1 d-flex justify-content-end">
        <b-button variant="link" :disabled="disabled" @click="deleteData(index)"
          ><span class="mdi mdi-close-box-outline" /> Hapus Data
        </b-button>
      </div>

      <strong>Title</strong>
      <b-form-input v-model="item.title" :disabled="disabled" />
      <br />
      <strong>Description</strong>
      <b-form-textarea
        v-model="item.desc"
        :disabled="disabled"
        rows="3"
        class="my-1"
      />
      <b-form-group v-slot="{ ariaDescribedby }" label="Mode :">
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
      </b-form-group>
      <div v-if="item.type === 'data'">
        <strong>Create Data</strong>
        <div class="mb-1 d-flex justify-content-end">
          <b-button
            class="mr-1"
            variant="outline-primary"
            @click="
              colDialog.form = true
              colDialog.idx = index
            "
            >+ Tambah Kolom</b-button
          >
          <b-button variant="primary" @click="openAddModal(index)"
            >Tambah Data Table</b-button
          >
        </div>

        <b-table-simple hover small caption-top responsive>
          <b-thead head-variant="light">
            <b-tr>
              <b-th
                v-for="(tableItem, colIndex) in item.field"
                :key="colIndex"
                class="p-1"
              >
                <div class="d-flex justify-content-between align-items-center">
                  <strong>{{ tableItem.header }}</strong>
                  <div
                    v-if="
                      tableItem.key !== 'index' && tableItem.key !== 'action'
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
                  <div class="d-flex justify-content-left">
                    <feather-icon
                      class="text-primary cursor-pointer mr-1"
                      size="20"
                      icon="EditIcon"
                      @click="editItems(index, colIndex, tableItem)"
                    />
                    <feather-icon
                      class="text-danger cursor-pointer"
                      size="20"
                      icon="TrashIcon"
                      @click="deleteItems(index, colIndex)"
                    />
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
        <strong>Import Excel</strong>
        <b-button variant="outline-primary" block @click="dialog.modal = true"
          >Upload Excel</b-button
        >
        <b-modal v-model="dialog.modal" hide-footer size="xl">
          <b-form-file
            :disabled="disabled"
            placeholder="Upload Excel"
            @change="onChange"
          />
          <xlsx-read :file="file">
            <xlsx-json>
              <template #default="{collection}">
                <div>
                  <div class="my-1 d-flex justify-content-end">
                    <b-button @click="saveData(index, collection)"
                      >Save</b-button
                    >
                  </div>
                  <ejs-spreadsheet
                    ref="spreadsheetData"
                    :show-ribbon="false"
                    :show-sheet-tabs="false"
                    :show-formula-bar="true"
                    :allow-wrap-text="true"
                    :height="400"
                    :width="'85%'"
                  >
                    <e-sheets class="mb-5">
                      <e-sheet>
                        <e-ranges>
                          <e-range :data-source="collection" />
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
              </template>
            </xlsx-json>
          </xlsx-read>
        </b-modal>
        <div v-if="item.dataExcel">
          <ejs-spreadsheet
            :ref="'spreadsheetData'"
            :show-ribbon="false"
            :show-sheet-tabs="false"
            :show-formula-bar="true"
            :allow-wrap-text="true"
            :height="400"
            :width="'85%'"
          >
            <e-sheets class="mb-5">
              <e-sheet
                :name="'data'"
                :frozen-rows="1"
                :frozen-columns="1"
                :is-protected="true"
                :protect-settings="{ selectCells: true }"
              >
                <e-ranges>
                  <e-range :data-source="item.dataExcel" />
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
      <div v-if="item.type === 'image'">
        <strong>Upload Image</strong>
        <b-form-file
          v-model="inputVal[index].dataImage"
          accept=".jpg, .png,
                  .jpeg"
          placeholder="Choose a file or drop it here..."
          drop-placeholder="Drop file here..."
          @input="doUploadImage(index)"
        />
        <b-img
          v-if="inputVal[index].dataImageBase64"
          :src="inputVal[index].dataImageBase64"
          width="300px"
          class="mt-1"
        />
      </div>
    </b-card>
    <b-button variant="link" @click="addData">+ Tambah Data</b-button>
  </div>
</template>

<script>
import vSelect from 'vue-select'
import {
  XlsxRead,
  XlsxJson
} from '../../../node_modules/vue-xlsx/dist/vue-xlsx.es.js'
import file from '~/mixins/file'
import spreadsheet from '~/mixins/spreadsheet'

export default {
  components: {
    vSelect,
    XlsxRead,
    XlsxJson
  },
  mixins: [file, spreadsheet],
  props: {
    value: {
      type: Array,
      default: () => [
        {
          title: '',
          desc: '',
          field: [
            { key: 'index', header: 'Index', type: 'text' },
            {
              key: 'aktor',
              label: 'aktor',
              header: 'Aktor',
              type: 'text',
              sortable: true
            },
            {
              key: 'proses',
              label: 'Uraian Proses',
              header: 'Uraian Proses',
              type: 'textarea',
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
          items: []
        }
      ]
    },
    // eslint-disable-next-line vue/require-default-prop
    properties: Object,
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
    }
  },
  data() {
    return {
      options: [
        { text: 'Create Data', value: 'data' },
        { text: 'Import Excel', value: 'excel' },
        { text: 'Upload Image', value: 'image' }
      ],
      idxEdit: null,
      colEdit: null,
      file: null,
      dialog: {
        idx: 0,
        form: false,
        modal: false
      },
      data: {
        image: null,
        imageId: null
      },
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
        return this.value?.items || []
      }
    }
  },
  mounted() {
    if (!this.inputVal) {
      this.inputVal = [
        {
          title: '',
          desc: '',
          type: 'data',
          dataImage: null,
          dataImageBase64: null,
          dataExcel: '',
          field: [
            { key: 'index', header: 'Index', type: 'text' },
            {
              key: 'aktor',
              label: 'aktor',
              header: 'Aktor',
              type: 'text',
              sortable: true
            },
            {
              key: 'proses',
              label: 'Uraian Proses',
              header: 'Uraian Proses',
              type: 'textarea',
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
          items: []
        }
      ]
    }
  },
  methods: {
    onChange(event) {
      this.file = event.target.files ? event.target.files[0] : null
      // console.log(this.file)
    },
    async saveData(index, data) {
      this.inputVal[index].dataExcel = await data
      // console.log(this.inputVal[index].dataExcel)
      this.dialog.modal = false
    },
    convertData(excel) {
      return new Promise((resolve, reject) => {
        const sheets = excel.jsonObject.Workbook.sheets[0]
        const rows = sheets.rows
        // console.log(rows)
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
        // console.log(arraySheet)
        resolve(arraySheet)
      })
    },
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
        header: ''
      }
      this.colEdit = null
      this.colDialog.form = false
    },
    addData() {
      this.inputVal.push({
        title: '',
        desc: '',
        field: [
          { key: 'index', header: 'Index', type: 'text' },
          {
            key: 'aktor',
            label: 'aktor',
            header: 'Aktor',
            type: 'text',
            sortable: true
          },
          {
            key: 'proses',
            label: 'Uraian Proses',
            header: 'Uraian Proses',
            type: 'textarea',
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
        items: [],
        textAreaIndex: 0
      })
    },
    deleteData(key) {
      this.inputVal.splice(key, 1)
    },
    addItem() {
      if (this.idxEdit || this.idxEdit === 0) {
        this.inputVal[this.dialog.idx].items.splice(this.idxEdit, 1, this.data)
      } else {
        this.inputVal[this.dialog.idx].items.push(this.data)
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
      if (this.colEdit || this.colEdit === 0) {
        if (
          this.colData.key !==
          this.inputVal[this.colDialog.idx].field[this.colEdit].key
        ) {
          this.inputVal[this.colDialog.idx].items.forEach(element => {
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
      } else {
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
      this.inputVal[key].items.splice(index, 1)
    },
    deleteCol(key, index) {
      this.inputVal[key].field.splice(index, 1)
      this.inputVal[key].items.splice(index, 1)
    },
    editItems(key, index, item) {
      this.dialog.idx = key
      this.idxEdit = index
      for (const k in item) this.data[k] = item[k]
      this.dialog.form = true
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
    }
  }
}
</script>
