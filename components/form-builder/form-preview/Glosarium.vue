<template>
  <ol type="I" start="2">
    <li v-if="number === 0">
      <span style="font-size:medium;"><strong>GLOSARIUM</strong></span>
    </li>
    <div class="template">
      <table class="ck-table-resized" style="width:100%;height: 500px;">
        <thead>
          <tr>
            <th
              style="text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double; padding:1px; "
            >
              NO
            </th>
            <th
              style="text-align: center;width:30%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double; padding:1px; "
            >
              NOTASI SOP
            </th>
            <th
              style="text-align: center;width:65%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double; padding:1px; "
            >
              KETERANGAN
            </th>
          </tr>
        </thead>
        <tbody v-for="(itm, idk) in data" :key="idk">
          <tr>
            <td
              style="text-align: center;background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;"
            >
              <p style="text-align:center;">{{ number + idk + 1 }}</p>
            </td>
            <td
              style="text-align: center;background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;"
            >
              <img
                v-if="itm.type === 'image'"
                :src="
                  `https://ims-datacore.pelindo.co.id/assets/${
                    itm.image ? itm.image : ''
                  }`
                "
                width="100"
                height="auto"
              />
              <span v-else style="font-size:medium;">{{
                itm.text ? itm.text : ''
              }}</span>
            </td>
            <td
              style="background-color:transparent;vertical-align:top; border-color:hsl(0, 0%, 30%);border-style:double;"
            >
              <span style="font-size:medium;margin:2px;">{{
                itm.description ? itm.description : ''
              }}</span>
            </td>
          </tr>
        </tbody>
      </table>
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
    number: {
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
