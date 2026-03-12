<template>
  <b-modal
    id="modal-classification"
    v-model="show"
    title="List of classification"
    size="xl"
    body-class="p-0"
    no-close-on-backdrop
    no-close-on-esc
    hide-footer
  >
    <b-table
      :items="pagedItems"
      :fields="fields"
      select-mode="single"
      selectable
      responsive
      hover
      thead-tr-class="text-center"
      tbody-tr-class="text-center"
      @row-selected="rowSelect"
    >
      <template #cell(name)="data">
        <b-form-input
          :value="data.item.name"
          debounce="700"
          placeholder="fill in name.."
          @update="value => setName(value, data)"
        />
      </template>
      <template #cell(treshold)="data">
        <b-row>
          <b-col class="p-0">
            <v-select
              :value="data.item.treshold.operator"
              dir="ltr"
              :options="operators"
              @input="value => setOperator(value, data)"
            />
          </b-col>
          <b-col class="p-0">
            <b-form-input
              :value="data.item.treshold.value"
              debounce="700"
              placeholder="fill in value.."
              @update="value => setValue(value, data)"
            />
          </b-col>
        </b-row>
      </template>
      <template #cell(alarm)="data">
        <b-form-checkbox
          v-model="data.item.alarm"
          switch
          inline
          @change="value => setAlarm(value, data)"
        >
        </b-form-checkbox>
      </template>
      <template #cell(actions)="data">
        <b-button icon variant="danger" @click="deleteClassification(data)">
          <feather-icon icon="TrashIcon" size="12"></feather-icon>
          <span>Delete</span>
        </b-button>
      </template>
    </b-table>
    <div class="px-2 d-flex justify-content-between">
      <p class="mb-0">
        Showing {{ pageOptions.firstRow }} to {{ pageOptions.lastRow }} of
        {{ classifications.length }} entries
      </p>
      <b-pagination
        v-model="currentPage"
        hide-goto-end-buttons
        :total-rows="filteredItems.length"
        :per-page="limit"
      />
    </div>
  </b-modal>
</template>

<script>
import vSelect from 'vue-select'

export default {
  components: { vSelect },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      currentPage: 1,
      limit: 10,
      fields: ['name', 'treshold', 'alarm', 'actions'],
      operators: ['=', '<', '>', '<=', '>=']
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    field() {
      return this.$store.getters['formEditor/field']
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    classifications() {
      return this.field?.properties.classifications || []
    },
    pageOptions() {
      const lastPageRows = this.filteredItems.length % this.limit
      const lastPage = Math.ceil(this.filteredItems.length / this.limit)
      const firstRow =
        this.currentPage > 1 ? (this.currentPage - 1) * this.limit + 1 : 1

      const calculatedLimit =
        this.filteredItems.length > this.limit
          ? this.limit
          : this.filteredItems.length
      const lastRow =
        lastPage === 1 || this.currentPage < lastPage || lastPageRows === 0
          ? firstRow - 1 + calculatedLimit
          : firstRow - 1 + lastPageRows
      return {
        firstRow: this.filteredItems.length ? firstRow : 0,
        lastRow
      }
    },
    pagedItems() {
      return this.filteredItems.slice(
        this.pageOptions.firstRow - 1,
        this.pageOptions.lastRow
      )
    },
    filteredItems() {
      if (this.filter) {
        const regex = new RegExp(`${this.filter.toLowerCase()}*`)
        return this.classifications.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.classifications
    }
  },
  methods: {
    rowSelect(e) {
      this.$emit('row-selected', e)
    },
    updateClassification(classifications) {
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_PROPERTIES', {
          index: this.fieldSection.index,
          prop: 'classifications',
          value: classifications
        })
      }
    },
    setName(name, { index }) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        name
      })
      this.updateClassification(classifications)
    },
    setAlarm(alarm, { index }) {
      console.log(alarm)
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        alarm
      })
      this.updateClassification(classifications)
    },
    setOperator(operator, { index }) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        treshold: {
          ...classifications[index].treshold,
          operator
        }
      })
      this.updateClassification(classifications)
    },
    setValue(value, { index }) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        treshold: {
          ...classifications[index].treshold,
          value
        }
      })
      this.updateClassification(classifications)
    },
    deleteClassification({ index }) {
      this.$swal({
        title: 'Delete Classification',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>classification</b>?',
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Delete',
        customClass: {
          cancelButton: 'btn btn-primary ml-1',
          confirmButton: 'btn btn-danger'
        },
        buttonsStyling: false
      }).then(result => {
        if (result.value) {
          this.updateClassification(
            this.classifications.filter(
              (data, dataIndex) => dataIndex !== index
            )
          )
        }
      })
    }
  }
}
</script>
<style lang="scss">
#modal-classification .table-responsive {
  overflow: visible;
}
</style>
