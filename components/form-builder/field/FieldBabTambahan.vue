<template>
  <b-row>
    <b-col
      v-for="(item, index) in inputVal"
      :key="index"
      class="main"
      cols="12"
    >
      <!-- Top bar -->
      <div class="text-right">
        <b-button
          v-if="inputVal.length > 1"
          variant="link"
          :disabled="disabled"
          @click="deleteItems(index)"
          ><span class="mdi mdi-close-box-outline" /> Hapus Bab</b-button
        >
      </div>
      <b-form-input
        v-model="item.title"
        :disabled="disabled"
        :placeholder="decorator.placeholder"
      />
      <b-form-textarea
        v-model="item.description"
        :disabled="disabled"
        placeholder="Masukan Isi"
        rows="3"
        class="my-1"
      />
    </b-col>
    <b-button variant="link" :disabled="disabled" @click="addData"
      >+ Tambah Bab</b-button
    >
  </b-row>
</template>

<script>
// import InvoiceTemplate from '~/components/vue-word-editor/InvoiceTemplate.vue'
// import VueDocumentEditor from 'vue-document-editor'

export default {
  components: {},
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
        return [
          {
            title: '',
            description: ''
          }
        ]
      }
    }
  },
  data() {
    return {
      // This is where the pages content is stored and synced
      content: [],
      docValue: [
        {
          title: '',
          description: ''
        }
      ],
      addVal: {
        title: '',
        description: ''
      },
      zoom: 1,
      zoom_min: 0.1,
      zoom_max: 5.0,
      page_format_mm: [210, 297],
      page_margins: '20mm  20mm',
      display: 'vertical', // ["grid", "vertical", "horizontal"]
      mounted: false, // will be true after this component is mounted
      undo_count: -1, // contains the number of times user can undo (= current position in content_history)
      content_history: [] // contains the content states for undo/redo operations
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

  watch: {},

  created() {},

  mounted() {
    this.mounted = true
    if (!this.inputVal) {
      this.inputVal = this.docValue
    }
  },

  methods: {
    addData() {
      this.inputVal.push(JSON.parse(JSON.stringify(this.addVal)))
    },
    deleteItems(key) {
      this.inputVal.splice(key, 1)
    }
  }
}
</script>

<style>
html {
  height: 100%;
}
body {
  margin: 0;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: black;
  background: black;
}
::-webkit-scrollbar {
  width: 16px;
  height: 16px;
}
::-webkit-scrollbar-track,
::-webkit-scrollbar-corner {
  display: none;
}
::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.5);
  border: 5px solid transparent;
  border-radius: 16px;
  background-clip: content-box;
}
::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.8);
}
.main {
  width: fit-content;
  min-width: fit-content;
}
.bar {
  position: sticky;
  left: 0;
  top: 0;
  width: fit-content;
  z-index: 1000;
  background: rgba(248, 249, 250, 0.8);
  border-bottom: solid 1px rgb(248, 249, 250);
  backdrop-filter: blur(10px);
  --bar-button-active-color: #188038;
  --bar-button-open-color: #188038;
  --bar-button-active-bkg: #e6f4ea;
  --bar-button-open-bkg: #e6f4ea;
}
</style>
