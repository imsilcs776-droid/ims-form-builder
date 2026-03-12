<template>
  <div class="mt-1">
    <b-row>
      <b-col cols="12" class="mt-1">
        <b-card
          v-if="Object.keys(diagrams).length > 0"
          :title="diagrams.name"
          class="mb-1 mt-1"
          border-variant="primary"
          style="min-height:100%;max-height:100%;"
        >
          <b-img
            center
            thumbnail
            fluid
            :src="diagrams.image_base64"
            style="max-height:100%"
            @click="disabledValue ? null : editDiagram()"
          />

          <!-- <div class="text-right">
            <b-button
              variant="link"
              :disabled="disabledValue"
              @click="deleteItems(idx)"
              ><span class="mdi mdi-close-box-outline" /> Hapus
              Diagram</b-button
            >
          </div> -->
        </b-card>
      </b-col>
    </b-row>
    <br />
    <b-button
      v-if="Object.keys(diagrams).length === 0"
      block
      variant="outline-primary"
      @click="
        idxEdit = null
        isModalShown = true
        disabledValue = false
      "
    >
      Buat Diagram
    </b-button>
    <b-button
      v-if="Object.keys(diagrams).length !== 0"
      block
      variant="outline-primary"
      @click="doEditDiagram"
    >
      {{ disabledValue ? 'Edit Diagram' : 'Exit Edit Diagram' }}
    </b-button>
    <!-- <b-button
      class="mb-5"
      block
      variant="link"
      @click="postDataDiagramActorActivity"
    >
      <span>Generate Diagram </span>
    </b-button> -->
    <b-modal
      v-model="isModalShown"
      hide-header
      hide-header-close
      hide-footer
      cancel-title="Discard"
      cancel-variant="text"
      size="xl"
      no-close-on-backdrop
      @close="isModalShown = false"
    >
      <b-col cols="4">
        <b-form-checkbox v-model="isImage" name="check-button" switch inline>
          <span class="switch-icon-left">
            <span class="mdi mdi-file-image" />
          </span>
          <span class="switch-icon-right">
            <span class="mdi mdi-shape-plus" />
          </span>
        </b-form-checkbox>
        <span>
          <strong>
            Mode {{ isImage ? 'Upload Gambar' : 'Buat Diagram' }}</strong
          ></span
        >
      </b-col>
      <div v-if="isImage" id="app">
        <span>Upload Gambar Diagram</span>
        <!-- :disabled="isReadOnly" -->
        <b-form-file
          id="picture"
          ref="file-input"
          v-model="diagramImage"
          accept=".jpg, .png, .jpeg"
          placeholder="Choose a file or drop it here..."
          drop-placeholder="Drop file here..."
          @input="doUpload()"
        />
        <img :src="diagramImageId" height="200px" />
        <div class="mb-1 d-flex justify-content-end">
          <b-button variant="primary" @click="saveDiagram"
            >Save Diagram</b-button
          >
          <b-button
            variant="outline-danger"
            class="ml-1"
            @click="isModalShown = false"
            >Cancel</b-button
          >
        </div>
      </div>
      <div v-if="!isImage" style="width:100%">
        <div class="mb-1 d-flex justify-content-end">
          <b-button variant="primary" @click="saveDiagram"
            >Save Diagram</b-button
          >
          <b-button
            variant="outline-danger"
            class="ml-1"
            @click="isModalShown = false"
            >Cancel</b-button
          >
        </div>
        <div class="mb-1 d-flex justify-content-end">
          <b-form-checkbox
            id="saveAsTemplate"
            v-model="saveAsTemplate"
            name="saveAsTemplate"
            value="accepted"
            :unchecked-value="false"
          >
            Gunakan Sebagai Template
          </b-form-checkbox>
        </div>
        <b-form-input
          v-model="namaDocument"
          placeholder="Masukan Nama Prosedur"
        />
        <div class="sb-mobile-palette-bar">
          <div
            id="palette-icon"
            role="button"
            class="e-ddb-icons1 e-toggle-palette"
          />
        </div>
        <div id="palette-space" class="sb-mobile-palette">
          <ejs-symbolpalette
            id="symbolpalette"
            :expand-mode="expandMode"
            :palettes="palettes"
            :width="palettewidth"
            :height="paletteheight"
            :get-node-defaults="palettegetNodeDefaults"
            :get-symbol-info="getSymbolInfo"
            :symbol-margin="symbolMargin"
            :symbol-height="symbolHeight"
            :symbol-width="symbolWidth"
          />
        </div>
        <div id="diagram-space" ref="gordon" class="sb-mobile-diagram">
          <v-select
            v-model="usedTemplates"
            label="name"
            :options="itemsTemplates"
            :disabled="disabledValue"
            :placeholder="`Ambil Dari Template`"
            :clearable="false"
            @input="changeTemplate"
          />
          <br />
          <div>
            <b-button-group size="sm">
              <b-button @click="justifyText = 'Left'"
                ><span class="mdi mdi-format-align-left"
              /></b-button>
              <b-button @click="justifyText = 'Center'"
                ><span class="mdi mdi-format-align-center"
              /></b-button>
              <b-button @click="justifyText = 'Right'"
                ><span class="mdi mdi-format-align-right"
              /></b-button>
            </b-button-group>

            <label class="text-danger"
              >* Alignment berlaku pada drag component selanjutnya</label
            >
          </div>

          <ejs-diagram
            id="diagram"
            ref="diagramObject"
            :width="width"
            :height="height"
            :nodes="nodes"
            :connectors="connectors"
            :drag-enter="dragEnter"
            :collection-change="collectionChange"
            :tooltip="tooltip"
            :constraints="constraints"
          />
        </div>
      </div>
    </b-modal>
    <div v-if="Object.keys(diagrams).length > 0">
      <div>
        <b-button
          variant="link"
          :disabled="disabledValue"
          @click="addDataLevelOne()"
          ><span class="mdi mdi-plus" /> Tambah Level 1</b-button
        >

        <b-tabs content-class="mt-3" fill>
          <b-tab
            v-for="(lvlone, idx) in diagrams.dataMap.levelOne"
            :key="idx"
            :title="lvlone.process_name"
            active
          >
            <div class="mt-1">
              <b-row>
                <b-col cols="2">
                  <strong>no:</strong>
                  <b-form-input
                    v-model="lvlone.process_id"
                    :disabled="true"
                    type="text"
                  />
                </b-col>
                <b-col cols="10">
                  <strong>Level 1 :</strong>
                  <b-form-input
                    v-model="lvlone.process_name"
                    :disabled="true"
                    type="text"
                  />
                </b-col>
                <b-col cols="6">
                  <small>Successor :</small>
                  <b-form-input
                    v-model="lvlone.successor"
                    :disabled="disabledValue"
                    type="text"
                  />
                </b-col>
                <b-col cols="6">
                  <small>Prodecessor :</small>
                  <b-form-input
                    v-model="lvlone.prodecessor"
                    :disabled="disabledValue"
                    type="text"
                  />
                </b-col>
                <b-col cols="6">
                  <small>Tujuan :</small>
                  <b-form-input
                    v-model="lvlone.purpose"
                    :disabled="disabledValue"
                    type="text"
                  />
                </b-col>
                <b-col cols="6">
                  <small>Ruang Lingkup :</small>
                  <b-form-input
                    v-model="lvlone.scope"
                    :disabled="disabledValue"
                    type="text"
                  />
                </b-col>
                <b-col cols="12">
                  <small>Deskripsi :</small>
                  <b-form-textarea
                    v-model="lvlone.process_description"
                    :disabled="disabledValue"
                    type="text"
                  />
                </b-col>
              </b-row>
            </div>

            <b-button
              variant="link"
              :disabled="disabledValue"
              @click="addDataLevelTwo(lvlone)"
              ><span class="mdi mdi-plus" /> Tambah Level 2</b-button
            >
            <span></span>
            <b-button
              variant="outline-danger"
              :disabled="disabledValue"
              @click="deleteItemsLevelOne(idx)"
              ><span class="mdi mdi-trash-can" /> Hapus Level 1</b-button
            >
            <div
              v-for="(lvltwo, idk) in diagrams.dataMap.levelTwo"
              :key="idk"
              class="ml-1 mt-1"
            >
              <div v-if="lvltwo.parent === lvlone.process_id">
                <b-row>
                  <b-col cols="2">
                    <strong>no:</strong>
                    <b-form-input
                      v-model="lvltwo.process_id"
                      :disabled="true"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="10">
                    <strong>Level 2 :</strong>
                    <b-form-input
                      v-model="lvltwo.process_name"
                      :disabled="true"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="6">
                    <small>Successor :</small>
                    <b-form-input
                      v-model="lvltwo.successor"
                      :disabled="disabledValue"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="6">
                    <small>Prodecessor :</small>
                    <b-form-input
                      v-model="lvltwo.prodecessor"
                      :disabled="disabledValue"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="6">
                    <small>Tujuan :</small>
                    <b-form-input
                      v-model="lvltwo.purpose"
                      :disabled="disabledValue"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="6">
                    <small>Ruang Lingkup :</small>
                    <b-form-input
                      v-model="lvltwo.scope"
                      :disabled="disabledValue"
                      type="text"
                    />
                  </b-col>
                  <b-col cols="12">
                    <small>Deskripsi :</small>
                    <b-form-textarea
                      v-model="lvltwo.process_description"
                      :disabled="disabledValue"
                      type="text"
                    />
                  </b-col>
                </b-row>

                <b-button
                  variant="outline-danger"
                  :disabled="disabledValue"
                  @click="deleteItemsLevelTwo(idk)"
                  ><span class="mdi mdi-trash-can" /> Hapus Level 2</b-button
                >

                <div
                  v-for="(levelthree, idt) in diagrams.dataMap.levelThree"
                  :key="idt"
                  class="ml-1"
                >
                  <div v-if="levelthree.parent === lvltwo.process_id">
                    <b-row>
                      <b-col cols="2">
                        <strong>no:</strong>
                        <b-form-input
                          v-model="levelthree.process_id"
                          :disabled="true"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="10">
                        <strong>Level 3 :</strong>
                        <b-form-input
                          v-model="levelthree.process_name"
                          :disabled="true"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="6">
                        <small>Successor :</small>
                        <b-form-input
                          v-model="levelthree.successor"
                          :disabled="disabledValue"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="6">
                        <small>Prodecessor :</small>
                        <b-form-input
                          v-model="levelthree.prodecessor"
                          :disabled="disabledValue"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="6">
                        <small>Tujuan :</small>
                        <b-form-input
                          v-model="levelthree.purpose"
                          :disabled="disabledValue"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="6">
                        <small>Ruang Lingkup :</small>
                        <b-form-input
                          v-model="levelthree.scope"
                          :disabled="disabledValue"
                          type="text"
                        />
                      </b-col>
                      <b-col cols="12">
                        <small>Deskripsi :</small>
                        <b-form-textarea
                          v-model="levelthree.process_description"
                          :disabled="disabledValue"
                          type="text"
                        />
                      </b-col>
                    </b-row>
                  </div>
                </div>
              </div>
            </div>
          </b-tab>
        </b-tabs>
        <b-row align-v="center" align-h="end" class="mb-2 mt-3">
          <b-col cols="12" md="3" sm="6">
            <b-button
              v-show="!disabledValue"
              block
              variant="primary"
              @click="save"
              >Simpan Untuk Versi Terbaru</b-button
            >
          </b-col>
        </b-row>
      </div>
    </div>
    <b-modal v-model="dataInputLevel1" title="Tambah Level 1">
      <div>
        <b-row>
          <b-col cols="2">
            <strong>no :</strong>
            <b-form-input v-model="addData.process_id" type="number" />
          </b-col>
          <b-col cols="10">
            <strong>Level 1 :</strong>
            <b-form-input v-model="addData.process_name" type="text" />
          </b-col>
          <b-col cols="6">
            <small>Successor :</small>
            <b-form-input
              v-model="addData.successor"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Prodecessor :</small>
            <b-form-input
              v-model="addData.prodecessor"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Tujuan :</small>
            <b-form-input
              v-model="addData.purpose"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Ruang Lingkup :</small>
            <b-form-input
              v-model="addData.scope"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="12">
            <small>Deskripsi :</small>
            <b-form-textarea
              v-model="addData.process_description"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
        </b-row>
      </div>
      <template #modal-footer>
        <div class="w-100">
          <b-button
            variant="primary"
            size="sm"
            class="float-right"
            @click="saveLevelOne"
          >
            Save
          </b-button>
          <b-button
            variant="link"
            size="sm"
            class="float-right"
            @click="dataInputLevel1 = false"
          >
            Cancel
          </b-button>
        </div>
      </template>
    </b-modal>
    <b-modal v-model="dataInputLevel2" title="Tambah Level 2">
      <div>
        <b-row>
          <b-col cols="12">
            <strong>parent id :</strong>
            <b-form-input v-model="addData.parent" disabled type="number" />
          </b-col>
          <br />
          <b-col cols="2">
            <strong>no :</strong>
            <b-form-input v-model="addData.process_id" type="number" />
          </b-col>
          <b-col cols="10">
            <strong>Level 2 :</strong>
            <b-form-input v-model="addData.process_name" type="text" />
          </b-col>
          <b-col cols="6">
            <small>Successor :</small>
            <b-form-input
              v-model="addData.successor"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Prodecessor :</small>
            <b-form-input
              v-model="addData.prodecessor"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Tujuan :</small>
            <b-form-input
              v-model="addData.purpose"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="6">
            <small>Ruang Lingkup :</small>
            <b-form-input
              v-model="addData.scope"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
          <b-col cols="12">
            <small>Deskripsi :</small>
            <b-form-textarea
              v-model="addData.process_description"
              :disabled="disabledValue"
              type="text"
            />
          </b-col>
        </b-row>
      </div>
      <template #modal-footer>
        <div class="w-100">
          <b-button
            variant="primary"
            size="sm"
            class="float-right"
            @click="saveLevelTwo"
          >
            Save
          </b-button>
          <b-button
            variant="link"
            size="sm"
            class="float-right"
            @click="dataInputLevel2 = false"
          >
            Cancel
          </b-button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script>
