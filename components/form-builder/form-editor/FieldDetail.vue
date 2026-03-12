<template>
  <div>
    <b-tabs v-if="isHaveClassification" v-model="fieldTab" fill>
      <b-tab :active="fieldTab === 0" title="Field Detail">
        <div v-if="field" class="px-1 pt-1">
          <div
            v-for="(config, index) in Object.entries(fieldConfig)"
            :key="`config_${index}`"
          >
            <field
              v-if="field.hasOwnProperty(config[0])"
              ref="fieldComp"
              :field-id="field.id"
              :field="config"
            />
            <field-decorator
              v-if="decorators.hasOwnProperty(config[0])"
              :value="config[1]"
              :decorator="config"
              :config="decorators"
              :identifier="properties.identifier"
              :field-id="field.id"
              @input="value => updateDecorator(value, config[0])"
              @update-name="updateName"
            />
            <field-property
              v-else-if="properties.hasOwnProperty(config[0])"
              :property="config"
              :identifier="properties.identifier"
              @input="value => updateProperty(value, config[0])"
            />
          </div>
          <!-- field config -->
        </div>
      </b-tab>
      <b-tab :active="fieldTab === 1" title="Classification">
        <div class="px-1">
          <classification-card
            v-for="(classification, idx) in classifications"
            :key="idx"
            :classification="classification"
            :index="idx"
            class="mb-1"
          />
        </div>
        <b-row class="px-1" align-h="end">
          <b-col md="8">
            <hr
              style="
                height: 0.1rem;
                border-width:0;
                color:darkgray;
                background-color:darkgray"
            />
          </b-col>
          <b-col md="4">
            <b-btn
              block
              class="mb-1"
              variant="primary"
              @click="addClassification"
              ><span class="mdi mdi-plus"
            /></b-btn>
          </b-col>
        </b-row>
      </b-tab>
    </b-tabs>
    <b-tabs v-else-if="isHaveCollection" v-model="fieldTab" fill>
      <b-tab :active="fieldTab === 0" title="Field Detail">
        <div v-if="field" class="px-1">
          <div
            v-for="(config, index) in Object.entries(fieldConfig)"
            :key="`config_${index}`"
          >
            <field
              v-if="field.hasOwnProperty(config[0])"
              ref="fieldComp"
              :field-id="field.id"
              :field="config"
            />
            <field-decorator
              v-if="decorators.hasOwnProperty(config[0])"
              :value="config[1]"
              :decorator="config"
              :config="decorators"
              :identifier="properties.identifier"
              :field-id="field.id"
              @input="value => updateDecorator(value, config[0])"
              @update-name="updateName"
            />
            <field-property
              v-else-if="properties.hasOwnProperty(config[0])"
              :property="config"
              :identifier="properties.identifier"
              @input="value => updateProperty(value, config[0])"
            />
          </div>
          <!-- field config -->
        </div>
      </b-tab>
      <b-tab :active="fieldTab === 1" title="Collections">
        <div v-if="formMode === 'builder'">
          <b-row v-if="collections.length > 0" class="px-1 mb-1">
            <b-col md="9">
              <b-btn
                class="label-grey"
                block
                variant="light"
                size="sm"
                @click="handleAddCollection"
              >
                <span>New Collection</span>
              </b-btn>
            </b-col>
            <b-col md="3">
              <b-btn
                v-b-tooltip.hover.top="'Delete latest collection'"
                block
                class="label-grey"
                variant="light"
                size="sm"
                @click="deleteCollection"
              >
                <span class="mdi mdi-delete-outline text-danger" />
              </b-btn>
            </b-col>
          </b-row>
          <div v-else class="px-1 mb-1">
            <b-btn
              block
              class="label-grey"
              variant="light"
              size="sm"
              @click="addCollection"
            >
              <span>New Collection</span>
            </b-btn>
          </div>
        </div>
        <div class="collection-list">
          <app-collapse>
            <app-collapse-item
              v-for="(val, idx) in collections"
              :key="idx"
              :title="generateLabelCollection(val.selected, idx)"
              class="no-shadow"
            >
              <collection-card
                :collection="val"
                :index="idx"
                :disabled="
                  (idx !== collections.length - 1 && collections.length > 1) ||
                    formMode === 'editor'
                "
                @update-child="updateProperty"
              />
            </app-collapse-item>
          </app-collapse>
        </div>
      </b-tab>
    </b-tabs>
    <div v-else>
      <div class="border-bottom px-1 pb-1">
        <p class="mb-0 font-weight-bolder">Field Detail</p>
      </div>
      <div v-if="field" class="px-1 pt-1">
        <div
          v-for="(config, index) in Object.entries(fieldConfig)"
          :key="`config_${index}`"
        >
          <field
            v-if="field.hasOwnProperty(config[0])"
            ref="fieldComp"
            :field-id="field.id"
            :field="config"
          />
          <field-decorator
            v-if="decorators.hasOwnProperty(config[0])"
            :value="config[1]"
            :decorator="config"
            :config="decorators"
            :identifier="properties.identifier"
            :field-id="field.id"
            @input="value => updateDecorator(value, config[0])"
            @update-name="updateName"
          />
          <field-property
            v-else-if="properties.hasOwnProperty(config[0])"
            :property="config"
            :identifier="properties.identifier"
            @input="value => updateProperty(value, config[0])"
          />
        </div>
        <!-- field config -->
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import AppCollapse from '~/@core/components/app-collapse/AppCollapse.vue'
import AppCollapseItem from '~/@core/components/app-collapse/AppCollapseItem.vue'

