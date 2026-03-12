<template>
  <div class="mt-1">
    <b-row>
      <b-col
        v-for="(diagram, idx) in diagrams"
        :key="`diagram${idx}`"
        cols="12"
        class="mt-1"
      >
        <b-card
          :title="diagram.name"
          class="mb-1 mt-1"
          border-variant="primary"
          style="min-height:100%;max-height:100%;"
        >
          <b-img
            center
            thumbnail
            fluid
            :src="diagram.imgBase"
            style="max-height:100%"
            @click="editDiagram(idx, diagram)"
          />

          <div class="text-right">
            <b-button
              variant="link"
              :disabled="disabled"
              @click="editDiagram(idx, diagram)"
              ><span class="mdi mdi-pencil-outline" /> Edit Diagram</b-button
            >
            <b-button
              variant="link"
              :disabled="disabled"
              @click="deleteItems(idx)"
              ><span class="mdi mdi-close-box-outline" /> Hapus
              Diagram</b-button
            >
          </div>
        </b-card>
      </b-col>
    </b-row>
    <br />
    <b-button block variant="outline-primary" @click="showModalDiagram">
      Buat Diagram
    </b-button>
    <!-- <b-button block variant="primary" @click="postDataDiagramActorActivity">
      <span>Gunakan Sebagai Data Acuan</span>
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
        <b-form-group v-slot="{ ariaDescribedby }" label="Mode">
          <b-form-radio-group
            id="btn-radios-2"
            v-model="isImage"
            :options="[
              { text: 'Upload Gambar', value: true },
              { text: 'Diagram', value: false }
            ]"
            :aria-describedby="ariaDescribedby"
            button-variant="outline-primary"
            size="lg"
            name="radio-btn-outline"
            buttons
          ></b-form-radio-group>
        </b-form-group>
      </b-col>
      <div v-if="isImage" id="app">
        <b-form-input
          v-model="namaDocument"
          placeholder="Masukan Nama Prosedur"
        />
        <br />
        <b-form-group label="Upload Gambar Diagram:">
          <b-form-file
            id="picture"
            ref="file-input"
            v-model="diagramImage"
            accept=".jpg, .png, .jpeg"
            placeholder="Choose a file or drop it here..."
            drop-placeholder="Drop file here..."
            @input="doUpload()"
          />
        </b-form-group>
        <img :src="diagramImageId" height="200px" />
        <canvas id="canvas" style="display:none;"></canvas>
        <div class="mb-1 d-flex justify-content-end">
          <b-button variant="primary" :disabled="loading" @click="saveDiagram"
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
          <b-button variant="primary" :disabled="loading" @click="saveDiagram"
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
            :disabled="disabled"
            :placeholder="`Ambil Dari Template`"
            :clearable="false"
            @input="changeTemplate"
          />
          <br />
          <b-row>
            <b-col cols="2">
              <span>
                Font Size:
              </span>
              <b-form-select
                v-model="fontSize"
                :options="[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]"
              ></b-form-select>
            </b-col>
            <b-col cols="2">
              <span>
                Alignment Text:
              </span>
              <br />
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
            </b-col>
            <b-col>
              <label class="text-danger"
                >* Alignment dan Font Size berlaku pada drag component
                selanjutnya</label
              >
            </b-col>
          </b-row>
          <div>
            <b-skeleton-wrapper :loading="loading">
              <template #loading>
                <div class="d-flex align-items-center mb-3">
                  <b-progress
                    class="w-100"
                    :max="maxLoadingTime"
                    height="1.5rem"
                  >
                    <b-progress-bar
                      :value="loadingTime"
                      :label="
                        `${((loadingTime / maxLoadingTime) * 100).toFixed(2)}%`
                      "
                    ></b-progress-bar>
                  </b-progress>
                </div>
                <b-card>
                  <b-skeleton width="85%"></b-skeleton>
                  <b-skeleton width="55%"></b-skeleton>
                  <b-skeleton width="70%"></b-skeleton>
                </b-card>
              </template>
              <div>
                <ejs-diagram
                  id="diagram"
                  ref="diagramObject"
                  :width="width"
                  :height="height"
                  :nodes="nodes"
                  :connectors="connectors"
                  :drag-enter="dragEnter"
                  :collection-change="collectionChange"
                  :constraints="constraints"
                  :scroll-settings="scrollSettings"
                />
              </div>
            </b-skeleton-wrapper>
          </div>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script>
