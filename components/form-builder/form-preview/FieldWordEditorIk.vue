<template>
  <div class="main">
    <!-- Top bar -->
    <vue-file-toolbar-menu :content="menu" class="bar" />

    <!-- Document editor -->
    <vue-document-editor
      ref="editor"
      class="editor"
      :content.sync="content"
      :overlay="overlay"
      :zoom="zoom"
      :page_format_mm="page_format_mm"
      :page_margins="page_margins"
      :display="display"
    />
  </div>
</template>

<script>
import VueFileToolbarMenu from 'vue-file-toolbar-menu'
// import InvoiceTemplate from '~/components/vue-word-editor/InvoiceTemplate.vue'
import VueDocumentEditor from 'vue-document-editor'
import moment from 'moment'
import PetunjukTeknis from './PetunjukTeknis.vue'
import logo from '~/mixins/logo'

export default {
  components: { VueDocumentEditor, VueFileToolbarMenu },
  mixins: [logo],
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: Object,
      default: () => ({})
    },
    approver: {
      type: Object,
      default: () => ({})
    }
  },

  data() {
    return {
      // This is where the pages content is stored and synced
      content: [],
      zoom: 0.75,
      zoom_min: 0.1,
      zoom_max: 5.0,
      page_format_mm: [297, 420],
      page_margins: '65mm 20mm 20mm 30mm',
      display: 'vertical', // ["grid", "vertical", "horizontal"]
      mounted: false, // will be true after this component is mounted
      undo_count: -1, // contains the number of times user can undo (= current position in content_history)
      content_history: [] // contains the content states for undo/redo operation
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
    },
    placeholder() {
      return this.decorator.placeholder || 'Enter the time'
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
          text: 'Reformat Document',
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
      // ['A0', 841, 1189],
      // ['A0L', 1189, 841],
      // ['A1', 594, 841],
      // ['A1L', 841, 594],
      // ['A2', 420, 594],
      // ['A2L', 594, 420],
      // ['A3', 297, 420],
      // ['A3L', 420, 297],
      // ['A4', 210, 297],
      // ['A4L', 297, 210],
      // ['A5', 148, 210],
      // ['A5L', 210, 148],
      // ['A6', 105, 148],
      // ['A6L', 148, 105]
      ['A4', 297, 420],
      ['A4L', 420, 297]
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

  mounted() {
    this.mounted = true
    this.setLogo()
    this.content = []
    for (let index = 0; index < 4; index++) {
      if (index === 0) {
        this.content.push(`<div> <p style="margin-left:0.13in;" >
          <br>
          <span style="font-size:medium;"><strong>LEMBAR PENGESAHAN DAN REGISTRASI DOKUMEN TERKENDALI</strong></span>
      </p>
      <figure class="table">
          <table class="ck-table-resized" style="border-color:hsl(0, 0%, 30%);border-style:solid;">
              <colgroup><col style="width:25%;"><col style="width:25%;"><col style="width:25%;"><col style="width:25%;"></colgroup>
              <tbody>
                  <tr>
                      <td style="background-color:#f2f2f2;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="text-align:center;">
                              
                              
                          </p>
                      </td>
                      <td style="background-color:#f2f2f2;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="text-align:center;">
                              <span style="font-size:medium;"><strong>NAMA JABATAN</strong></span>
                          </p>
                      </td>
                      <td style="background-color:#f2f2f2;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="text-align:center;">
                              <span style="font-size:medium;"><strong>TANGGAL</strong></span>
                          </p>
                      </td>
                      <td style="background-color:#f2f2f2;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="text-align:center;">
                              <span style="font-size:medium;"><strong>TANDA TANGAN</strong></span>
                          </p>
                      </td>
                  </tr>
                  <tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <span style="font-size:medium;">Dibuat Oleh :</span>
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <span style="font-size:medium;">${this.approver
                            ?.created_by &&
                            this.approver?.created_by[0]?.job_title}</span>
                      </td>
                      <td style="text-align:center; font-size:medium; background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.created_by &&
                            this.approver?.created_by[0]?.created_at
                              ? this.approver?.created_by &&
                                this.approver?.created_by[0]?.created_at
                              : '-'
                          }
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.created_by &&
                            this.approver?.created_by[0]?.qrCode
                              ? `<img src="${this.approver?.created_by &&
                                  this.approver?.created_by[0]
                                    ?.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>
                  <tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <span style="font-size:medium;">Diperiksa Oleh :</span>
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="font-size:medium;">${
                            this.approver?.checked_by &&
                            this.approver?.checked_by[0]?.is_replacement
                              ? 'Sebagai Pelaksana Harian'
                              : ''
                          }</p>

                          <span style="font-size:medium;">${this.approver
                            ?.checked_by &&
                            this.approver?.checked_by[0]?.job_title}</span>
                      </td>
                      <td style="text-align:center; font-size:medium; background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.checked_by &&
                            this.approver?.checked_by[0]?.created_at
                              ? this.approver?.checked_by &&
                                this.approver?.checked_by[0]?.created_at
                              : '-'
                          }
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.checked_by &&
                            this.approver?.checked_by[0]?.qrCode
                              ? `<img src="${this.approver?.checked_by &&
                                  this.approver?.checked_by[0]
                                    ?.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>
                  ${this.approver?.checked_by &&
                    this.approver?.checked_by
                      ?.map((element, idx) => {
                        if (idx > 0) {
                          return `<tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          
                          
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="font-size:medium;">${
                            element.is_replacement
                              ? 'Sebagai Pelaksana Harian'
                              : ''
                          }</p>

                          <span style="font-size:medium;">${
                            element.job_title
                          }</span>
                      </td>
                      <td style="text-align:center;background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${element.created_at ? element.created_at : '-'}
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            element.qrCode
                              ? `<img src="${element.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>`
                        } else {
                          return null
                        }
                      })
                      .join('')}
                  
                  <tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;"}>
                          <span style="font-size:medium;">Disetujui Oleh :</span>
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="font-size:medium;">${
                            this.approver?.approved_by &&
                            this.approver?.approved_by[0]?.is_replacement
                              ? 'Sebagai Pelaksana Harian'
                              : ''
                          }</p>

                          <span style="font-size:medium;">${this.approver
                            ?.approved_by &&
                            this.approver?.approved_by[0]?.job_title}</span>
                      </td>
                      <td style=" text-align:center; font-size:medium; background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.approved_by &&
                            this.approver?.approved_by[0]?.created_at
                              ? this.approver?.approved_by &&
                                this.approver?.approved_by[0]?.created_at
                              : '-'
                          }
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            this.approver?.approved_by &&
                            this.approver?.approved_by[0]?.qrCode
                              ? `<img src="${this.approver?.approved_by &&
                                  this.approver?.approved_by[0]
                                    ?.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>
                  ${this.approver?.published_by &&
                    this.approver?.published_by
                      ?.map((element, idx) => {
                        if (idx === 0) {
                          return `<tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                        <span style="font-size:medium;">Ditinjau Oleh :</span>
                          
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="font-size:medium;">${
                            element.is_replacement
                              ? 'Sebagai Pelaksana Harian'
                              : ''
                          }</p>

                          <span style="font-size:medium;">${
                            element.job_title
                          }</span>
                      </td>
                      <td style="text-align:center;background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${element.created_at ? element.created_at : '-'}
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            element.qrCode
                              ? `<img src="${element.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>`
                        } else {
                          return `<tr>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                        
                          
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          <p style="font-size:medium;">${
                            element.is_replacement
                              ? 'Sebagai Pelaksana Harian'
                              : ''
                          }</p>

                          <span style="font-size:medium;">${
                            element.job_title
                          }</span>
                      </td>
                      <td style="text-align:center;background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${element.created_at ? element.created_at : '-'}
                      </td>
                      <td style="background-color:transparent;border-color:hsl(0, 0%, 60%);border-style:solid;">
                          ${
                            element.qrCode
                              ? ` <img src="${element.qrCode}" width="75" height="auto">`
                              : ''
                          }
                          
                      </td>
                  </tr>`
                        }
                      })
                      .join('')}
                  
              </tbody>
          </table>
      </figure>`)
      } else if (index === 1) {
        this.content.push(`<div>
              <ol type="I">
              <li>
                  <span style="font-size:medium;"><strong>EVALUASI DAN RIWAYAT PERUBAHAN</strong></span>
              </li>
            </ol>
          <p style="margin-left:0.36in;">
              <br>
              &nbsp;
          </p>
          <figure class="table">
              <table class="ck-table-resized">
                  <colgroup><col style="width:10%;"><col style="width:40%;"><col style="width:50%;"></colgroup>
                  <tbody>
                      <tr>
                          <td style="background-color:#f2f2f2; border-color:hsl(0, 0%, 30%);border-style:double;">
                              <p style="text-align:center;">
                                  <span style="font-size:medium;"><strong>NO</strong></span>
                              </p>
                          </td>
                          <td style="background-color:#f2f2f2; border-color:hsl(0, 0%, 30%);border-style:double;">
                              <p style="text-align:center;">
                                  <span style="font-size:medium;"><strong>TANGGAL</strong></span>
                              </p>
                          </td>
                          <td style="background-color:#f2f2f2; border-color:hsl(0, 0%, 30%);border-style:double;">
                              <p style="text-align:center;">
                                  <span style="font-size:medium;"><strong>HASIL EVALUASI DAN RIWAYAT PERUBAHAN</strong></span>
                              </p>
                          </td>
                      </tr>
                      ${this.inputVal.evaluasi_dan_riwayat_perubahan.value
                        .map((element, index) => {
                          return `<tr>
                          <td  style="background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;">
                              ${index + 1}
                          </td >
                          <td  style="background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;">
                            ${element.tanggal}
                          </td>
                          <td  style="background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;">
                            ${element.hasilEvaluasiDanRiwayatPerubahan}
                          </td>
                      </tr>`
                        })
                        .join('')}
                      
                  </tbody>
              </table>
          </figure>
          <p>
              <br>
              &nbsp;
          </p>
          <p>
              <br>
              &nbsp;
          </p>
          <p style="text-align:center;">
              <br>
              &nbsp;
          </p>`)
      } else if (index === 2) {
        this.content.push(`<ol type="I"  start="2">
        <li>
            <span><strong>RUANG LINGKUP</strong></span>
        </li>
      

        <span style="font-size:medium;">1. Ruang Lingkup Bidang</span>
          
          <pre style="white-space: pre-wrap;word-break: break-word;background-color:#fff;border-color:#fff;font-size:medium;">${this
            .inputVal.ruang_lingkup &&
            this.inputVal.ruang_lingkup.value.bidang}</pre>
      
          <span style="font-size:medium;">2. Ruang Lingkup Wilayah</span>
      
          <pre style="white-space: pre-wrap;word-break: break-word;background-color:#fff;border-color:#fff;font-size:medium;">${this
            .inputVal.ruang_lingkup &&
            this.inputVal.ruang_lingkup.value.wilayah}</pre>
      
          <span style="font-size:medium;">3. Ruang Lingkup Proses</span>
      
          <pre style="white-space: pre-wrap;word-break: break-word;background-color:#fff;border-color:#fff;font-size:medium;">${this
            .inputVal.ruang_lingkup &&
            this.inputVal.ruang_lingkup.value.proses}</pre>
 </ol>`)
      }
      // else if (index === 3) {
      //   for (
      //     let idg = 0;
      //     idg < this.inputVal.penjelasan_prosedur.value.length;
      //     idg++
      //   ) {
      //     for (
      //       let idx = 0;
      //       idx < this.inputVal.penjelasan_prosedur.value[idg].items.length;
      //       idx++
      //     ) {
      //       this.content.push({
      //         template: PetunjukTeknis,
      //         props: {
      //           number: idg,
      //           point: idx,
      //           data: this.inputVal.penjelasan_prosedur.value[idg],
      //           item: this.inputVal.penjelasan_prosedur.value[idg].items[idx]
      //         }
      //       })
      //     }
      //   }
      // }
      else if (index === 3) {
        for (
          let idg = 0;
          idg < this.inputVal.penjelasan_prosedur.value.length;
          idg++
        ) {
          if (this.inputVal.penjelasan_prosedur.value[idg].type === 'data') {
            for (
              let idx = 0;
              idx < this.inputVal.penjelasan_prosedur.value[idg].items.length;
              idx++
            ) {
              this.content.push({
                template: PetunjukTeknis,
                props: {
                  number: idg,
                  point: idx,
                  data: this.inputVal.penjelasan_prosedur.value[idg],
                  item: this.inputVal.penjelasan_prosedur.value[idg].items[idx]
                }
              })
            }
          } else if (
            this.inputVal.penjelasan_prosedur.value[idg].type === 'excel'
          ) {
            this.content.push({
              template: PetunjukTeknis,
              props: {
                number: idg,
                point: 0,
                data: this.inputVal.penjelasan_prosedur.value[idg]
              }
            })
          } else if (
            this.inputVal.penjelasan_prosedur.value[idg].type === 'image'
          ) {
            this.content.push({
              template: PetunjukTeknis,
              props: {
                number: idg,
                point: 0,
                data: this.inputVal.penjelasan_prosedur.value[idg]
              }
            })
          } else {
            this.content.push({
              template: PetunjukTeknis,
              props: {
                number: idg,
                point: 0,
                data: this.inputVal.penjelasan_prosedur.value[idg]
              }
            })
          }
        }
      }
    }
  },

  methods: {
    // Page overlays (headers, footers, page numbers)
    overlay(page, total) {
      // Add page numbers on each page
      let html =
        '<div style="position: absolute; top: 100mm; bottom: 20mm; margin-left: 150mm margin-right: 100mm; display: -webkit-flex;display: flex;-webkit-justify-content: center;justify-content: center; ' +
        'left' +
        ': 70mm"> <h1 style="color: rgba( 0, 0, 0 , 0.2 ); -ms-transform: rotate(-20deg); transform: rotate(-35deg);text-align: center;text-transform: uppercase;">' +
        `${''}` +
        '</h1></div>'
      html += `<div style="position: absolute; left: 0; top: 0; right: 0; padding: 5mm 20mm; "><figure class="table" style="width:100%;">
    <table class="ck-table-resized">
        <colgroup><col style="width:25.9%;"><col style="width:41.67%;"><col style="width:11.29%;"><col style="width:4.56%;"><col style="width:16.58%;"></colgroup>
        <tbody>
            <tr>
                <td style="border:1px solid #000000;padding:0in 0.08in;" rowspan="4">
                    <p style="text-align:center;">
                        <img src="${this.logo}" width="130" height="25">&nbsp;
                        <br>
                        &nbsp;
                    </p>
                </td>
                <td style="border:1px solid #000000;padding:0in 0.08in;" rowspan="2">
                    <p style="text-align:center;">
                        
                     <span style="font-size:medium;">${
                       this.$auth.user.instansi === 'PLJM'
                         ? 'PT PELINDO JASA MARITIM'
                         : this.inputVal.penomoran_dokumen.value.directorate &&
                           this.inputVal.penomoran_dokumen.value.directorate?.name.toUpperCase()
                     }</span><br>
                    
                    <span style="font-size:medium;">${this.inputVal.penomoran_dokumen.value.division?.name.toUpperCase()}</span><br>
                
                    <span style="font-size:medium;">${
                      this.$auth.user.instansi !== 'PLJM' &&
                      this.inputVal.penomoran_dokumen.value.department
                        ? this.inputVal.penomoran_dokumen.value.department
                            ?.map((element, index) => {
                              return `<span>${element.name.toUpperCase()} , </span>`
                            })
                            .join('')
                        : ''
                    }</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left:1px solid #000000;border-right-style:none;border-top:1px solid #000000;padding:0in 0in 0in 0.08in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium"><span lang="id-ID" dir="ltr">Nomor IK</span></span>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right-style:none;border-top:1px solid #000000;padding:0in;">
                    <p style="text-align:center;">
                        <span style="font-family:Pragmatica, serif;font-size:medium">:</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right:1px solid #000000;border-top:1px solid #000000;padding:0in 0.08in 0in 0in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium"><span lang="id-ID" dir="ltr">${
                      this.inputVal.penomoran_dokumen.value.documentNumber
                    }</span></span>
                </td>
            </tr>
            <tr>
                <td style="border-bottom:1px solid #000000;border-left:1px solid #000000;border-right-style:none;border-top:1px solid #000000;padding:0in 0in 0in 0.08in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium">Index SOP</span>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right-style:none;border-top:1px solid #000000;padding:0in;">
                    <p style="text-align:center;">
                        <span style="font-family:Pragmatica, serif;font-size:medium">:</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right:1px solid #000000;border-top:1px solid #000000;padding:0in 0in 0in 0in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium"><span lang="id-ID" dir="ltr">${
                      this.inputVal.penomoran_dokumen.value.probisIndex
                    }</span></span>
                </td>
            </tr>
            <tr>
                <td style="border:1px solid #000000;padding:0in 0.08in;" rowspan="2">
                    <p style="text-align:center;">
                        <span style="font-family:Pragmatica, serif;font-size:medium">${this.inputVal.judul.value.toUpperCase()}</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left:1px solid #000000;border-right-style:none;border-top:1px solid #000000;padding:0in 0in 0in 0.08in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium">Tanggal</span>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right-style:none;border-top:1px solid #000000;padding:0in;">
                    <p style="text-align:center;">
                        <span style="font-family:Pragmatica, serif;font-size:medium">:</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right:1px solid #000000;border-top:1px solid #000000;padding:0in 0.08in 0in 0in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium">../../…</span>
                </td>
            </tr>
            <tr>
                <td style="border-bottom:1px solid #000000;border-left:1px solid #000000;border-right-style:none;border-top:1px solid #000000;padding:0in 0in 0in 0.08in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium">Halaman</span>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right-style:none;border-top:1px solid #000000;padding:0in;">
                    <p style="text-align:center;">
                        <span style="font-family:Pragmatica, serif;font-size:medium">:</span>
                    </p>
                </td>
                <td style="border-bottom:1px solid #000000;border-left-style:none;border-right:1px solid #000000;border-top:1px solid #000000;padding:0in 0in 0in 0in;">
                    <span style="font-family:Pragmatica, serif;font-size:medium">${page +
                      ' / ' +
                      total}
        </span>
                </td>
            </tr>
        </tbody>
    </table>
