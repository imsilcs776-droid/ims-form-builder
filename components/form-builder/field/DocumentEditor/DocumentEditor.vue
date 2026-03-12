<!-- eslint-disable vue/no-v-html -->
<template>
  <div ref="editor" class="editor">
    <!-- Page overlays (headers, footers, page numbers, ...) -->
    <div v-if="overlay" class="overlays">
      <div
        v-for="(page, page_idx) in pages"
        :key="page.uuid + '-overlay'"
        :ref="page.uuid + '-overlay'"
        class="overlay"
        :style="page_style(page_idx, false)"
      >
        >
      </div>
    </div>

    <!-- Document editor -->
    <div
      ref="content"
      class="content"
      :contenteditable="editable"
      :style="page_style(-1)"
      @input="input"
      @keyup="process_current_text_style"
      @keydown="keydown"
    >
      <!-- Contains every page of the document (can be modified by the DOM afterwards) -->
      <div
        v-for="(page, page_idx) in pages"
        :key="page.uuid"
        :ref="page.uuid"
        class="page"
        :data-content-idx="page.content_idx"
        :data-page-idx="page_idx"
        :style="page_style(page_idx, page.template ? false : true)"
        :contenteditable="editable && !page.template ? true : false"
      >
        <component
          :is="page.template"
          v-if="page.template"
          v-bind.sync="page.props"
        />
      </div>
    </div>

    <!-- maybe new items (widgets, ...) will be inserted here in the future -->
  </div>
</template>

<script>
import {
  // eslint-disable-next-line camelcase
  move_children_forward_recursively,
  // eslint-disable-next-line camelcase
  move_children_backwards_with_merging
} from './imports/page-transition-mgmt.js'

