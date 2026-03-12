<template>
  <div>
    <b-card v-for="(item, index) in inputVal" :key="index">
      <div class="text-right">
        <b-button
          variant="link"
          :disabled="disabled"
          @click="deleteItems(index)"
          ><span class="mdi mdi-close-box-outline" /> Hapus Indikator
          Kinerja</b-button
        >
      </div>
      <b-row>
        <b-col cols="6">
          <small>Sasaran Kinerja :</small>
          <b-form-textarea
            v-model="inputVal[index].sasaranKinerja"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
          />
        </b-col>
        <b-col cols="6">
          <small>Indikator Kinerja :</small>
          <b-form-textarea
            v-model="inputVal[index].indikatorKinerja"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
          />
        </b-col>
        <b-col cols="12" class="mt-1">
          <small>Formula :</small>
          <!-- Document editor -->
          <!-- <vue-document-editor
              ref="editor"
              class="editor"
              :content.sync="inputVal[index].formula"
              :zoom="zoom"
              :page_format_mm="page_format_mm"
              :page_margins="page_margins"
              :display="display"
            /> -->
          <!-- <b-row>
              <b-col cols="12">
                <b-form-input v-model="inputVal[index].formulaText" />
              </b-col>
            </b-row> -->
          <div>
            <b-row>
              <b-col cols="12">
                <b-form-textarea
                  v-model="inputVal[index].formulaText"
                  :disabled="disabled"
                />
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '∑'
                  "
                  >∑</b-button
                >
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '²'
                  "
                  >x²</b-button
                >
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '³'
                  "
                  >x³</b-button
                >
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '≥'
                  "
                >
                  ≥
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '≤'
                  "
                >
                  ≤
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '∫'
                  "
                >
                  ∫
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '±'
                  "
                >
                  ±
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '∞'
                  "
                >
                  ∞
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + '꞉'
                  "
                >
                  ꞉
                </b-button>
              </b-col>
              <b-col cols="2">
                <b-button
                  :disabled="disabled"
                  variant="outline-primary"
                  @click="
                    inputVal[index].formulaText =
                      inputVal[index].formulaText + 'п'
                  "
                >
                  п
                </b-button>
              </b-col>
            </b-row>
          </div>
        </b-col>
        <b-col cols="6">
          <small>Sumber Data :</small>
          <b-form-textarea
            v-model="inputVal[index].sumberData"
            :disabled="disabled"
            :placeholder="placeholder"
            rows="3"
          />
        </b-col>
        <b-col cols="6">
          <small>Deskripsi:</small>
          <b-button
            v-b-tooltip.html
            title="Field dapat diisi free text dan digunakan untuk memberikan penjelasan atas 'Target Tren' yang dipilih (merupakan definisi dari Target Tren Positif, Negatif, Netral)"
            variant="link"
            small
          >
            <feather-icon icon="InfoIcon" class="mr-50" />
          </b-button>
          <b-form-textarea
            v-model="inputVal[index].targetKinerja"
            :disabled="disabled"
            type="text"
          />
        </b-col>
        <b-col cols="6">
          <small>Target Tren :</small>
          <v-select
            v-model="inputVal[index].targetTren"
            :options="['Negative', 'Netral', 'Positif']"
            :disabled="disabled"
            :clearable="false"
          />
        </b-col>
        <b-col cols="6">
          <small>Periode Pengukuran :</small>
          <v-select
            v-model="inputVal[index].periodePengukuran"
            :options="[
              'Harian',
              'Mingguan',
              'Bulanan',
              'Triwulan',
              'Semester',
              'Tahunan',
              'Situasional'
            ]"
            :disabled="disabled"
            :clearable="false"
          />
          <div v-if="inputVal[index].periodePengukuran === 'Situasional'">
            <small>Keterangan Situasional :</small>
            <b-form-input
              v-model="inputVal[index].situasional"
              :disabled="disabled"
              type="text"
            />
          </div>
        </b-col>
      </b-row>
    </b-card>
    <br />
    <b-button variant="link" @click="addData"
      >+ Tambah Indikator Kinerja</b-button
    >
  </div>
</template>
<script>
import vSelect from 'vue-select'

