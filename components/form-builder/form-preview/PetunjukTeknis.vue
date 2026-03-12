<template>
  <ol type="I" start="3">
    <li v-if="number === 0 && point === 0">
      <span style="font-size:medium;"><strong>Petunjuk Teknis</strong></span>
    </li>
    <div>
      <span
        v-if="point === 0"
        style="font-family:Pragmatica, serif;font-size:medium ;margin-left:20px;"
        >{{ number + 1 }} {{ data.title }}
      </span>
      <pre
        v-if="point === 0"
        style="white-space: pre-line;word-break: break-word;background-color:#fff;border-color:#fff;font-family:Pragmatica, serif;font-size:medium ;margin-left:40px;"
      >
        {{ `${data.desc}` }}
      </pre>
      <div v-if="data.type === 'data'" class="template">
        <table class="ck-table-resized" style="width:100%;height: 500px;">
          <thead>
            <tr>
              <th
                style="text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double; padding:1px; "
              >
                No
              </th>
              <th
                v-for="(itm, idk) in data.field.slice(1, -1)"
                :key="idk"
                :style="
                  `text-align: center;background-color:hsl(0, 0%, 90%); width:${
                    itm.type === 'textarea' ? '40%' : '20%'
                  }; border-color:hsl(0, 0%, 30%);border-style:double; padding:1px;`
                "
              >
                {{ itm.header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                style="text-align: center;background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;"
              >
                <div>
                  <p style="text-align:center;margin:20px 15px 0px 15px;">
                    {{ point + 1 }}
                  </p>
                </div>
              </td>
              <td
                v-for="(itm, idt) in data.field.slice(1, -1)"
                :key="idt"
                style="background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;"
              >
                <div v-if="itm.type === 'textarea'">
                  <pre
                    v-for="(itmd, itd) in item[itm.key]"
                    :key="itd"
                    style="font-size:medium; margin:0px 15px 0px 15px;white-space: pre-wrap;word-break: break-word;background-color:#fff;border-color:#fff;"
                  >
                    <p>{{ itmd.text }}</p>
                    <img  v-if="itmd.imageId" :src="itmd.imageId" width="300px" height="auto">
                  </pre>
                </div>
                <div v-else>
                  <pre
                    style="font-size:medium;margin:20px 15px 0px 15px;white-space: pre-wrap;word-break: break-word;background-color:#fff;border-color:#fff;"
                  ><p>{{item[itm.key]}}</p></pre>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else-if="data.type === 'image'">
        <div :style="containerStyle">
          <img
            :src="data.dataImageBase64"
            style="max-width:100%; max-height:100%; width:auto; height:auto;"
          />
        </div>
      </div>
      <div v-else-if="data.type === 'excel'">
        <figure class="table">
          <table>
            <tbody>
              <tr>
                <td
                  v-for="(itm, idm) in Object.keys(data.dataExcel[0])"
                  :key="idm"
                  style="background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 0%);border-style:double;"
                >
                  <span
                    style="color:#000000;font-family:Pragmatica Book, serif;font-size:large;"
                    ><strong>{{ itm }}</strong></span
                  >
                </td>
              </tr>
              <tr v-for="(items, idmt) in data.dataExcel" :key="idmt">
                <td
                  v-for="(itemx, idmx) in Object.keys(data.dataExcel[0])"
                  :key="idmx"
                  style="border-color:hsl(0, 0%, 0%);border-style:double;"
                >
                  <span style="font-family:Pragmatica, serif;font-size:medium">
                    {{ items[itemx] }}</span
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </figure>
      </div>
      <div v-else></div>
    </div>
  </ol>
</template>

<script>
export default {
  props: {
    data: {
      required: true,
      type: Array
    },
    item: {
      required: true,
      type: Array
    },
    number: {
      required: true,
      type: Number
    },
    point: {
      required: true,
      type: Number
    }
  },
  data() {
    return {
      is_shipping_identical: true
    }
  },
  computed: {
    today() {
      const date = new Date()
      return date
        .toJSON()
        .slice(0, 10)
        .replace(/-/g, '.')
    },
    countLinesGetHeight() {
      let height = 1000
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      context.font = '16px Arial'

      const words = this.data.desc.split(/\s+/)
      let line = ''
      let lineCount = 0

      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' '
        const metrics = context.measureText(testLine)
        const testWidth = metrics.width

        if (testWidth > 800 && i > 0) {
          lineCount++
          line = words[i] + ' '
        } else {
          line = testLine
        }
      }
      if (line.trim() !== '') lineCount++
      if (lineCount > 3) {
        height = 1000 - lineCount * 20
      }
      return height
    },
    containerStyle() {
      return {
        width: '800px',
        height: `${this.countLinesGetHeight}px`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }
    }
  },
  mounted() {
    // initialize contenteditable fields manually
  },
  methods: {
    preventLineBreaks(e) {
      if (e.which === 13) e.preventDefault()
    }
  }
}
</script>

<style scoped>
table {
  width: 100%;
  border-spacing: 0;
  page-break-inside: avoid;
}

input[type='number'] {
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  background: rgba(0, 0, 0, 0);
  padding: 6px;
}
*[contenteditable='true'] {
  background: rgba(0, 0, 0, 0);
  cursor: text;
  transition: padding 0s linear;
}
span[contenteditable='true']:focus {
  padding: 0 0px;
}

.header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.order {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.left-btn {
  position: absolute;
  left: -40px;
  top: 2px;
}
.left-btn:hover {
  opacity: 0.6;
}
table {
  page-break-inside: auto;
}
tr {
  page-break-inside: avoid;
  page-break-after: auto;
}
thead {
  display: table-header-group;
}
tfoot {
  display: table-footer-group;
}
@media print {
  table {
    page-break-inside: auto;
  }
  tr {
    page-break-inside: avoid;
    page-break-after: auto;
  }
  thead {
    display: table-header-group;
  }
  tfoot {
    display: table-footer-group;
  }
}
</style>