export default {
  props: {
    // This contains the initial content of the document that can be synced
    // It must be an Array: each array item is a new set of pages containing the
    // item (string or component). You can see that as predefined page breaks.
    // See the Demo.vue file for a good usage example.
    content: {
      type: Array,
      required: true
    },

    // Display mode of the pages
    display: {
      type: String,
      default: 'grid' // ["grid", "horizontal", "vertical"]
    },

    // Sets whether document text can be modified
    editable: {
      type: Boolean,
      default: true
    },

    // Overlay function returning page headers and footers in HTML
    // eslint-disable-next-line vue/require-default-prop
    overlay: Function,

    // Pages format in mm (should be an array containing [width, height])
    // eslint-disable-next-line vue/prop-name-casing
    page_format_mm: {
      type: Array,
      default: () => [210, 297]
    },

    // Page margins in CSS
    // eslint-disable-next-line vue/prop-name-casing
    page_margins: {
      type: [String, Function],
      default: '10mm 15mm'
    },

    // Display zoom. Only acts on the screen display
    zoom: {
      type: Number,
      default: 1.0
    },

    // "Do not break" test function: should return true on elements you don't want to be split over multiple pages but rather be moved to the next page
    // eslint-disable-next-line vue/prop-name-casing, vue/require-default-prop
    do_not_break: Function
  },

  data() {
    return {
      pages: [], // contains {uuid, content_idx, prev_html, template, props} for each pages of the document
      pages_height: 0, // real measured page height in px (corresponding to page_format_mm[1])
      editor_width: 0, // real measured with of an empty editor <div> in px
      prevent_next_content_update_from_parent: false, // workaround for infinite update loop
      current_text_style: false // contains the style at caret position
    }
  },

  computed: {
    css_media_style() {
      // creates a CSS <style> and returns it
      const style = document.createElement('style')
      document.head.appendChild(style)
      return style
    }
  },

  // Watch for changes and adapt content accordingly
  watch: {
    page_format_mm: {
      async handler() {
        this.update_css_media_style()
        await this.reset_content()
      }
    },
    page_margins: {
      async handler() {
        await this.reset_content()
      }
    },
    content: {
      async handler() {
        // prevent infinite loop as reset_content triggers a content update and it's async
        if (this.prevent_next_content_update_from_parent) {
          this.prevent_next_content_update_from_parent = false
        } else await this.reset_content()
      }
    }
  },

  mounted() {
    this.update_editor_width()
    this.update_css_media_style()
    this.reset_content()
    window.addEventListener('resize', this.update_editor_width)
    window.addEventListener('click', this.process_current_text_style)
    window.addEventListener('beforeprint', this.before_print)
    window.addEventListener('afterprint', this.after_print)
  },

  beforeDestroy() {
    window.removeEventListener('resize', this.update_editor_width)
    window.removeEventListener('click', this.process_current_text_style)
    window.removeEventListener('beforeprint', this.before_print)
    window.removeEventListener('afterprint', this.after_print)
  },

  methods: {
    // Computes a random 5-char UUID
    new_uuid: () =>
      Math.random()
        .toString(36)
        .slice(-5),

    // Resets all content from the content property
    async reset_content() {
      // If provided content is empty, initialize it first and exit
      if (!this.content.length) {
        this.$emit('update:content', [''])
        return
      }

      // Delete all pages and set one new page per content item
      this.pages = this.content.length
        ? // eslint-disable-next-line camelcase
          this.content.map((content, content_idx) => ({
            uuid: this.new_uuid(),
            content_idx,
            template: content.template,
            props: content.props
          }))
        : [{ uuid: this.new_uuid(), content_idx: 0 }] // if content is empty

      // Get page height from first empty page
      await this.$nextTick() // wait for DOM update
      // eslint-disable-next-line camelcase
      const first_page_elt = this.$refs[this.pages[0].uuid][0]
      if (!this.$refs.content.contains(first_page_elt))
        this.$refs.content.appendChild(first_page_elt) // restore page in DOM in case it was removed
      this.pages_height = first_page_elt.clientHeight + 1 // allow one pixel precision

      // Initialize text pages
      for (const page of this.pages) {
        // eslint-disable-next-line camelcase
        const page_elt = this.$refs[page.uuid][0]

        // set raw HTML content
        if (!this.content[page.content_idx])
          page_elt.innerHTML = '<div><br></div>'
        else if (typeof this.content[page.content_idx] === 'string')
          page_elt.innerHTML =
            '<div>' + this.content[page.content_idx] + '</div>'
        // (else content is a component that is set in Vue.js <template>)

        // restore page in DOM in case it was removed
        if (!this.$refs.content.contains(page_elt))
          this.$refs.content.appendChild(page_elt)
      }

      // Spread content over several pages if it overflows
      await this.fit_content_over_pages()

      // Remove the text cursor from the content, if any (its position is lost anyway)
      this.$refs.content.blur()
    },

    // Spreads the HTML content over several pages until it fits
    async fit_content_over_pages() {
      // Data variable this.pages_height must have been set before calling this function
      if (!this.pages_height) return

      // Check that pages were not deleted from the DOM (start from the end)
      // eslint-disable-next-line camelcase
      for (let page_idx = this.pages.length - 1; page_idx >= 0; page_idx--) {
        const page = this.pages[page_idx]
        // eslint-disable-next-line camelcase
        const page_elt = this.$refs[page.uuid] && this.$refs[page.uuid][0]

        // if user deleted the page from the DOM, then remove it from this.pages array
        // eslint-disable-next-line camelcase
        if (!page_elt || !document.body.contains(page_elt))
          this.pages.splice(page_idx, 1)
      }

      // If all the document was wiped out, start a new empty document
      if (!this.pages.length) {
        this.$emit('update:content', [''])
        return
      }

      // Save current selection by inserting empty HTML elements at the start and the end of it
      const selection = window.getSelection()
      // eslint-disable-next-line camelcase
      const start_marker = document.createElement('null')
      // eslint-disable-next-line camelcase
      const end_marker = document.createElement('null')
      if (selection.rangeCount) {
        const range = selection.getRangeAt(0)
        range.insertNode(start_marker)
        range.collapse(false)
        range.insertNode(end_marker)
      }

      // Browse every remaining page
      // eslint-disable-next-line camelcase
      let prev_page_modified_flag = false
      // eslint-disable-next-line camelcase
      for (let page_idx = 0; page_idx < this.pages.length; page_idx++) {
        // page length can grow inside this loop
        const page = this.pages[page_idx]
        // eslint-disable-next-line camelcase
        const page_elt = this.$refs[page.uuid][0]
        // eslint-disable-next-line camelcase
        let next_page = this.pages[page_idx + 1]
        // eslint-disable-next-line camelcase
        let next_page_elt = next_page ? this.$refs[next_page.uuid][0] : null

        // check if this page, the next page, or any previous page content has been modified by the user (don't apply to template pages)
        if (
          !page.template &&
          // eslint-disable-next-line camelcase
          (prev_page_modified_flag ||
            page_elt.innerHTML !== page.prev_innerHTML ||
            // eslint-disable-next-line camelcase
            (next_page_elt &&
              !next_page.template &&
              next_page_elt.innerHTML !== next_page.prev_innerHTML))
        ) {
          // eslint-disable-next-line camelcase
          prev_page_modified_flag = true

          // BACKWARD-PROPAGATION
          // check if content doesn't overflow, and that next page exists and has the same content_idx
          if (
            page_elt.clientHeight <= this.pages_height &&
            // eslint-disable-next-line camelcase
            next_page &&
            next_page.content_idx === page.content_idx
          ) {
            // try to append every node from the next page until it doesn't fit
            move_children_backwards_with_merging(
              page_elt,
              next_page_elt,
              () =>
                !next_page_elt.childNodes.length ||
                page_elt.clientHeight > this.pages_height
            )

            // remove next page if it is empty
            if (!next_page_elt.childNodes.length)
              // eslint-disable-next-line camelcase
              this.pages.splice(page_idx + 1, 1)
          }

          // FORWARD-PROPAGATION
          // check if content overflows
          if (page_elt.clientHeight > this.pages_height) {
            // if there is no next page for the same content, create it
            // eslint-disable-next-line camelcase
            if (!next_page || next_page.content_idx !== page.content_idx) {
              // eslint-disable-next-line camelcase
              next_page = {
                uuid: this.new_uuid(),
                content_idx: page.content_idx
              }
              // eslint-disable-next-line camelcase
              this.pages.splice(page_idx + 1, 0, next_page)
              await this.$nextTick() // wait for DOM update
              // eslint-disable-next-line camelcase
              next_page_elt = this.$refs[next_page.uuid][0]
            }

            // move the content step by step to the next page, until it fits
            move_children_forward_recursively(
              page_elt,
              next_page_elt,
              () => page_elt.clientHeight <= this.pages_height,
              this.do_not_break
            )
          }
        }
      }

      // Restore selection and remove empty elements
      if (document.body.contains(start_marker)) {
        const range = document.createRange()
        range.setStart(start_marker, 0)
        if (document.body.contains(end_marker)) range.setEnd(end_marker, 0)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      if (start_marker.parentElement)
        start_marker.parentElement.removeChild(start_marker)
      if (end_marker.parentElement)
        end_marker.parentElement.removeChild(end_marker)

      // Normalize and store current page HTML content
      for (const page of this.pages) {
        // eslint-disable-next-line camelcase
        const page_elt = this.$refs[page.uuid][0]
        page_elt.normalize() // normalize HTML (merge text nodes)
        page.prev_innerHTML = page_elt.innerHTML // store current pages innerHTML for next call
      }
    },

    // Input event
    async input(e) {
      if (!e) return // check that event is set
      await this.fit_content_over_pages() // fit content according to modifications
      this.emit_new_content() // emit content modification
      if (e.inputType !== 'insertText') this.process_current_text_style() // update current style if it has changed
    },

    // Keydown event
    keydown(e) {
      // if the document is empty, prevent removing the first page container with a backspace input (keycode 8)
      // which is now the default behavior for web browsers
      if (
        e.keyCode === 8 &&
        this.content.length <= 1 &&
        typeof this.content[0] === 'string'
      ) {
        const text = this.content[0].replace(
          /<\w+(\s+("[^"]*"|'[^']*'|[^>])+)?>|<\/\w+>/gi,
          ''
        )
        if (!text) e.preventDefault()
      }
    },

    // Emit content change to parent
    emit_new_content() {
      // eslint-disable-next-line camelcase
      let removed_pages_flag = false // flag to call reset_content if some pages were removed by the user

      // process the new content
      // eslint-disable-next-line camelcase
      const new_content = this.content
        // eslint-disable-next-line camelcase
        .map((item, content_idx) => {
          // select pages that correspond to this content item (represented by its index in the array)
          const pages = this.pages.filter(
            // eslint-disable-next-line camelcase
            page => page.content_idx === content_idx
          )

          // if there are no pages representing this content (because deleted by the user), mark item as false to remove it
          if (!pages.length) {
            // eslint-disable-next-line camelcase
            removed_pages_flag = true
            return false
          }

          // if item is a string, concatenate each page content and set that
          else if (typeof item === 'string') {
            return (
              pages
                .map(page => {
                  // remove any useless <div> surrounding the content
                  let elt = this.$refs[page.uuid][0]
                  while (
                    elt.children.length === 1 &&
                    elt.firstChild.tagName &&
                    elt.firstChild.tagName.toLowerCase() === 'div' &&
                    !elt.firstChild.getAttribute('style')
                  ) {
                    elt = elt.firstChild
                  }
                  return elt.innerHTML
                })
                .join('') || false
            )
          }

          // if item is a component, just clone the item
          else return { template: item.template, props: { ...item.props } }
        })
        .filter(item => item !== false) // remove empty items

      // avoid calling reset_content after the parent content is updated (infinite loop)
      // eslint-disable-next-line camelcase
      if (!removed_pages_flag)
        this.prevent_next_content_update_from_parent = true

      // send event to parent to update the synced content
      this.$emit('update:content', new_content)
    },

    // Sets current_text_style with CSS style at caret position
    process_current_text_style() {
      let style = false
      const sel = window.getSelection()
      if (sel.focusNode) {
        const element = sel.focusNode.tagName
          ? sel.focusNode
          : sel.focusNode.parentElement
        if (element && element.isContentEditable) {
          style = window.getComputedStyle(element)

          // compute additional properties
          style.textDecorationStack = [] // array of text-decoration strings from parent elements
          style.headerLevel = 0
          style.isList = false
          let parent = element
          while (parent) {
            // eslint-disable-next-line camelcase
            const parent_style = window.getComputedStyle(parent)
            // stack CSS text-decoration as it is not overridden by children
            style.textDecorationStack.push(parent_style.textDecoration)
            // check if one parent is a list-item
            if (parent_style.display === 'list-item') style.isList = true
            // get first header level, if any
            if (!style.headerLevel) {
              for (let i = 1; i <= 6; i++) {
                if (parent.tagName.toUpperCase() === 'H' + i) {
                  style.headerLevel = i
                  break
                }
              }
            }
            parent = parent.parentElement
          }
        }
      }
      this.current_text_style = style
    },

    // Process the specific style (position and size) of each page <div> and content <div>
    // eslint-disable-next-line camelcase
    page_style(pageidx, allow_overflow) {
      // eslint-disable-next-line camelcase
      const px_in_mm = 0.2645833333333
      // eslint-disable-next-line camelcase
      const page_width = this.page_format_mm[0] / px_in_mm
      // eslint-disable-next-line camelcase
      const page_spacing_mm = 10
      // eslint-disable-next-line camelcase
      const page_with_plus_spacing =
        // eslint-disable-next-line camelcase
        ((page_spacing_mm + this.page_format_mm[0]) * this.zoom) / px_in_mm
      // eslint-disable-next-line camelcase
      const view_padding = 20
      // eslint-disable-next-line camelcase
      const inner_width = this.editor_width - 2 * view_padding
      // eslint-disable-next-line camelcase
      let nb_pages_x = 1
      // eslint-disable-next-line camelcase
      let page_column
      // eslint-disable-next-line camelcase
      let x_pos
      // eslint-disable-next-line camelcase
      let x_ofx
      // eslint-disable-next-line camelcase
      let left_px
      // eslint-disable-next-line camelcase
      let top_mm
      // eslint-disable-next-line camelcase
      let bkg_width_mm
      // eslint-disable-next-line camelcase
      let bkg_height_mm
      if (this.display === 'horizontal') {
        // eslint-disable-next-line camelcase
        if (inner_width > this.pages.length * page_with_plus_spacing) {
          // eslint-disable-next-line camelcase
          nb_pages_x = Math.floor(inner_width / page_with_plus_spacing)
          // eslint-disable-next-line camelcase
          left_px =
            // eslint-disable-next-line camelcase
            (inner_width / (nb_pages_x * 2)) * (1 + pageidx * 2) -
            // eslint-disable-next-line camelcase
            page_width / 2
        } else {
          // eslint-disable-next-line camelcase
          nb_pages_x = this.pages.length
          // eslint-disable-next-line camelcase
          left_px =
            // eslint-disable-next-line camelcase
            page_with_plus_spacing * pageidx +
            // eslint-disable-next-line camelcase
            (page_width / 2) * (this.zoom - 1)
        }
        // eslint-disable-next-line camelcase
        top_mm = 0
        // eslint-disable-next-line camelcase
        bkg_width_mm =
          this.zoom *
          // eslint-disable-next-line camelcase
          (this.page_format_mm[0] * nb_pages_x +
            // eslint-disable-next-line camelcase
            (nb_pages_x - 1) * page_spacing_mm)
        // eslint-disable-next-line camelcase
        bkg_height_mm = this.page_format_mm[1] * this.zoom
      } else {
        // "grid", vertical
        // eslint-disable-next-line camelcase
        nb_pages_x = Math.floor(inner_width / page_with_plus_spacing)
        // eslint-disable-next-line camelcase
        if (nb_pages_x < 1 || this.display === 'vertical') nb_pages_x = 1
        // eslint-disable-next-line camelcase
        page_column = pageidx % nb_pages_x
        // eslint-disable-next-line camelcase
        x_pos =
          // eslint-disable-next-line camelcase
          (inner_width / (nb_pages_x * 2)) * (1 + page_column * 2) -
          // eslint-disable-next-line camelcase
          page_width / 2
        // eslint-disable-next-line camelcase
        x_ofx = Math.max(0, (page_width * this.zoom - inner_width) / 2)
        // eslint-disable-next-line camelcase
        left_px = x_pos + x_ofx
        // eslint-disable-next-line camelcase
        top_mm =
          // eslint-disable-next-line camelcase
          (this.page_format_mm[1] + page_spacing_mm) *
          this.zoom *
          // eslint-disable-next-line camelcase
          Math.floor(pageidx / nb_pages_x)
        // eslint-disable-next-line camelcase
        const nb_pages_y = Math.ceil(this.pages.length / nb_pages_x)
        // eslint-disable-next-line camelcase
        bkg_width_mm =
          this.zoom *
          // eslint-disable-next-line camelcase
          (this.page_format_mm[0] * nb_pages_x +
            // eslint-disable-next-line camelcase
            (nb_pages_x - 1) * page_spacing_mm)
        // eslint-disable-next-line camelcase
        bkg_height_mm =
          this.zoom *
          // eslint-disable-next-line camelcase
          (this.page_format_mm[1] * nb_pages_y +
            // eslint-disable-next-line camelcase
            (nb_pages_y - 1) * page_spacing_mm)
      }
      // eslint-disable-next-line camelcase
      if (pageidx >= 0) {
        const style = {
          position: 'absolute',
          // eslint-disable-next-line camelcase
          left: 'calc(' + left_px + 'px + ' + view_padding + 'px)',
          // eslint-disable-next-line camelcase
          top: 'calc(' + top_mm + 'mm + ' + view_padding + 'px)',
          width: this.page_format_mm[0] + 'mm',
          // "height" is set below
          padding:
            typeof this.page_margins === 'function'
              ? this.page_margins(pageidx + 1, this.pages.length)
              : this.page_margins,
          transform: 'scale(' + this.zoom + ')'
        }
        // eslint-disable-next-line camelcase
        style[allow_overflow ? 'minHeight' : 'height'] =
          this.page_format_mm[1] + 'mm'
        return style
      } else {
        // Content/background <div> is sized so it lets a margin around pages when scrolling at the end
        return {
          // eslint-disable-next-line camelcase
          width: 'calc(' + bkg_width_mm + 'mm + ' + 2 * view_padding + 'px)',
          // eslint-disable-next-line camelcase
          height: 'calc(' + bkg_height_mm + 'mm + ' + 2 * view_padding + 'px)'
        }
      }
    },

    // Get and store empty editor <div> width
    update_editor_width() {
      this.$refs.editor.classList.add('hide_children')
      this.editor_width = this.$refs.editor.clientWidth
      this.$refs.editor.classList.remove('hide_children')
    },
    update_css_media_style() {
      this.css_media_style.innerHTML =
        '@media print { @page { size: ' +
        this.page_format_mm[0] +
        'mm ' +
        this.page_format_mm[1] +
        'mm; margin: 0 !important; } .hidden-print { display: none !important; } }'
    },

    // Prepare content before opening the native print box
    before_print() {
      // store the current body aside
      this._page_body = document.body

      // create a new body for the print and overwrite CSS
      // eslint-disable-next-line camelcase
      const printBody = document.createElement('body')
      printBody.style.margin = '0'
      printBody.style.padding = '0'
      printBody.style.background = 'white'
      printBody.style.font = window.getComputedStyle(this.$refs.editor).font
      printBody.className = this.$refs.editor.className

      // clone each page to the print body
      // eslint-disable-next-line camelcase
      for (const [pageidx, page] of this.pages.entries()) {
        // eslint-disable-next-line camelcase
        const page_elt = this.$refs[page.uuid][0]
        // eslint-disable-next-line camelcase
        const page_clone = page_elt.cloneNode(true)
        page_clone.style = '' // reset page style for the clone
        page_clone.style.position = 'relative'
        page_clone.style.padding =
          typeof this.page_margins === 'function'
            ? this.page_margins(pageidx + 1, this.pages.length)
            : this.page_margins
        page_clone.style.breakBefore = pageidx ? 'page' : 'auto'
        page_clone.style.width = 'calc(' + this.page_format_mm[0] + 'mm - 2px)'
        page_clone.style.height = 'calc(' + this.page_format_mm[1] + 'mm - 2px)'
        page_clone.style.boxSizing = 'border-box'
        page_clone.style.overflow = 'hidden'

        // add overlays if any
        // eslint-disable-next-line camelcase
        const overlay_elts = this.$refs[page.uuid + '-overlay']
        // eslint-disable-next-line camelcase
        if (overlay_elts && overlay_elts[0]) {
          // eslint-disable-next-line camelcase
          const overlay_clone = overlay_elts[0].cloneNode(true)
          overlay_clone.style.position = 'absolute'
          overlay_clone.style.left = '0'
          overlay_clone.style.top = '0'
          overlay_clone.style.transform = 'none'
          overlay_clone.style.padding = '0'
          overlay_clone.style.overflow = 'hidden'
          page_clone.prepend(overlay_clone)
        }

        printBody.append(page_clone)
      }

      // display a return arrow to let the user restore the original body in case the navigator doesn't call after_print() (it happens sometimes in Chrome)
      // eslint-disable-next-line camelcase
      const return_overlay = document.createElement('div')
      return_overlay.className = 'hidden-print' // css managed in update_css_media_style method
      return_overlay.style.position = 'fixed'
      return_overlay.style.left = '0'
      return_overlay.style.top = '0'
      return_overlay.style.right = '0'
      return_overlay.style.bottom = '0'
      return_overlay.style.display = 'flex'
      return_overlay.style.alignItems = 'center'
      return_overlay.style.justifyContent = 'center'
      return_overlay.style.background = 'rgba(255, 255, 255, 0.95)'
      return_overlay.style.cursor = 'pointer'
      return_overlay.innerHTML =
        '<svg width="220" height="220"><path fill="rgba(0, 0, 0, 0.7)" d="M120.774,179.271v40c47.303,0,85.784-38.482,85.784-85.785c0-47.3-38.481-85.782-85.784-85.782H89.282L108.7,28.286L80.417,0L12.713,67.703l67.703,67.701l28.283-28.284L89.282,87.703h31.492c25.246,0,45.784,20.538,45.784,45.783C166.558,158.73,146.02,179.271,120.774,179.271z"/></svg>'
      return_overlay.addEventListener('click', this.after_print)
      printBody.append(return_overlay)

      // replace current body by the print body
      document.body = printBody
    },

    // Restore content after closing the native print box
    after_print() {
      document.body = this._page_body
      this.update_editor_width()
    }
  }
}
</script>

<style>
body {
  /* Enable printing of background colors */
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
</style>
<style scoped>
.editor {
  display: block;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  cursor: default;
}
.editor ::-webkit-scrollbar {
  width: 16px;
  height: 16px;
}
.editor ::-webkit-scrollbar-track,
.editor ::-webkit-scrollbar-corner {
  display: none;
}
.editor ::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.5);
  border: 5px solid transparent;
  border-radius: 16px;
  background-clip: content-box;
}
.editor ::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.8);
}
.editor .hide_children > * {
  display: none;
}
.editor > .content {
  position: relative;
  outline: none;
  margin: 0;
  padding: 0;
  min-width: 100%;
  pointer-events: none;
}
.editor > .content >>> .page {
  position: absolute;
  box-sizing: border-box;
  left: 50%;
  transform-origin: center top;
  background: var(--page-background, white);
  box-shadow: var(--page-box-shadow, 0 1px 3px 1px rgba(60, 64, 67, 0.15));
  border: var(--page-border);
  border-radius: var(--page-border-radius);
  transition: left 0.3s, top 0.3s;
  overflow: hidden;
  pointer-events: all;
}
.editor > .content[contenteditable],
.editor > .content >>> *[contenteditable] {
  cursor: text;
}
.editor > .content >>> *[contenteditable='false'] {
  cursor: default;
}
.editor > .overlays {
  position: relative;
  margin: 0;
  padding: 0;
  min-width: 100%;
  pointer-events: none;
}
.editor > .overlays > .overlay {
  position: absolute;
  box-sizing: border-box;
  left: 50%;
  transform-origin: center top;
  transition: left 0.3s, top 0.3s;
  overflow: hidden;
  z-index: 1;
}
</style>