export default {
  components: {
    vSelect
  },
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
      type: Array,
      default: () => [
        {
          sasaranKinerja: '',
          indikatorKinerja: '',
          formulaText: '∑=',
          sumberData: null,
          targetKinerja: '',
          targetTren: '',
          periodePengukuran: '',
          imageFormula: null,
          indikatorAtas: 'indikator atas',
          indikatorBawah: 'indikator bawah',
          situasional: ''
        }
      ]
    }
  },
  data: () => ({
    formula:
      // eslint-disable-next-line no-useless-escape
      '<p>\\begin{eqnarray*} \\frac{20}{3}=6.66= 6\\mbox{ hours and } 40 \\mbox{ minutes}. \\end{eqnarray*} </p>',
    isCompleted: false,
    selected: null,
    optionRelatedDocument: [],
    config: {
      smartMode: true,
      virtualKeyboardMode: 'manual'
    },
    addVal: {
      sasaranKinerja: '',
      indikatorKinerja: '',
      formulaText: '∑=',
      sumberData: null,
      targetKinerja: '',
      targetTren: '',
      periodePengukuran: '',
      imageFormula: null,
      indikatorAtas: 'indikator atas',
      indikatorBawah: 'indikator bawah',
      situasional: ''
    },
    zoom: 1,
    zoom_min: 0.1,
    zoom_max: 5.0,
    page_format_mm: [210, 30],
    page_margins: '2mm 2mm 2mm 2mm',
    display: 'vertical', // ["grid", "vertical", "horizontal"]
    mounted: false, // will be true after this component is mounted
    undo_count: -1, // contains the number of times user can undo (= current position in content_history)
    content_history: [] // contains the content states for undo/redo operations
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
    },
    // This is the menu content
    menu() {
      return [
        // Main commands
        {
          text: 'Print',
          title: 'Print',
          icon: 'print',
          click: () => window.print()
        },
        {
          // Format menu
          text: this.current_format_name,
          title: 'Format',
          icon: 'crop_free',
          chevron: true,
          menu: this.formats.map(([text, w, h]) => {
            return {
              text,
              active:
                // eslint-disable-next-line eqeqeq
                this.page_format_mm[0] == w && this.page_format_mm[1] == h,
              click: () => {
                this.page_format_mm = [w, h]
              }
            }
          }),
          menu_width: 80,
          menu_height: 280
        },
        {
          // Zoom menu
          text: Math.floor(this.zoom * 100) + '%',
          title: 'Zoom',
          icon: 'zoom_in',
          chevron: true,
          menu: [
            ['200%', 2.0],
            ['150%', 1.5],
            ['125%', 1.25],
            ['100%', 1.0],
            ['75%', 0.75],
            ['50%', 0.5],
            ['25%', 0.25]
          ].map(([text, zoom]) => {
            return {
              text,
              // eslint-disable-next-line eqeqeq
              active: this.zoom == zoom,
              click: () => {
                this.zoom = zoom
              }
            }
          }),
          menu_width: 80,
          menu_height: 280,
          menu_class: 'align-center'
        }
      ]
    },
    // Formats management
    current_format_name() {
      const format = this.formats.find(
        // eslint-disable-next-line camelcase
        ([, width_mm, height_mm]) =>
          // eslint-disable-next-line eqeqeq, camelcase
          this.page_format_mm[0] == width_mm &&
          // eslint-disable-next-line eqeqeq, camelcase
          this.page_format_mm[1] == height_mm
      )
      return format
        ? format[0]
        : this.page_format_mm[0] + 'mm x ' + this.page_format_mm[1] + 'mm'
    },
    formats: () => [
      ['A0', 841, 1189],
      ['A0L', 1189, 841],
      ['A1', 594, 841],
      ['A1L', 841, 594],
      ['A2', 420, 594],
      ['A2L', 594, 420],
      ['A3', 297, 420],
      ['A3L', 420, 297],
      ['A4', 210, 297],
      ['A4L', 297, 210],
      ['A5', 148, 210],
      ['A5L', 210, 148],
      ['A6', 105, 148],
      ['A6L', 148, 105]
    ],

    // Margins management
    current_margins_name() {
      const margins = this.margins.find(
        // eslint-disable-next-line eqeqeq
        ([, margins]) => this.page_margins == margins
      )
      return margins ? margins[0] : this.page_margins
    },
    margins: () => [
      ['Medium', '20mm'],
      ['Small', '15mm'],
      ['Slim', '10mm 15mm'],
      ['Tiny', '5mm']
    ],

    // Current text style management
    current_text_style() {
      return this.mounted ? this.$refs.editor.current_text_style : false
    },
    isLeftAligned() {
      return ['start', 'left', '-moz-left'].includes(
        this.current_text_style.textAlign
      )
    },
    isRightAligned() {
      return ['end', 'right', '-moz-right'].includes(
        this.current_text_style.textAlign
      )
    },
    isCentered() {
      return ['center', '-moz-center'].includes(
        this.current_text_style.textAlign
      )
    },
    isJustified() {
      return ['justify', 'justify-all'].includes(
        this.current_text_style.textAlign
      )
    },
    isBold() {
      const fontWeight = this.current_text_style.fontWeight
      return (
        fontWeight &&
        // eslint-disable-next-line eqeqeq
        (parseInt(fontWeight) > 400 || fontWeight.indexOf('bold') == 0)
      )
    },
    isItalic() {
      // eslint-disable-next-line eqeqeq
      return this.current_text_style.fontStyle == 'italic'
    },
    isUnderline() {
      // text-decoration is not overridden by children, so we query the parent stack
      const stack = this.current_text_style.textDecorationStack
      // eslint-disable-next-line eqeqeq
      return stack && stack.some(d => d.indexOf('underline') == 0)
    },
    isStrikeThrough() {
      // text-decoration is not overridden by children, so we query the parent stack
      const stack = this.current_text_style.textDecorationStack
      // eslint-disable-next-line eqeqeq
      return stack && stack.some(d => d.indexOf('line-through') == 0)
    },
    isNumberedList() {
      return (
        this.current_text_style.isList &&
        // eslint-disable-next-line eqeqeq
        this.current_text_style.listStyleType == 'decimal'
      )
    },
    isBulletedList() {
      return (
        this.current_text_style.isList &&
        ['disc', 'circle'].includes(this.current_text_style.listStyleType)
      )
    },
    isH1() {
      // eslint-disable-next-line eqeqeq
      return this.current_text_style.headerLevel == 1
    },
    isH2() {
      // eslint-disable-next-line eqeqeq
      return this.current_text_style.headerLevel == 2
    },
    isH3() {
      // eslint-disable-next-line eqeqeq
      return this.current_text_style.headerLevel == 3
    },
    curColor() {
      return this.current_text_style.color || 'transparent'
    },

    // Platform management
    isMacLike: () => /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform),

    // Undo / redo flags
    can_undo() {
      return this.undo_count > 0
    },
    can_redo() {
      return this.content_history.length - this.undo_count - 1 > 0
    }
  },
  watch: {
    content: {
      immediate: true,
      // Fill undo / redo history stack on user input
      // eslint-disable-next-line camelcase
      handler(new_content) {
        if (!this._mute_next_content_watcher) {
          // only update the stack when content is changed by user input, not undo/redo commands
          // eslint-disable-next-line camelcase
          this.content_history[++this.undo_count] = new_content
          this.content_history.length = this.undo_count + 1 // remove all redo items
        }
        this._mute_next_content_watcher = false
      }
    }
  },
  async mounted() {
    this.mounted = true
    if (!this.inputVal) {
      this.inputVal = [
        {
          sasaranKinerja: '',
          indikatorKinerja: '',
          formulaText: '∑=',
          sumberData: null,
          targetKinerja: '',
          targetTren: '',
          periodePengukuran: '',
          imageFormula: null,
          indikatorAtas: 'indikator atas',
          indikatorBawah: 'indikator bawah',
          situasional: ''
        }
      ]
    }
    await this.$axios.get('/items/business_process_index').then(response => {
      this.optionsIndexProbis = response.data.data
    })
    await this.$axios
      .get('/items/mt_departments?filter[department_level][_eq]=1')
      .then(response => {
        this.optionsDirectorate = response.data.data
      })
    await this.$axios
      .get(
        '/items/area_numbering_applies?sort=created_at&filter[instansi][_eq]=' +
          this.$auth.user.instansi
      )
      .then(response => {
        this.optionsApplicable = response.data.data
      })
    await this.$axios
      .get('/items/business_process_levels?filter[level]=1')
      .then(response => {
        this.optionsIndexLevelOne = response.data.data
      })
  },

  created() {
    // Initialize gesture flags
    // eslint-disable-next-line camelcase
    let start_zoom_gesture = false
    // eslint-disable-next-line camelcase
    let start_dist_touch = false
    // eslint-disable-next-line camelcase
    let start_zoom_touch = false

    // Manage ctrl+scroll zoom (or trackpad pinch)
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener(
      'wheel',
      e => {
        if (e.ctrlKey) {
          e.preventDefault()
          this.zoom = Math.min(
            Math.max(this.zoom - e.deltaY * 0.01, this.zoom_min),
            this.zoom_max
          )
        }
      },
      { passive: false }
    )

    // Manage trackpad pinch on Safari
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener('gesturestart', e => {
      e.preventDefault()
      // eslint-disable-next-line camelcase
      start_zoom_gesture = this.zoom
    })
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener('gesturechange', e => {
      e.preventDefault()
      // eslint-disable-next-line camelcase
      if (!start_zoom_touch) {
        this.zoom = Math.min(
          // eslint-disable-next-line camelcase
          Math.max(start_zoom_gesture * e.scale, this.zoom_min),
          this.zoom_max
        )
      }
    })
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener('gestureend', () => {
      // eslint-disable-next-line camelcase
      start_zoom_gesture = false
    })

    // Manage pinch to zoom for touch devices
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener(
      'touchstart',
      e => {
        // eslint-disable-next-line eqeqeq
        if (e.touches.length == 2) {
          e.preventDefault()
          // eslint-disable-next-line camelcase
          start_dist_touch = Math.hypot(
            e.touches[0].pageX - e.touches[1].pageX,
            e.touches[0].pageY - e.touches[1].pageY
          )
          // eslint-disable-next-line camelcase
          start_zoom_touch = this.zoom
        }
      },
      { passive: false }
    )
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener(
      'touchmove',
      e => {
        // eslint-disable-next-line camelcase
        if (start_dist_touch && start_zoom_touch) {
          e.preventDefault()
          const zoom =
            // eslint-disable-next-line camelcase
            (start_zoom_touch *
              Math.hypot(
                e.touches[0].pageX - e.touches[1].pageX,
                e.touches[0].pageY - e.touches[1].pageY
              )) /
            // eslint-disable-next-line camelcase
            start_dist_touch
          this.zoom = Math.min(Math.max(zoom, this.zoom_min), this.zoom_max)
        }
      },
      { passive: false }
    )
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener(
      'touchend',
      () => {
        // eslint-disable-next-line camelcase
        start_dist_touch = false
        // eslint-disable-next-line camelcase
        start_zoom_touch = false
      },
      { passive: false }
    )

    // Manage history undo/redo events
    // eslint-disable-next-line camelcase
    const manage_undo_redo = e => {
      switch (e && e.inputType) {
        case 'historyUndo':
          e.preventDefault()
          e.stopPropagation()
          this.undo()
          break
        case 'historyRedo':
          e.preventDefault()
          e.stopPropagation()
          this.redo()
          break
      }
    }
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener('beforeinput', manage_undo_redo)
    // eslint-disable-next-line nuxt/no-globals-in-created
    window.addEventListener('input', manage_undo_redo) // in case of beforeinput event is not implemented (Firefox)

    // If your component is susceptible to be destroyed, don't forget to
    // use window.removeEventListener in the Vue.js beforeDestroy handler
  },

  methods: {
    async captureFormula(index) {
      const el = this.$refs.capture
      const options = {
        type: 'dataURL'
      }
      this.inputVal[index].imageFormula = await this.$html2canvas(el, options)
    },
    addData() {
      this.inputVal.push(this.addVal)
    },

    // Page overlays (headers, footers, page numbers)
    overlay(page, total) {
      // Add page numbers on each page
      const html =
        '<div style="position: absolute; top: 10mm; bottom: 10mm; ' +
        'right' +
        ': 10mm"> ' +
        page +
        ' / ' +
        total +
        '</div>'
      return html
    },

    // Undo / redo functions examples
    undo() {
      if (this.can_undo) {
        this._mute_next_content_watcher = true
        this.content = this.content_history[--this.undo_count]
      }
    },
    redo() {
      if (this.can_redo) {
        this._mute_next_content_watcher = true
        this.content = this.content_history[++this.undo_count]
      }
    },
    resetContentHistory() {
      this.content_history = []
      this.undo_count = -1
    },
    deleteItems(key) {
      this.inputVal.splice(key, 1)
    },

    // Insert page break function example
    async insertPageBreak() {
      // insert paragraph at caret position
      document.execCommand('insertParagraph')

      // insert a marker at caret position (start of the new paragraph)
      const marker = '###PB###' // must be regex compatible
      document.execCommand('insertText', false, marker)

      // wait for DOM update
      await this.$nextTick()

      // find the marker inside content items and split this content item in two items between the two paragraphs
      // only match root tags (p, div, h1, h2...) to avoid non-root tags like <li>
      const regexp = new RegExp('<(p|div|h\\d)( [^/>]+)*>(<[^/>]+>)*' + marker)
      for (let i = 0; i < this.content.length; i++) {
        const item = this.content[i]
        if (typeof item !== 'string') continue
        const match = regexp.exec(item)
        if (match) {
          // eslint-disable-next-line camelcase
          const tags_open = match[0].slice(0, -marker.length)
          // eslint-disable-next-line camelcase
          let content_plus_tags_close = item.substr(
            match.index + match[0].length
          )
          // insert <br> to empty pages that would not be handled correctly by contenteditable
          // eslint-disable-next-line eqeqeq
          if (content_plus_tags_close.indexOf('</') == 0)
            // eslint-disable-next-line camelcase
            content_plus_tags_close = '<br>' + content_plus_tags_close
          this.content.splice(
            i,
            1,
            item.substr(0, match.index),
            // eslint-disable-next-line camelcase
            tags_open + content_plus_tags_close
          )
          return
        }
      }

      // if the code didn't return before, the split didn't work (e.g. inside a <li>). just remove the marker from the content
      for (let i = 0; i < this.content.length; i++) {
        const item = this.content[i]
        if (typeof item !== 'string' || !item.includes(marker)) continue
        this.content.splice(i, 1, item.replace(marker, ''))
        break
      }
    }
  }
}
</script>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 60px;
}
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
