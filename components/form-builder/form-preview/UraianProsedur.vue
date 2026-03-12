<template>
  <div>
    <ol type="I" start="7">
      <li v-if="order === 0">
        <span style="font-size:15px;"><strong>URAIAN PROSES</strong></span>
      </li>
      <div v-for="(item, idx) in data" :key="idx" class="template">
        <span v-if="number === 0">{{ section + 1 }}. {{ item.title }}</span>
        <table class="ck-table-resized" style="width:100%;height: 500px;">
          <thead>
            <tr>
              <th
                style="text-align: center;width:1%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                No
              </th>
              <th
                style="text-align: center;width:10%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Aktor
              </th>
              <th
                style="text-align: center;width:13%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Input
              </th>
              <th
                style="text-align: center;width:28%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Deskripsi Proses
              </th>
              <th
                style="text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Output
              </th>
              <th
                style="text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Tools
              </th>
              <th
                style="width:8%; text-align: center; background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                colspan="2"
              >
                Service Level
              </th>
            </tr>
            <tr>
              <td
                style="text-align: center;width:4%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
              >
                Nilai
              </td>
              <td
                style="text-align: center;width:4%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                Satuan
              </td>
            </tr>
          </thead>
          <tbody v-for="(itm, idk) in item.items" :key="idk">
            <tr>
              <td
                contenteditable
                style="width:1%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span style="font-size:14px;">{{ number + idk + 1 }} </span>
              </td>
              <td
                contenteditable
                style="width:10%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <pre
                  style="white-space: pre-wrap;word-break: break-word;font-size:14px;margin: 2px; background-color: white; border-color: white;"
                  >{{ itm.Aktor ? itm.Aktor : itm.aktor }}</pre
                >
              </td>
              <td
                contenteditable
                style="width:13%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <pre
                  style="white-space: pre-wrap;word-break: break-word;font-size:14px;margin: 2px; background-color: white; border-color: white;"
                  >{{ itm.Input ? itm.Input : itm.input }}</pre
                >
              </td>
              <td
                contenteditable
                style="width:26%;word-wrap: break-word;padding: 5px;max-width: 300px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <pre
                  style="white-space: pre-wrap;word-break: break-word;font-size:14px;margin: 2px; background-color: white; border-color: white;"
                  >{{ itm['Deskripsi Proses'] }}</pre
                >
              </td>
              <td
                contenteditable
                style="width:5%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span style="font-size:14px;">
                  {{ itm.Output ? itm.Output : itm.output }}</span
                >
              </td>
              <td
                contenteditable
                style="width:5%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span style="font-size:14px;">{{
                  itm['Tools (Sistem)']
                    ? itm['Tools (Sistem)']
                    : itm['Tools (System Used)']
                }}</span>
              </td>
              <td
                contenteditable
                style="width:5%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span> {{ itm['Service Level Nilai'] }}</span>
              </td>
              <td
                contenteditable
                style="width:5%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span> {{ itm['Service Level Satuan'] }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </ol>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      required: true,
      type: Array
    },
    number: {
      required: true,
      type: Number
    },
    section: {
      required: true,
      type: Number
    },
    order: {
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
