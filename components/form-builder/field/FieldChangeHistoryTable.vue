<template>
  <div>
    <div v-if="!isRenewFromRevice" class="mb-1 d-flex justify-content-end">
      <b-button
        @click="
          idxEdit = null
          isEdit = false
          dialog.form = true
        "
        >Add Data</b-button
      >
    </div>
    <b-modal
      v-model="dialog.form"
      size="xl"
      hide-footer
      hide-header
      no-close-on-backdrop
      no-close-on-esc
    >
      <b-row>
        <b-col>
          <b-form-group>
            <h3>Tambah Deskripsi Evaluasi Perubahan</h3>
            <br />
            <span>TANGGAL PERUBAHAN </span>
            <span>
              <b-form-datepicker
                id="example-datepicker"
                v-model="data.tanggal"
                :disabled="disabled"
                :placeholder="placeholder"
                locale="id"
              />
            </span>
            <br />
            <div>
              <span>HASIL EVALUASI DAN RIWAYAT PERUBAHAN </span>
              <b-form-textarea
                v-model="data.hasilEvaluasiDanRiwayatPerubahan"
              />
            </div>
          </b-form-group>
        </b-col>
      </b-row>

      <b-row>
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
    <b-table
      responsive
      :fields="headers"
      :items="dataTabel"
      empty-text="No data available"
    >
      <template
        v-for="(field, idxField) in fields"
        #[`cell(${field.header})`]="{ item }"
      >
        <div :key="idxField">
          <span v-if="field.type === 'text'">{{ item[field.header] }}</span>
          <div v-else>
            <span v-if="item.type === 'text'"> {{ item.text }}</span>
            <b-img
              v-else
              :src="`${urlDefault}assets/${item.image}`"
              height="50px"
            />
          </div>
        </div>
      </template>
      <template #cell(hasilEvaluasiDanRiwayatPerubahan)="datax">
        <pre
          style="white-space: pre-wrap;word-break: break-word;background-color: white;"
        >
 {{ datax.item.hasilEvaluasiDanRiwayatPerubahan }}</pre
        >
      </template>
      <template #cell(action)="datax">
        <div class="d-flex justify-content-around">
          <feather-icon
            class="text-primary cursor-pointer"
            size="20"
            icon="EditIcon"
            @click="editItems(datax.index, datax.item)"
          />
          <feather-icon
            class="text-danger cursor-pointer"
            size="20"
            icon="TrashIcon"
            @click="deleteItems(datax.index)"
          />
        </div>
      </template>
    </b-table>
  </div>
</template>

