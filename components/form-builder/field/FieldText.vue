<template>
  <span>
    <b-form-input
      v-model="inputVal"
      :disabled="disabled"
      :placeholder="placeholder"
    />
  </span>
</template>
<script>
export default {
  props: {
    decorator: {
      type: Object,
      default: () => ({
        label: ''
      })
    },
    value: {
      type: String,
      default: ''
    },
    textEditor: {
      type: Object,
      default: () => ({ size: '', style: '', align: '' })
    },
    disabled: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    }
  },
  computed: {
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        const converted = String(val)
        this.$emit('input', converted)
      }
    },
    placeholder() {
      return this.decorator.placeholder
    }
  },
  async mounted() {
    if (
      this.$route.query.is_renewal &&
      this.$route.query.is_repo &&
      this.title === 'Judul'
    ) {
      await this.$axios
        .get(
          '/items/repo_document_submissions?fields=*.*,multi_department_ids.department_id.*&filter[id]=' +
            this.$route.query.repo_number
        )
        .then(response => {
          const datares = response.data.data[0]
          // const data = {
          //   no: this.value ? this.value.length + 1 : 1,
          //   tanggal: this.data.tanggal,
          //   revisiKe: this.value ? this.value.length + 1 : 1,
          //   hasilEvaluasiDanRiwayatPerubahan: `Perubahan dari dokumen ${datares.title} dengan nomor ${datares.number}`
          // }
          this.inputVal = datares.title
        })
    }
  }
}
</script>
