<template>
  <div>
    <b-card>
      <b-row>
        <b-col cols="12" class="mt-1">
          <strong>Ruang Lingkup Bidang :</strong>
          <b-form-textarea
            v-model="data.bidang"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
            @input="inputVal.bidang = data.bidang"
          />
        </b-col>
        <b-col cols="12" class="mt-1">
          <strong>Ruang Lingkup Wilayah :</strong>
          <b-form-textarea
            v-model="data.wilayah"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
            @input="inputVal.wilayah = data.wilayah"
          />
        </b-col>
        <b-col cols="12" class="mt-1">
          <strong>Ruang Lingkup Proses :</strong>
          <b-form-textarea
            v-model="data.proses"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
            @input="inputVal.proses = data.proses"
          />
        </b-col>
      </b-row>
    </b-card>
  </div>
</template>
<script>
export default {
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
        bidang: '',
        wilayah: '',
        proses: ''
      })
    }
  },
  data: () => ({
    data: {
      bidang: '',
      wilayah: '',
      proses: ''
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
  watch: {
    dataInput(value) {
      this.inputVal = value
    }
  },
  mounted() {
    if (!this.inputVal) {
      this.inputVal = {
        bidang: '',
        wilayah: '',
        proses: ''
      }
    } else {
      this.data = this.inputVal
    }
  },

  methods: {}
}
</script>