</figure></div>`
      html += `<div style="border:1px solid #000000;position: absolute; left: 20mm; right: 20mm; bottom: 5mm; color:#0070c0; text-align:center;  style="font-size:medium;""><span>Nama Pengunduh: ${
        this.$auth.user.first_name
      } ${this.$auth.user.last_name}</span> <br />
            <span>Jabatan Pengunduh: ${this.$auth.user.i_job_name}</span>
            <br />
            <span>NIPP Pengunduh: ${this.$auth.user.nip_new}</span>
            <br />
            <span>Tanggal Pengunduhan Dokumen: ${moment().format(
              'LLLL'
            )}</span></div>`
      html += `<h1 style="color: rgba( 0, 0, 0 , 0.2 ); -ms-transform: rotate(-20deg); transform: rotate(-35deg);text-align: center;text-transform: uppercase; margin-top: 50rem;">Draft Untuk Informasi Kepada ${this.$auth.user.full_name}</h1>`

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
        if (typeof item !== 'string') {
          continue
        }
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
          if (content_plus_tags_close.indexOf('</') == 0) {
            // eslint-disable-next-line camelcase, brace-style
            content_plus_tags_close = '<br>' + content_plus_tags_close
          }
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
        if (typeof item !== 'string' || !item.includes(marker)) {
          continue
        }
        this.content.splice(i, 1, item.replace(marker, ''))
        break
      }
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
</style>

<style scoped>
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
