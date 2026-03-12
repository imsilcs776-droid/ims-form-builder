<template>
  <b-card
    border-variant="secondary"
    bg-variant="transparent"
    no-body
    class="p-1 no-shadow"
  >
    <b-form-group label="Name" label-for="class-name">
      <b-form-input
        id="class-name"
        :value="name"
        placeholder="Input classification name"
        @update="value => setName(value, index)"
      />
    </b-form-group>
    <b-form-group label="Operator" label-for="class-operator">
      <v-select
        id="class-operator"
        :value="operator"
        placeholder="Input classification operator"
        :options="operators"
        @input="value => setOperator(value, index)"
      />
    </b-form-group>
    <b-form-group label="Expected Value" label-for="class-value">
      <b-form-input
        id="class-value"
        :value="value"
        placeholder="Input expected value"
        @update="value => setValue(value, index)"
      />
    </b-form-group>
    <b-row no-gutters class="mb-1">
      <b-col md="4">
        <span>Alarm</span>
      </b-col>
      <b-col md="8">
        <b-form-checkbox
          :id="`class-alarm-${index + 1}`"
          :v-model="alarm"
          :checked="alarm"
          switch
          inline
          @change="value => setAlarm(value, index)"
      /></b-col>
    </b-row>
    <b-row align-h="end">
      <b-col md="6">
        <b-btn
          block
          size="sm"
          variant="outline-danger"
          @click="deleteClassification(index)"
        >
          <span class="mdi mdi-delete" />
          <span>Delete</span>
        </b-btn>
      </b-col>
    </b-row>
  </b-card>
</template>

<script>
import vSelect from 'vue-select'
export default {
  components: {
    vSelect
  },
  props: {
    classification: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      operators: ['=', '<', '>', '<=', '>=']
    }
  },
  computed: {
    name() {
      return this.classification?.name
    },
    operator() {
      return this.classification?.treshold?.operator
    },
    value() {
      return this.classification?.treshold?.value
    },
    alarm: {
      set(val) {
        this.setAlarm(val, this.index)
      },
      get() {
        return this.classification?.alarm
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
    }
  },
  methods: {
    updateProperty(value, property) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_PROPERTIES_VERSION_FIELD', {
              prop: property,
              value
            })
          } else {
            this.$store.commit('formEditor/SET_PROPERTIES_VERSION_FIELD', {
              prop: property,
              value
            })

            this.$store.commit('formEditor/SET_PROPERTIES', {
              index: this.fieldSection.index,
              prop: property,
              value
            })
          }
        } else {
          // console.log('field index not found')
        }
      }
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_PROPERTIES', {
          index: this.fieldSection.index,
          prop: property,
          value
        })
      } else {
        // console.log('section index not found')
      }
    },
    deleteClassification(index) {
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
          this.updateProperty(
            this.classifications.filter(
              (data, dataIndex) => dataIndex !== index
            ),
            'classifications'
          )
        }
      })
    },
    setName(name, index) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        name
      })
      this.updateProperty(classifications, 'classifications')
    },
    setOperator(operator, index) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        treshold: {
          ...classifications[index].treshold,
          operator
        }
      })
      this.updateProperty(classifications, 'classifications')
    },
    setValue(value, index) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        treshold: {
          ...classifications[index].treshold,
          value
        }
      })
      this.updateProperty(classifications, 'classifications')
    },
    setAlarm(alarm, index) {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.splice(index, 1, {
        ...classifications[index],
        alarm
      })
      this.updateProperty(classifications, 'classifications')
    }
  }
}
</script>

<style lang="scss" scoped>
.no-shadow {
  box-shadow: none !important;
}
</style>