<script>
import file from '~/mixins/file'
export default {
  mixins: [file],
  props: {
    // eslint-disable-next-line vue/require-default-prop
    value: {
      type: Array,
      default: () => []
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
      idxEdit: null,
      isEdit: false,
      dialog: {
        form: false
      },
      urlDefault: '',
      file: {},
      dataDefault: null,
      data: {
        no: 0,
        tanggal: '',
        revisiKe: '',
        hasilEvaluasiDanRiwayatPerubahan: ''
      }
    }
  },
  computed: {
    isRenewFromRevice() {
      if (this.$route.query.is_renewal) {
        return true
      } else {
        return false
      }
    },
    isEditable() {
      return this.properties?.editable
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    dataTabel() {
      return this.inputVal
    },
    fields() {
      return (
        this.value?.fields || [
          {
            key: 'no',
            label: 'no',
            header: 'No',
            type: 'text',
            sortable: false
          },
          {
            key: 'tanggal',
            label: 'tanggal',
            header: 'Tanggal',
            type: 'text',
            sortable: true,
            // Variant applies to the whole column, including the header and footer
            variant: 'danger'
          },
          {
            key: 'hasilEvaluasiDanRiwayatPerubahan',
            label: 'hasilEvaluasiDanRiwayatPerubahan',
            header: 'Hasil Evaluasi dan Riwayat Perubahan',
            type: 'text',
            sortable: true,
            // Variant applies to the whole column, including the header and footer
            variant: 'danger'
          },
          {
            key: 'action',
            label: 'action',
            header: 'Aksi',
            type: 'text',
            sortable: true,
            // Variant applies to the whole column, including the header and footer
            variant: 'danger'
          }
        ]
      )
    },
    headers() {
      const temp = this.fields.map(x => x.label)
      return this.isEditable
        ? [{ key: 'action', stickyColumn: true, isRowHeader: true }, ...temp]
        : [...temp]
    },
    form: {
      get() {
        const data = this.fields.map(x => x.header)
        const temp = {}
        data.forEach(x => {
          temp[x] = null
        })
        return temp
      }
    },
    items: {
      get() {
        return this.value?.items || []
      }
    }
  },
  async mounted() {
    // console.log(this.properties)
    if (!this.inputVal) {
      this.inputVal = []
    }
    if (this.$route.query.is_renewal && this.$route.query.is_repo) {
      await this.$axios
        .get(
          '/items/repo_document_submissions?fields=*.*,multi_department_ids.department_id.*&filter[id]=' +
            this.$route.query.repo_number
        )
        .then(response => {
          const datares = response.data.data[0]
          const data = {
            no: this.value ? this.value.length + 1 : 1,
            tanggal: this.data.tanggal,
            revisiKe: this.value ? this.value.length + 1 : 1,
            hasilEvaluasiDanRiwayatPerubahan: `Perubahan dari dokumen ${datares.title} dengan nomor ${datares.number}`
          }
          this.inputVal.push(data)
        })
    } else if (this.$route.query.is_renewal && !this.$route.query.is_repo) {
      await this.$axios
        .get(
          '/items/submissions?fields=*.*,multi_department_ids.department_id.*&filter[id]=' +
            this.$route.query.su_id
        )
        .then(response => {
          const datares = response.data.data[0].data.detail
          const data = {
            no: this.value ? this.value.length + 1 : 1,
            tanggal: this.data.tanggal,
            revisiKe: this.value ? this.value.length + 1 : 1,
            hasilEvaluasiDanRiwayatPerubahan: `Perubahan dari dokumen ${datares.judul.value} dengan nomor ${datares.penomoran_dokumen.value.documentNumber}`
          }
          this.inputVal.push(data)
        })
    }
  },
  methods: {
    resetValue() {
      this.data = {
        no: 0,
        tanggal: '',
        revisiKe: '',
        hasilEvaluasiDanRiwayatPerubahan: ''
      }
      this.idxEdit = null
      this.isEdit = false
      this.dialog.form = false
    },
    addItem() {
      const data = {
        no: this.value ? this.value.length + 1 : 1,
        tanggal: this.data.tanggal,
        revisiKe: this.value ? this.value.length + 1 : 1,
        hasilEvaluasiDanRiwayatPerubahan: this.data
          .hasilEvaluasiDanRiwayatPerubahan
      }
      if (this.isEdit) {
        console.log('edit', this.isEdit)
        this.inputVal.splice(this.idxEdit, 1, this.data)
        // console.log(this.inputVal[this.idxEdit])
        // console.log(this.inputVal)
      } else {
        console.log('push', this.isEdit)
        this.inputVal.push(data)
      }
      this.resetValue()
    },
    deleteItems(key) {
      this.inputVal.splice(key, 1)
    },
    editItems(index, item) {
      this.idxEdit = index
      this.isEdit = true
      console.log(index, item)
      this.data = this.inputVal[index]
      this.dialog.form = true
    },
    cancel() {
      this.idxEdit = null
      this.isEdit = false
      this.resetValue()
    },
    doUpload() {
      // console.log(this.data.imageNotation)
      this.doUploadFile(
        this.data.imageNotation,
        process.env.API_URL + 'files',
        true
      ).then(res => {
        this.isLoading.photo = false
        // console.log(res)
        if (res) {
          this.data.imageId = res.data.data.id
          // console.log(res.data.data.id)
        }
      })
    }
  }
}
</script>