import vSelect from 'vue-select'
import { v4 as uuidv4 } from 'uuid'
import symbolItems from '~/assets/symbol-diagram'
import diagram from '~/mixins/diagram-building-block'

let isMobile
const interval = [
  1,
  9,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75,
  0.25,
  9.75
]

const gridlines = {
  lineColor: '#000',
  lineIntervals: interval
}
// Initialize the flowshapes for the symbol palatte
const flowshapes = [
  {
    id: 'Process / Activity (Gunakan Awalan # untuk Aktor)',
    shape: { type: 'Flow', shape: 'Process' },
    annotations: [
      {
        id: 'label',
        content: 'Gunakan "#" untuk Parent Pertama dan "-" Anak building block',
        offset: {
          x: 0.5,
          y: 0.5
        },
        style: {
          color: 'white'
        }
      }
    ]
  }
]

// Initializes connector symbols for the symbol palette
const connectorSymbols = [
  {
    id: 'Link1',
    type: 'Orthogonal',
    sourcePoint: { x: 0, y: 0 },
    targetPoint: { x: 60, y: 60 },
    targetDecorator: {
      shape: 'Arrow',
      style: { strokeColor: '#000', fill: '#000' }
    },
    style: { strokeWidth: 2, strokeColor: '#000' },
    cornerRadius: 10
  },
  {
    id: 'Link2',
    type: 'Orthogonal',
    sourcePoint: { x: 0, y: 0 },
    targetPoint: { x: 60, y: 60 },
    targetDecorator: {
      shape: 'Arrow',
      style: { strokeColor: '#000', fill: '#000' }
    },
    style: { strokeWidth: 2, strokeColor: '#000', strokeDashArray: '2,2' },
    cornerRadius: 10
  }
  // {
  //   id: 'link3',
  //   type: 'Orthogonal',
  //   sourcePoint: { x: 0, y: 0 },
  //   targetPoint: { x: 60, y: 60 },
  //   style: { strokeWidth: 2, strokeColor: '#000' },
  //   targetDecorator: { shape: 'None' }
  // },
  // {
  //   id: 'Link21',
  //   type: 'Straight',
  //   sourcePoint: { x: 0, y: 0 },
  //   targetPoint: { x: 60, y: 60 },
  //   targetDecorator: {
  //     shape: 'Arrow',
  //     style: { strokeColor: '#000', fill: '#000' }
  //   },
  //   style: { strokeWidth: 2, strokeColor: '#000' }
  // },
  // {
  //   id: 'link23',
  //   type: 'Straight',
  //   sourcePoint: { x: 0, y: 0 },
  //   targetPoint: { x: 60, y: 60 },
  //   style: { strokeWidth: 2, strokeColor: '#000' },
  //   targetDecorator: { shape: 'None' }
  // },
  // {
  //   id: 'link33',
  //   type: 'Bezier',
  //   sourcePoint: { x: 0, y: 0 },
  //   targetPoint: { x: 60, y: 60 },
  //   style: { strokeWidth: 2, strokeColor: '#000' },
  //   targetDecorator: { shape: 'None' }
  // }
]
let diagramInstance
export default {
  name: 'FieldDiagram',
  components: {
    vSelect
  },
  mixins: [diagram],
  props: {
    decorator: {
      type: Object,
      default: () => ({
        label: ''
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
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      disabledValue: true,
      diagrams: {},
      newVersion: null,
      addData: {
        id: null,
        level: null,
        process_name: null,
        successor: '',
        prodecessor: '',
        purpose: '',
        scope: '',
        process_description: '',
        process_id: null,
        image_version: null,
        document: [],
        parent: null
      },
      dataInputLevel1: false,
      dataInputLevel2: false,
      dataDiagram: [],
      isImage: false,
      diagramImageId: null,
      justifyText: 'Left',
      saveAsTemplate: false,
      usedTemplates: null,
      itemsTemplates: [],
      dataDefault: null,
      namaDocument: null,
      output: null,
      width: '100%',
      height: '700px',
      isModalShown: false,
      snapSettings: {
        horizontalGridlines: gridlines,
        verticalGridlines: gridlines
      },
      created: args => {
        addEvents()
      },
      // Sets the default values of a node
      getNodeDefaults: node => {
        const obj = {}
        if (obj.width === undefined) {
          obj.width = 145
        } else {
          const ratio = 100 / obj.width
          obj.width = 100
          if (obj.height) {
            obj.height *= ratio
          }
        }
        obj.style = {
          fill: '#fff',
          strokeColor: '#000',
          textAlign: this.justifyText
        }
        obj.annotations = [
          {
            style: {
              color: '#000',
              fill: 'transparent',
              textAlign: this.justifyText,
              verticalAlignment: this.justifyText,
              horizontalAlignment: 'Top'
            }
          }
        ]

        // Set ports
        obj.ports = [
          {
            id: 'port1',
            shape: 'Cylinder',
            offset: { x: 0, y: 0.5 },
            visibility: true
          },
          {
            id: 'port2',
            shape: 'Cylinder',
            offset: { x: 0.5, y: 1 },
            visibility: true
          },
          {
            id: 'port3',
            shape: 'Cylinder',
            offset: { x: 1, y: 0.5 },
            visibility: true
          },
          {
            id: 'port4',
            shape: 'Cylinder',
            offset: { x: 0.5, y: 0 },
            visibility: true
          }
        ]
        return obj
      },
      // Sets the default values of a connector
      getConnectorDefaults: obj => {
        if (obj.id.includes('connector')) {
          obj.type = 'Orthogonal'
          obj.targetDecorator = { shape: 'Arrow', width: 10, height: 10 }
        }
      },
      // Sets the Node style for DragEnter element.
      dragEnter: args => {
        // console.log('args.element', args)
        const obj = args.element
        if (obj && obj.width && obj.height) {
          const oWidth = obj.width
          const oHeight = obj.height
          const ratio = 100 / obj.width
          obj.width = 100
          obj.ports = [
            {
              id: 'port1',
              shape: 'Cylinder',
              offset: { x: 0, y: 0.5 },
              visibility: true
            },
            {
              id: 'port2',
              shape: 'Cylinder',
              offset: { x: 0.5, y: 1 },
              visibility: true
            },
            {
              id: 'port3',
              shape: 'Cylinder',
              offset: { x: 1, y: 0.5 },
              visibility: true
            },
            {
              id: 'port4',
              shape: 'Cylinder',
              offset: { x: 0.5, y: 0 },
              visibility: true
            }
          ]
          obj.height *= ratio
          if (obj.offsetX) {
            obj.offsetX += (obj.width - oWidth) / 2
          }
          if (obj.offsetY) {
            obj.offsetY += (obj.height - oHeight) / 2
          }
          obj.style = {
            fill: '#fff',
            strokeColor: '#000',
            textAlign: this.justifyText
          }
          obj.annotations = [
            {
              style: {
                color: '#000',
                fill: 'transparent',
                textAlign: this.justifyText,
                verticalAlignment: this.justifyText,
                horizontalAlignment: 'Top'
              }
            }
          ]
        }
      },
      expandMode: 'Multiple',
      palettes: [
        {
          id: 'flow',
          expanded: true,
          symbols: flowshapes,
          iconCss: 'shapes',
          title: 'Flow Shapes'
        },
        {
          id: 'connectors',
          expanded: true,
          symbols: connectorSymbols,
          iconCss: 'shapes',
          title: 'Connectors'
        }
      ],
      palettewidth: '100%',
      paletteheight: '700px',
      symbolHeight: 60,
      symbolWidth: 60,
      palettegetNodeDefaults: symbol => {
        symbol.style = { strokeColor: '#000' }
        if (symbol.id === 'Terminator' || symbol.id === 'Process') {
          symbol.width = 80
          symbol.height = 40
        } else if (
          symbol.id === 'Decision' ||
          symbol.id === 'Document' ||
          symbol.id === 'PreDefinedProcess' ||
          symbol.id === 'PaperTap' ||
          symbol.id === 'DirectData' ||
          symbol.id === 'MultiDocument' ||
          symbol.id === 'Data'
        ) {
          symbol.width = 50
          symbol.height = 40
        } else {
          symbol.width = 50
          symbol.height = 50
        }
      },
      symbolMargin: { left: 15, right: 15, top: 15, bottom: 15 },
      getSymbolInfo: symbol => {
        return { fit: true }
      },
      ...symbolItems,
      idxEdit: null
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
    }
  },
  watch: {
    isModalShown(val) {
      if (val) {
        if (!this.isImage) {
          this.$nextTick(() => {
            diagramInstance = this.$refs.diagramObject.ej2Instances
            diagramInstance.fitToPage()
            diagramInstance.undo()
            diagramInstance.redo()
          })
        }
      }
    }
  },
  mounted() {
    // console.log(this.properties)
    this.getDataDefault()
    this.getDataTemplates()
  },
  methods: {
    addDataLevelOne() {
      this.dataInputLevel1 = true
      this.addData = {
        id: uuidv4(),
        level: 1,
        process_name: null,
        successor: '',
        prodecessor: '',
        purpose: '',
        scope: '',
        process_description: '',
        process_id: null,
        image_version: this.diagrams.id,
        document: [],
        parent: null
      }
    },
    addDataLevelTwo(value) {
      this.dataInputLevel2 = true
      this.addData = {
        id: uuidv4(),
        level: 2,
        process_name: null,
        successor: '',
        prodecessor: '',
        purpose: '',
        scope: '',
        process_description: '',
        process_id: null,
        image_version: this.diagrams.id,
        document: [],
        parent: value.process_id
      }
    },
    deleteItemsLevelOne(key) {
      // console.log('del1')
      // console.log(this.diagrams.dataMap.levelOne)
      // console.log(this.diagrams.dataMap.levelTwo)

      const processIdLevelOne = this.diagrams.dataMap.levelOne[key].process_id
      this.diagrams.dataMap.levelTwo.forEach((elm, id) => {
        if (elm.parent === processIdLevelOne) {
          this.diagrams.dataMap.levelTwo.splice(id, 1)
        }
      })
      this.diagrams.dataMap.levelOne.splice(key, 1)
      // console.log(this.diagrams.dataMap.levelOne)
      // console.log(this.diagrams.dataMap.levelTwo)
    },
    deleteItemsLevelTwo(key) {
      // console.log('del2')
      this.diagrams.dataMap.levelTwo.splice(key, 1)
      // console.log(this.diagrams.dataMap.levelTwo)
    },
    saveLevelOne() {
      this.diagrams.dataMap.levelOne.push(this.addData)
      this.addData = {
        id: null,
        level: null,
        process_name: null,
        successor: '',
        prodecessor: '',
        purpose: '',
        scope: '',
        process_description: '',
        process_id: null,
        image_version: null,
        document: [],
        parent: null
      }
      this.dataInputLevel1 = false
    },
    saveLevelTwo() {
      this.diagrams.dataMap.levelTwo.push(this.addData)
      this.addData = {
        id: null,
        level: null,
        process_name: null,
        successor: '',
        prodecessor: '',
        purpose: '',
        scope: '',
        process_description: '',
        process_id: null,
        image_version: null,
        document: [],
        parent: null
      }
      this.dataInputLevel2 = false
    },
    doUpload() {
      // console.log('image', this.diagramImage)
      const reader = new FileReader()
      reader.readAsDataURL(this.diagramImage)
      reader.onload = () => {
        // console.log(reader.result)
        this.diagramImageId = reader.result
        // console.log('this.diagramImageId', this.diagramImageId)
      }
      reader.onerror = function(error) {
        console.log('Error: ', error)
      }
    },
    async changeTemplate() {
      this.connectors = null
      this.nodes = null
      this.connectors = await this.usedTemplates.item.connectors
      this.nodes = await this.usedTemplates.item.nodes
    },
    getDataDefault() {
      this.$axios
        .get(
          '/items/building_block_image_versions?sort=-created_at&filter[company][_eq]=' +
            this.$auth.user.instansi
        )
        .then(response => {
          // console.log('response', response)
          this.diagrams = {
            id: uuidv4(),
            name: response.data.data[0]?.name || `Diagram Building Block`,
            isImage: response.data.data[0]?.isImage,
            diagram: response.data.data[0]?.diagram,
            image_base64: response.data.data[0]?.base64_image,
            nodes: [],
            connectors: [],
            dataMap: response.data.data[0].dataMap
          }
          // console.log('data default', this.dataDefault)
        })
    },
    doEditDiagram() {
      this.disabledValue = !this.disabledValue
      this.diagrams.id = uuidv4()
      this.diagrams.dataMap.levelOne.forEach(element => {
        element.id = uuidv4()
        element.image_version = this.diagrams.id
      })
      this.diagrams.dataMap.levelTwo.forEach(element => {
        element.id = uuidv4()
        element.image_version = this.diagrams.id
      })
    },
    getDataTemplates() {
      this.$axios.get('/items/diagram_templates').then(response => {
        this.itemsTemplates = response.data.data
        // console.log('data default', this.dataDefault)
      })
    },
    deleteItems(key) {
      this.inputVal.splice(key, 1)
    },
    async postDataDiagramActorActivity() {
      // console.log(this.diagrams)
      const levelOne = []
      const levelTwo = []
      const levelThree = []

      const data = JSON.parse(this.diagrams.diagram)
      // console.log('element diagram', data.nodes)
      await data.nodes.forEach(elm => {
        if (elm.annotations[0].content.split(' ')[0].split('-').length > 1) {
          if (
            elm.annotations[0].content.split(' ')[0].split('-').length === 2
          ) {
            levelTwo.push({
              id: uuidv4(),
              level: 2,
              process_name: elm.annotations[0].content
                .replace(elm.annotations[0].content.split(' ')[0], '')
                .trim('\n'),
              successor: '',
              prodecessor: '',
              purpose: '',
              scope: '',
              process_description: '',
              process_id: elm.annotations[0].content
                .split(' ')[0]
                .split('-')[1],
              image_version: this.newVersion,
              document: [],
              parent: elm.annotations[0].content
                .split(' ')[0]
                .split('-')[0]
                .replace('#', '')
            })
          } else if (
            elm.annotations[0].content.split(' ')[0].split('-').length === 3
          ) {
            levelThree.push({
              id: uuidv4(),
              level: 3,
              process_name: elm.annotations[0].content
                .replace(elm.annotations[0].content.split(' ')[0], '')
                .trim('\n'),
              successor: '',
              prodecessor: '',
              purpose: '',
              scope: '',
              process_description: '',
              process_id:
                elm.annotations[0].content.split(' ')[0].split('-')[0] +
                '-' +
                elm.annotations[0].content.split(' ')[0].split('-')[1] +
                '-' +
                elm.annotations[0].content.split(' ')[0].split('-')[2],
              image_version: this.newVersion,
              document: [],
              parent: elm.annotations[0].content.split(' ')[0].split('-')[1]
            })
          }
        } else {
          levelOne.push({
            id: uuidv4(),
            level: 1,
            process_name: elm.annotations[0].content
              .replace(elm.annotations[0].content.split(' ')[0], '')
              .trim('\n'),
            successor: '',
            prodecessor: '',
            purpose: '',
            scope: '',
            process_description: '',
            process_id: elm.annotations[0].content
              .split(' ')[0]
              .replace('#', ''),
            image_version: this.newVersion,
            document: [],
            parent: null
          })
        }
      })
      this.diagrams.dataMap = {
        title: this.diagrams.name,
        levelOne,
        levelTwo,
        levelThree
      }
    },
    doUndo() {
      // console.log('undo')
      // const diagramObj = document.getElementById('diagram')
      // const diagramInstance = diagramObj.ej2_instances[0]
      // console.log(diagramInstance.undo())
    },
    doRedo() {
      // console.log('redo')
      // const diagramObj = document.getElementById('diagram')
      // const diagramInstance = diagramObj.ej2_instances[0]
      // console.log(diagramInstance.redo())
    },
    save() {
      // console.log(this.diagrams)
      const arrayItems = []
      const buildingBlockImage = {
        id: this.diagrams.id,
        base64_image: this.diagrams.image_base64,
        version: this.diagrams.id,
        version_name: this.diagrams.name + ' - ' + this.diagrams.id,
        dataMap: this.diagrams.dataMap,
        isImage: this.diagrams.isImage,
        diagram: this.diagrams.diagram,
        nodes: this.diagrams.nodes,
        connectors: this.diagrams.connectors,
        name: this.diagrams.name,
        company: this.$auth.user.instansi
      }
      this.$axios
        .post('/items/building_block_image_versions', buildingBlockImage)
        .then(async response => {
          await this.diagrams.dataMap.levelOne.forEach(element => {
            arrayItems.push({
              id: element.id,
              process_id: element.process_id,
              process_name: element.process_name,
              process_description: element.process_description,
              level: element.level,
              version_image: this.diagrams.id,
              successor: element.successor,
              prodecessor: element.prodecessor,
              purpose: element.purpose,
              scope: element.scope,
              parent: element.parent
            })
          })
          await this.diagrams.dataMap.levelTwo.forEach(element => {
            arrayItems.push({
              id: element.id,
              process_id: element.process_id,
              process_name: element.process_name,
              process_description: element.process_description,
              level: element.level,
              version_image: this.diagrams.id,
              successor: element.successor,
              prodecessor: element.prodecessor,
              purpose: element.purpose,
              scope: element.scope,
              parent: element.parent
            })
          })
          this.$axios
            .post('/items/building_blocks', arrayItems)
            .then(res => {
              this.toast('success', 'Berhasil Tersimpan')
            })
            .catch(er => {
              this.toast('error', 'Gagal Menyimpan')
            })
        })
        // eslint-disable-next-line node/handle-callback-err
        .catch(err => {
          this.toast('error', 'Gagal Menyimpan Data')
        })
      // console.log('buildingBlockImage', buildingBlockImage)
      // console.log('arrayItems', arrayItems)
      this.disabledValue = !this.disabledValue
    },
    async saveDiagram() {
      this.newVersion = uuidv4()
      if (!this.isImage) {
        // console.log('masuk')

        const diagramObj = await document.getElementById('diagram')
        const diagramInstance = await diagramObj.ej2_instances[0]
        const options = {}
        options.mode = 'Data'
        options.margin = {
          left: 10,
          right: 10,
          top: 10,
          bottom: 10
        }
        options.fileName = `Diagram_${new Date().getDate()}`
        options.format = 'JPEG'
        options.region = 'Diagram'
        const base64Diagram = await diagramInstance.exportDiagram(options)
        const valueDiagram = await diagramInstance.saveDiagram()
        const actor = []
        const activity = []
        const temp = await {
          id: this.newVersion,
          name: this.namaDocument || `Diagram Building Block`,
          isImage: this.isImage,
          diagram: valueDiagram,
          image_base64: base64Diagram,
          nodes: valueDiagram?.nodes || [],
          connectors: valueDiagram?.connectors || [],
          dataMap: {}
        }
        await temp.nodes.forEach(element => {
          // console.log(element)
          if (element.shape.shape === 'Process') {
            if (element.annotations[0].content.contains('#')) {
              actor.push(element.annotations[0].content)
            } else {
              activity.push(element.annotations[0].content)
            }
          }
        })
        this.diagrams = temp
        this.inputVal = this.diagrams
        if (this.saveAsTemplate) {
          this.$axios
            .post('/items/diagram_templates', {
              name: this.namaDocument || `Diagram Building Block`,
              item: valueDiagram,
              picture: base64Diagram
            })
            .then(response => {
              // console.log('data inject', response)
              this.toast('success', 'Berhasil Menjadi Templates')
              this.getDataTemplates()
            })
            // eslint-disable-next-line node/handle-callback-err
            .catch(err => {
              this.toast('error', 'Berhasil Menjadi Templates')
            })
        }
        this.isModalShown = false
        this.namaDocument = null
        this.$emit('input', this.diagrams)
        // console.log('masuk masu post')
        this.postDataDiagramActorActivity()
      } else {
        const temp = await {
          id: this.newVersion,
          name: this.namaDocument || `Diagram Building Block`,
          isImage: this.isImage,
          image_base64: this.diagramImageId,
          dataMap: this.diagrams.dataMap
        }
        this.diagrams = temp
        this.isModalShown = false
        this.namaDocument = null
        this.$emit('input', this.diagrams)
      }
    },
    editDiagram() {
      this.newVersion = uuidv4()
      this.isImage = this.diagrams.isImage
      this.diagramImageId = this.diagrams.base64_image
      this.namaDocument = this.diagrams.name
      this.isModalShown = true
      const diagram = this.diagrams.diagram
      // console.log('this.diagrams.diagram', diagram)
      if (!this.diagrams.isImage) {
        this.postDataDiagramActorActivity()
        this.$nextTick(async () => {
          diagramInstance = this.$refs.diagramObject.ej2Instances
          if (diagram) {
            // diagramInstance.loadDiagram(diagram)
            this.nodes = await diagram.nodes
            this.connectors = await diagram.connectors
          }
          diagramInstance.undo()
          diagramInstance.redo()
        })
      }
    }
  }
}

// function getPorts() {
//   const ports = [
//     { id: 'port1', shape: 'Circle', offset: { x: 0, y: 0.5 } },
//     { id: 'port2', shape: 'Circle', offset: { x: 0.5, y: 1 } },
//     { id: 'port3', shape: 'Circle', offset: { x: 1, y: 0.5 } },
//     { id: 'port4', shape: 'Circle', offset: { x: 0.5, y: 0 } }
//   ]
//   return ports
// }

function addEvents() {
  isMobile = window.matchMedia('(max-width:550px)').matches
  if (isMobile) {
    const paletteIcon = document.getElementById('palette-icon')
    if (paletteIcon) {
      paletteIcon.addEventListener('click', openPalette, false)
    }
  }
}

function openPalette() {
  const paletteSpace = document.getElementById('palette-space')
  isMobile = window.matchMedia('(max-width:550px)').matches
  if (isMobile) {
    if (!paletteSpace.classList.contains('sb-mobile-palette-open')) {
      paletteSpace.classList.add('sb-mobile-palette-open')
    } else {
      paletteSpace.classList.remove('sb-mobile-palette-open')
    }
  }
}
</script>

<style>
@import '@syncfusion/ej2-vue-documenteditor/styles/material.css';
@import '@syncfusion/ej2-base/styles/material.css';
@import '@syncfusion/ej2-buttons/styles/material.css';
@import '@syncfusion/ej2-inputs/styles/material.css';
@import '@syncfusion/ej2-popups/styles/material.css';
@import '@syncfusion/ej2-lists/styles/material.css';
@import '@syncfusion/ej2-navigations/styles/material.css';
@import '@syncfusion/ej2-splitbuttons/styles/material.css';
@import '@syncfusion/ej2-dropdowns/styles/material.css';
@import '@syncfusion/ej2-vue-documenteditor/styles/material.css';

@import '@syncfusion/ej2-vue-diagrams/styles/material.css';
#documenteditor_title_contentEditor {
  max-width: 85%;
  width: auto;
  overflow: hidden;
  display: inline-block;
  padding-left: 4px;
  padding-right: 4px;
  margin: 5px;
}

.e-ddb-icons {
  font-family: 'Pragmatica';
  font-size: 16px;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.e-ddb-icons1 {
  font-family: 'Pragmatica';
  font-size: 16px;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.e-toggle-palette::before {
  content: '\e700';
}

.e-basic::before {
  content: '\e726';
}

.e-flow::before {
  content: '\e724';
}

.e-connector::before {
  content: '\e725';
}

.sb-mobile-palette {
  width: 240px;
  height: 100%;
  float: left;
}

.sb-mobile-palette-bar {
  display: none;
}

.sb-mobile-diagram {
  width: calc(100% - 242px);
  height: 100%;
  float: left;
}

@media (max-width: 550px) {
  .sb-mobile-palette {
    z-index: 19;
    position: absolute;
    display: none;
    transition: transform 300ms linear, visibility 0s linear 300ms;
    width: 39%;
    height: 100%;
  }

  .sb-mobile-palette-bar {
    display: block;
    width: 100%;
    background: #fafafa;
    padding: 10px 10px;
    border: 0.5px solid #e0e0e0;
    min-height: 40px;
  }

  .sb-mobile-diagram {
    width: 100%;
    height: 100%;
    float: left;
    left: 0px;
  }

  #palette-icon {
    font-size: 20px;
  }
}

.sb-mobile-palette-open {
  position: absolute;
  display: block;
  right: 15px;
}
</style>
