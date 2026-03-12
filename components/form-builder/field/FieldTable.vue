<template>
  <div>
    <div class="mb-1 d-flex justify-content-end">
      <b-button
        @click="
          idxEdit = null
          dialog.form = true
        "
        >Add Data</b-button
      >
    </div>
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
              {{
                data.isImage
                  ? 'Tambah Notasi SOP / Term Gambar'
                  : 'Tambah Notasi SOP / Term Text'
              }}
            </h3>
            <br />
            <div v-if="!data.isImage">
              <span>Notasi</span>
              <b-form-input v-model="data.textNotation" />
              <span>Deskripsi</span>
              <b-form-textarea v-model="data.desc" />
            </div>
            <div v-if="data.isImage">
              <span>Notasi</span>
              <b-form-file
                v-model="data.imageNotation"
                accept=".jpg, .png, .jpeg"
                placeholder="Choose a file or drop it here..."
                drop-placeholder="Drop file here..."
                @input="doUpload()"
              />
              <b-img
                v-if="data.imageId"
                :src="`${urlDefault}assets/${data.imageId}`"
                rounded
                width="100px"
              />
              <br />
              <span>Deskripsi :</span>
              <b-form-textarea v-model="data.desc" />
              <b-progress
                v-if="progress && isUploading"
                v-model="progress"
                class="mt-1"
                show-progress
                max="100"
              />
            </div>
          </b-form-group>
        </b-col>
      </b-row>

      <b-row>
        <b-col cols="4">
          <b-form-checkbox
            v-model="data.isImage"
            name="check-button"
            switch
            inline
          >
            <span class="switch-icon-left">
              <span class="mdi mdi-file-image" />
            </span>
            <span class="switch-icon-right">
              <span class="mdi mdi-format-text" />
            </span>
          </b-form-checkbox>
        </b-col>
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
import { v4 as uuidv4 } from 'uuid'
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
      dialog: {
        form: false
      },
      urlDefault: '',
      file: {},
      dataDefault: null,
      data: {
        isImage: false,
        imageNotation: '',
        desc: '',
        textNotation: '',
        imageId: ''
      }
    }
  },
  computed: {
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
            key: 'image',
            label: 'simbol',
            header: 'Notasi SOP / Term',
            type: 'image',
            sortable: false
          },
          {
            key: 'description',
            label: 'Keterangan',
            header: 'description',
            type: 'text',
            sortable: true,
            // Variant applies to the whole column, including the header and footer
            variant: 'danger'
          },
          {
            key: 'action',
            label: 'Aksi',
            header: 'action',
            type: 'text',
            sortable: true,
            // Variant applies to the whole column, including the header and footer
            variant: 'danger'
          }
        ]
      )
    },
    headers() {
      const temp = this.fields.map(x => x.header)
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
  mounted() {
    // console.log(this.properties)
    if (!this.inputVal) {
      this.getDataDefault()
    }
    this.urlDefault = process.env.API_URL
  },
  methods: {
    resetValue() {
      this.data = {
        isImage: false,
        imageNotation: '',
        desc: '',
        textNotation: '',
        imageId: ''
      }
      this.idxEdit = null
      this.dialog.form = false
    },
    addItem() {
      let data = {}
      if (this.data.isImage) {
        data = {
          description: this.data.desc,
          id: uuidv4(),
          image: this.data.imageId,
          text: null,
          type: 'image'
        }
      } else {
        data = {
          description: this.data.desc,
          id: uuidv4(),
          image: '',
          text: this.data.textNotation,
          type: 'text'
        }
      }
      if (this.idxEdit) {
        this.inputVal.splice(this.idxEdit, 1, data)
        // console.log(this.inputVal[this.idxEdit])
        // console.log(this.inputVal)
      } else if (data.type === 'image') {
        this.inputVal.unshift(data)
      } else {
        this.inputVal.push(data)
      }
      this.resetValue()
    },
    deleteItems(key) {
      this.inputVal.splice(key, 1)
    },
    editItems(index, item) {
      this.idxEdit = index
      // console.log(item)
      this.data = {
        isImage: item.type !== 'text',
        imageNotation: '',
        desc: item.description,
        textNotation: item.text,
        imageId: item.image
      }
      this.dialog.form = true
    },
    cancel() {
      this.idxEdit = null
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
    },
    getDataDefault() {
      this.$axios.get('/items/glosary?sort=created_at').then(response => {
        this.dataDefault = response.data.data
        // console.log('data default', this.dataDefault)
        this.inputVal = this.dataDefault
      })
    }
  }
}
</script>