import vSelect from 'vue-select'
import symbolItems from '~/assets/symbol-diagram'
import diagram from '~/mixins/diagram'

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
    id: 'Terminator Start/End',
    shape: { type: 'Flow', shape: 'Terminator' }
  },
  {
    id: 'Process / Activity (Gunakan Awalan # untuk Aktor)',
    shape: { type: 'Flow', shape: 'Process' },
    annotations: [
      {
        id: 'label',
        content: 'Gunakan # untuk aktor',
        offset: {
          x: 0.5,
          y: 0.5
        },
        style: {
          color: 'white'
        }
      }
    ]
  },
  { id: 'Decision', shape: { type: 'Flow', shape: 'Decision' } },
  { id: 'Document', shape: { type: 'Flow', shape: 'Document' } },
  {
    id: ' sistem informasi / tools',
    shape: { type: 'Basic', shape: 'Cylinder' }
  },
  {
    id: 'Procedure Document',
    shape: { type: 'Flow', shape: 'PreDefinedProcess' }
  },
  {
    id: 'Rectangle',
    shape: {
      type: 'Basic',
      shape: 'Rectangle'
    }
  },
  {
    id: 'Proses Penghubung',
    shape: {
      type: 'Basic',
      shape: 'Ellipse'
    }
  },
  // { id: 'PaperTap', shape: { type: 'Flow', shape: 'PaperTap' } },
  // { id: 'DirectData', shape: { type: 'Flow', shape: 'DirectData' } },
  // { id: 'SequentialData', shape: { type: 'Flow', shape: 'SequentialData' } },
  // { id: 'Risk', shape: { type: 'Flow', shape: 'Sort' } },
  { id: 'MultiDocument', shape: { type: 'Flow', shape: 'MultiDocument' } },
  // { id: 'Collate', shape: { type: 'Flow', shape: 'Collate' } },
  { id: 'Control', shape: { type: 'Flow', shape: 'SummingJunction' } },
  // { id: 'Or', shape: { type: 'Flow', shape: 'Or' } },
  // { id: 'InternalStorage', shape: { type: 'Flow', shape: 'InternalStorage' } },
  { id: 'Extract', shape: { type: 'Flow', shape: 'Extract' } },
  { id: 'ManualOperation', shape: { type: 'Flow', shape: 'ManualOperation' } },
  // { id: 'Merge', shape: { type: 'Flow', shape: 'Merge' } },
  {
    id: 'OffPageReference',
    shape: { type: 'Flow', shape: 'OffPageReference' }
  },
  // {
  //   id: 'SequentialAccessStorage',
  //   shape: { type: 'Flow', shape: 'SequentialAccessStorage' }
  // },
  // { id: 'Annotation', shape: { type: 'Flow', shape: 'Annotation' } },
  // { id: 'Annotation2', shape: { type: 'Flow', shape: 'Annotation2' } },
  { id: 'Data', shape: { type: 'Flow', shape: 'Data' } }
  // { id: 'Card', shape: { type: 'Flow', shape: 'Card' } },
  // { id: 'Delay', shape: { type: 'Flow', shape: 'Delay' } }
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
    cornerRadius: 10,
    annotations: [
      {
        content: '',
        style: {
          color: 'black',
          fill: 'white',
          opacity: 0.9,
          strokeColor: 'black',
          strokeWidth: 0,
          strokeHeight: 0
        }
      }
    ]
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
    cornerRadius: 10,
    annotations: [
      {
        content: '',
        style: {
          color: 'black',
          fill: 'white',
          opacity: 0.9,
          strokeColor: 'black',
          strokeWidth: 0,
          strokeHeight: 0
        }
      }
    ]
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
// let diagramInstance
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
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      fontSize: 12,
      loading: false,
      loadingTime: 0,
      maxLoadingTime: 3,
      loadingData: false,
      isImage: true,
      diagramImageId: null,
      justifyText: 'Left',
      saveAsTemplate: false,
      usedTemplates: null,
      itemsTemplates: [],
      dataDefault: null,
      namaDocument: null,
      output: null,
      width: '1000px',
      height: '700px',
      scrollSettings: {
        horizontalOffset: 20,
        verticalOffset: 3
      },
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
              fill: 'white',
              opacity: 0.9,
              textAlign: this.justifyText,
              verticalAlignment: this.justifyText,
              horizontalAlignment: 'Top',
              textWrapping: 'Wrap',
              fontSize: this.fontSize,
              style: {
                color: 'black',
                fill: 'white',
                opacity: 0.9,
                strokeColor: 'black',
                strokeWidth: 0,
                strokeHeight: 0
              },
              margin: {
                right: 50,
                left: 50,
                top: 100
              }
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
                margin: {
                  right: 50,
                  left: 50,
                  top: 100
                },
                fontSize: this.fontSize,
                fill: 'white',
                opacity: 0.9,
                strokeColor: 'black',
                strokeWidth: 0,
                strokeHeight: 0,
                textAlign: this.justifyText,
                verticalAlignment: this.justifyText,
                horizontalAlignment: 'Top',
                textWrapping: 'Wrap'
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
    diagrams: {
      get() {
        return this.value || []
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
    // isModalShown(val) {
    //   if (val) {
    //     if (!this.isImage) {
    //       this.$nextTick(() => {
    //         diagramInstance = this.$refs.diagramObject.ej2Instances
    //         diagramInstance.fitToPage()
    //         diagramInstance.undo()
    //         diagramInstance.redo()
    //       })
    //     }
    //   }
    // },
    loading(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.clearLoadingTimeInterval()

        if (newValue) {
          this.$_loadingTimeInterval = setInterval(() => {
            this.loadingTime++
          }, 1000)
        }
      }
    },
    loadingTime(newValue, oldValue) {
      if (newValue !== oldValue) {
        if (newValue === this.maxLoadingTime) {
          this.loading = false
        }
      }
    }
  },
  created() {
    this.$_loadingTimeInterval = null
  },
  mounted() {
    // console.log(this.properties)
    this.getDataDefault()
    this.getDataTemplates()
  },
  methods: {
    preventZoom(event) {
      if (event.touches.length > 2) {
        event.preventDefault()
      }
    },
    async showModalDiagram() {
      this.isModalShown = await true
      this.idxEdit = await null
      this.startLoading()
    },
    changeMode() {
      if (this.isImage) {
        const diagramObj = document.getElementById('diagram')
        const diagramInstance = diagramObj.ej2_instances[0]
        // Zoom in with a zoom factor of 1.2 at the specified position
        diagramInstance.zoom(0.2, {
          x: 1,
          y: 1
        })
      }
    },
    clearLoadingTimeInterval() {
      clearInterval(this.$_loadingTimeInterval)
      this.$_loadingTimeInterval = null
    },
    startLoading() {
      this.loading = true
      this.loadingTime = 0
    },
    doUpload1() {
      // console.log('image', this.diagramImage)
      const reader = new FileReader()
      const canvas = this.diagramImage
      const ctx = canvas.getContext('2d')
      const img = new Image()
      reader.readAsDataURL(this.diagramImage)
      reader.onload = () => {
        // Set canvas dimensions to match the image
        canvas.width = img.width
        canvas.height = img.height

        // Draw image on canvas
        ctx.drawImage(img, 0, 0)
        // Compress the image
        const quality = 0.8
        canvas.toBlob(
          function(blob) {
            console.log('Compressed size:', blob.size, 'bytes')

            // Do something with the compressed image blob
            // For example, create a URL for the compressed image and display it
            const url = URL.createObjectURL(blob)
            // const imgElement = document.createElement('img')
            this.diagramImageId = url
            // document.body.appendChild(imgElement)
          },
          'image/jpeg',
          quality
        )
        console.log(reader.size)
        console.log('this.diagramImage', this.diagramImage)
        this.diagramImageId = reader.result
        // console.log('this.diagramImageId', this.diagramImageId)
      }
      reader.onerror = function(error) {
        console.log('Error: ', error)
      }
    },
    doUpload() {
      console.log('file0')
      document
        .getElementById('picture')
        .addEventListener('change', function(event) {
          const file = event.target.files[0]
          console.log('file:', file)

          if (file) {
            const canvas = document.getElementById('canvas')
            const ctx = canvas.getContext('2d')
            const img = new Image()
            console.log('Canvas0:', canvas)

            img.onload = function() {
              // Set canvas dimensions to match the image
              canvas.width = img.width
              canvas.height = img.height
              console.log('Canvas:', canvas)

              // Draw image on canvas
              ctx.drawImage(img, 0, 0)

              // Compress the image
              const quality = 0.8 // Set the quality from 0 to 1 (1 being the highest)
              canvas.toBlob(
                function(blob) {
                  console.log('Compressed size:', blob.size, 'bytes')

                  // Do something with the compressed image blob
                  // For example, create a URL for the compressed image and display it
                  const url = URL.createObjectURL(blob)
                  const imgElement = document.createElement('img')
                  imgElement.src = url
                  console.log('url', url)
                  this.diagramImageId = url
                  document.body.appendChild(imgElement)
                },
                'image/jpeg',
                quality
              )
            }

            img.src = URL.createObjectURL(file)
          } else {
            console.log('Tidak ada file yang dipilih')
          }
        })
    },
    async changeTemplate() {
      console.log('this.usedTemplates', this.usedTemplates)
      await this.startLoading()
      this.connectors = null
      this.nodes = null
      this.connectors = await this.insertPromiseData(
        this.usedTemplates.item.connectors
      )
      this.nodes = await this.insertPromiseData(this.usedTemplates.item.nodes)
      await this.startLoading()
    },
    insertPromiseData(element) {
      return new Promise((resolve, reject) => {
        const property = element
        resolve(property)
      })
    },
    getDataDefault() {
      this.$axios.get('/items/diagram_default').then(response => {
        this.dataDefault = response.data.data[0].item.nodes
        this.nodes = this.dataDefault
        this.connectors = response.data.data[0].item.connectors
        // console.log('data default', this.dataDefault)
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
      const dataDiagram = []
      await this.diagrams.forEach(async element => {
        const dataActivity = []
        const dataActor = []
        const data = JSON.parse(element.diagram)
        // console.log('element diagram', data.nodes)
        await data.nodes.forEach(elm => {
          if (elm.shape.shape === 'Process') {
            // console.log(elm.annotations[0].content)
            if (elm.annotations[0].content.includes('#')) {
              dataActor.push(elm.annotations[0].content)
            } else {
              dataActivity.push(elm.annotations[0].content)
            }
          }
        })
        dataDiagram.push({
          title: element.name,
          dataActivity,
          dataActor
        })
      })

      // const data = {
      //   data: dataDiagram,
      //   submission_id: this.$route.query.su_id ? this.$route.query.su_id : -1,
      //   form_id: this.$route.params.id,
      //   bussiness_id: this.$route.query.bu_id ? this.$route.query.bu_id : -1
      // }
      const dataActivity = []
      const dataActor = []
      this.diagrams.forEach(element => {
        const data = JSON.parse(element.diagram)
        // console.log('element diagram', data.nodes)
        data.nodes.forEach(elm => {
          if (elm.shape.shape === 'Process') {
            // console.log(elm.annotations[0].content)
            if (elm.annotations[0].content.includes('#')) {
              dataActor.push(elm.annotations[0].content)
            } else {
              dataActivity.push(elm.annotations[0].content)
            }
          }
        })
      })

      const dataDb = {
        data: { dataDiagram, dataActor, dataActivity },
        submission_id: this.$route.query.su_id ? this.$route.query.su_id : -1,
        form_id: this.$route.params.id,
        bussiness_id: this.$route.query.bu_id ? this.$route.query.bu_id : -1
      }
      this.$axios
        .post('/items/diagram_actor_activities', dataDb)
        .then(response => {
          // console.log('data inject', response)
          this.toast('success', 'Berhasil Menjadi Data Acuan')
        })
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
    async saveDiagram() {
      if (this.isImage) {
        this.saveImageDiagram()
      } else {
        await this.saveEditableDiagram()
      }
      this.resetModal()
    },

    async saveEditableDiagram() {
      const diagramObj = document.getElementById('diagram')
      const diagramInstance = await diagramObj.ej2_instances[0]
      const options = {
        mode: 'Data',
        margin: { left: 10, right: 10, top: 10, bottom: 10 },
        fileName: `Diagram_${new Date().getDate()}`,
        format: 'JPEG',
        region: 'Diagram'
      }

      const [base64Diagram, valueDiagram] = await Promise.all([
        diagramInstance.exportDiagram(options),
        diagramInstance.saveDiagram()
      ])
      console.log('base64Diagram', JSON.parse(valueDiagram))
      console.log('valueDiagram', valueDiagram)

      const dataValueDiagram = JSON.parse(valueDiagram)

      const nodes = dataValueDiagram.nodes || []
      const connectors = dataValueDiagram.connectors || []

      const temp = {
        name: this.namaDocument || `diagram${this.diagrams.length}`,
        isImage: this.isImage,
        diagram: valueDiagram,
        imgBase: base64Diagram,
        nodes,
        connectors
      }
      console.log('temp', temp)

      this.extractActivitiesAndActors(temp.nodes)

      if (this.idxEdit === null) {
        this.diagrams.push(temp)
      } else {
        this.diagrams[this.idxEdit] = temp
      }

      this.inputVal = this.diagrams

      if (this.saveAsTemplate) {
        await this.saveTemplate(valueDiagram, base64Diagram)
      }
    },

    saveImageDiagram() {
      const temp = {
        name: this.namaDocument || `diagram${this.diagrams.length}`,
        isImage: this.isImage,
        imgBase: this.diagramImageId
      }

      if (this.idxEdit === null) {
        this.diagrams.push(temp)
      } else {
        this.diagrams[this.idxEdit] = temp
      }
    },

    async saveTemplate(valueDiagram, base64Diagram) {
      try {
        await this.$axios.post('/items/diagram_templates', {
          name: this.namaDocument || `diagram${this.diagrams.length}`,
          item: valueDiagram,
          picture: base64Diagram
        })
        this.toast('success', 'Berhasil Menjadi Templates')
        this.getDataTemplates()
      } catch (error) {
        this.toast('error', 'Gagal Menyimpan Template')
      }
    },

    extractActivitiesAndActors(nodes) {
      const actor = []
      const activity = []

      nodes.forEach(element => {
        if (element.shape.shape === 'Process') {
          const content = element.annotations[0].content
          if (content.includes('#')) {
            actor.push(content)
          } else {
            activity.push(content)
          }
        }
      })

      // Additional logic can be applied with actor and activity arrays
    },

    resetModal() {
      this.isModalShown = false
      this.namaDocument = null
      this.$emit('input', this.diagrams)
    },

    async editDiagram(idx, diagram) {
      if (diagram.isImage) {
        this.isImage = diagram.isImage
        this.diagramImageId = diagram.imgBase
        this.namaDocument = diagram.name
        this.idxEdit = idx
        this.isModalShown = true
        await this.startLoading()
      } else {
        const data = JSON.parse(diagram.diagram)
        this.isImage = diagram.isImage
        this.diagramImageId = diagram.imgBase
        this.namaDocument = diagram.name
        this.idxEdit = idx
        this.connectors = await data.connectors
        this.nodes = await data.nodes
        this.isModalShown = true
        await this.startLoading()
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