export default {
  components: {
    AppCollapse,
    AppCollapseItem
  },
  data() {
    return {
      order: [
        'typeId',
        'name',
        'parameter',
        'label',
        'placeholder',
        'columns',
        'items',
        'rules',
        'min',
        'max',
        'validator',
        'required',
        'dragable',
        'multiple',
        'hideInput',
        'currentTime',
        'currentDate',
        'start',
        'end',
        'unit',
        'conversions',
        // v1.2.0
        // 'prefix',
        // 'appendIcon',
        // 'prependIcon',
        'autofocus',
        // 'dense',
        // 'autohide',
        'dueDate',
        // 'randomize',
        // 'autogrow',
        'textEditor',
        'inputTime',
        'help',
        'remarks'
      ],
      fieldTab: 0,
      collectionList: []
    }
  },
  computed: {
    ...mapGetters('formEditor', ['version']),
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    id() {
      return this.$route.params?.id
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    isBulk() {
      if (this.activeVersion && this.id) {
        return this.activeVersion?.is_bulk
      } else if (!this.id) {
        return this.tempIsBulk
      } else {
        return false
      }
    },
    field() {
      return this.isBulk && this.formMode === 'builder'
        ? this.$store.getters['formEditor/versionField']
        : this.$store.getters['formEditor/field']
    },
    isHaveClassification() {
      return this.field?.properties?.classifications !== undefined
    },
    isHaveCollection() {
      return this.field?.properties?.collections !== undefined
    },
    classifications() {
      return this.field?.properties?.classifications
    },
    collections() {
      return this.field?.properties?.collections
    },
    properties() {
      return this.field.properties
    },
    decorators() {
      return this.properties.decorator
    },
    fieldConfig() {
      return this.order.reduce((carry, item) => {
        if (
          typeof this.properties[item] !== 'undefined' ||
          typeof this.decorators[item] !== 'undefined' ||
          typeof this.field[item] !== 'undefined'
        ) {
          const value = value => {
            if (typeof this.properties[item] !== 'undefined')
              return this.properties[item]
            else if (typeof this.decorators[item] !== 'undefined')
              return this.decorators[item]
            else return this.field[item]
          }
          return {
            ...carry,
            [item]: value(item)
          }
        } else return carry
      }, {})
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    fieldVersion() {
      return this.$store.getters['formEditor/fieldVersion']
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    addClassification() {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.push({
        name: '',
        alarm: false,
        treshold: {
          operator: '',
          value: ''
        }
      })
      this.updateProperty(classifications, 'classifications')
    },
    async getRelations(collection) {
      const relations = await this.$axios.$get(
        `/relations?filter[one_collection][_eq]=${collection}`
      )
      return (
        relations?.data?.map((val, idx) => {
          const item = {
            index: idx,
            name: this.extractCollectionName(val.collection),
            label: `${this.extractCollectionName(val.collection)} (${
              val.field
            })`,
            meta: {
              type: this.isDirectusCollection(val.collection)
                ? 'directus'
                : 'general',
              original: val.collection
            }
          }
          return item
        }) || []
      )
    },
    async getCollections() {
      const collections = await this.$axios.$get(
        '/collections?includeSystemTable=true&filter[schema][_eq]=datacore'
      )
      return (
        collections?.data?.map((val, idx) => {
          const item = {
            index: idx,
            name: this.extractCollectionName(val.collection),
            label: this.extractCollectionName(val.collection),
            meta: {
              type: this.isDirectusCollection(val.collection)
                ? 'directus'
                : 'general',
              original: val.collection
            }
          }
          return item
        }) || []
      )
    },
    handleAddCollection() {
      if (
        this.collections[0].selected.field &&
        this.collections[0].selected.collection
      ) {
        this.addCollection()
      } else {
        this.toast(
          'warning',
          'Please select collection name & header on latest collection'
        )
      }
    },
    async addCollection() {
      let tempCollections = []
      if (this.collections.length > 0) {
        tempCollections = await this.getRelations(
          this.collections[this.collections.length - 1].selected.collection
            ?.meta?.original
        )
        tempCollections = tempCollections.filter(col =>
          this.collectionList.some(
            parentCol => col.meta.original === parentCol.meta.original
          )
        )
      } else {
        tempCollections = await this.getCollections()
        this.collectionList = tempCollections
      }
      const collections = JSON.parse(JSON.stringify(this.collections))
      collections.push({
        label:
          this.collections.length > 0 ? 'related_collection' : 'collection',
        collections: tempCollections,
        fields: [],
        selected: {
          field: null,
          collection: null
        }
      })
      this.updateProperty(collections, 'collections')
    },
    deleteCollection() {
      this.$swal({
        title: 'Delete Collection',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>collection</b>?',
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
          let collections = JSON.parse(JSON.stringify(this.collections))
          collections = collections.filter(
            (val, idx) => idx !== collections.length - 1
          )
          this.updateProperty(collections, 'collections')
        }
      })
    },
    updateDecorator(value, decorator) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_DECORATOR_VERSION_FIELD', {
              prop: decorator,
              value
            })

            this.$store.dispatch('formEditor/setDecoratorChildrens', {
              prop: decorator,
              value
            })
          } else {
            this.$store.commit('formEditor/SET_DECORATOR', {
              index: this.fieldSection.index,
              prop: decorator,
              value
            })

            this.$store.commit('formEditor/SET_DECORATOR_VERSION_FIELD', {
              prop: decorator,
              value
            })
          }
        } else {
          console.log('field index not found')
        }
      } else if (this.fieldSection) {
        this.$store.commit('formEditor/SET_DECORATOR', {
          index: this.fieldSection.index,
          prop: decorator,
          value
        })
      } else {
        console.log('section index not found')
      }
    },
    updateProperty(value, property) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_PROPERTIES_VERSION_FIELD', {
              prop: property,
              value
            })

            this.$store.dispatch('formEditor/setPropertyChildrens', {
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
        }
      }
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_PROPERTIES', {
          index: this.fieldSection.index,
          prop: property,
          value
        })
      }
    },
    isDirectusCollection(collection) {
      return collection.includes('directus_')
    },
    extractCollectionName(collection) {
      return collection.replace('directus_', '')
    },
    generateLabelCollection(selected, index) {
      if (selected.collection) {
        return (
          selected.collection?.name.charAt(0).toUpperCase() +
          selected.collection?.name.slice(1)
        )
      } else {
        return `Collection ${index + 1}`
      }
    },
    checkAndGenerateValue(value, index = 0) {
      const sectionFields = []
      const versionFields = []
      let compareValue = value
      if (index !== 0) compareValue = `${value}_${index}`
      if (this.version) {
        this.version.sections.forEach(section => {
          section.fields.forEach(field => {
            sectionFields.push(field.name)
          })
        })
        this.version.fields.forEach(field => {
          versionFields.push(field.name)
        })
      }
      if (
        sectionFields.includes(compareValue) ||
        versionFields.includes(compareValue)
      ) {
        compareValue = this.checkAndGenerateValue(value, index + 1)
      }

      return compareValue
    },
    updateName({ value, prop }) {
      value = this.checkAndGenerateValue(value)
      this.$refs.fieldComp[0].updateField(value, prop)
    }
  }
}
</script>

<style lang="scss" scoped>
.no-shadow {
  box-shadow: none;
}
.collapse-default .card {
  border-radius: 0.5rem;
}
.collection-list {
  overflow-y: auto;
  height: calc(100vh - 160px);
}
</style>
