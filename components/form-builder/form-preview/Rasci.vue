<template>
  <div>
    <ol type="I" start="8">
      <li v-if="order === 0">
        <span style="font-size:14px;;"><strong>RASCI MATRIKS</strong></span>
      </li>
      <figure v-if="order === 0" class="table">
        <table>
          <tbody>
            <tr>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">R</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">=</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">Responsible</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">:</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB"
                    >Pihak yang melaksanakan proses/aktivitas tertentu</span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">A</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">=</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">Accountable</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">:</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB"
                    >Pihak yang memastikan bahwa proses/aktivitas telah selesai
                    dilakukan dengan benar, serta memiliki otoritas untuk
                    mengambil keputusan akhir.</span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">S</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">=</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">Support</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">:</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB"
                    >Pihak yang wajib memberikan input agar pihak "Responsible"
                    dapat menyelesaikan pekerjaannya (umumnya berbentuk input
                    dokumen)</span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">C</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">=</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">Consulted</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">:</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB"
                    >Pihak yang dimintakan saran/pendapat/masukan, sebelum
                    aktivitas dilaksanakan atau keputusan diambil</span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">I</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">=</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">Informed</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB">:</span></span
                >
              </td>
              <td style="padding:0in;">
                <span style="font-size:14px;;"
                  ><span dir="ltr" lang="en-GB"
                    >Pihak yang wajib diinformasikan bahwa proses/aktivitas
                    telah dilakukan, atau output telah tersedia</span
                  ></span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </figure>
      <div v-for="(item, idx) in data" :key="idx" class="template">
        <br />
        <span v-if="number === 0">{{ section + 1 }}. {{ item.name }}</span>
        <table style="width:100%;">
          <thead>
            <tr>
              <th
                style="text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                No
              </th>
              <th
                style="text-align: center;width:15%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                Aktivitas
              </th>
              <th
                style="width:10%; text-align: center; background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                :colspan="item.field.length - 2"
              >
                Jabatan
              </th>
            </tr>
            <tr>
              <th
                v-for="(itm, hd) in item.field.slice(2, item.field.length - 1)"
                :key="hd"
                style=" text-align: center;width:5%;background-color:hsl(0, 0%, 90%);border-color:hsl(0, 0%, 30%);border-style:double;"
                rowspan="2"
              >
                <span> {{ itm.label }}</span>
              </th>
            </tr>
          </thead>
          <tbody v-for="(itm, idk) in item.value" :key="idk">
            <tr>
              <td
                contenteditable
                style="width:5%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <span style="font-size:14px;;">{{ number + idk + 1 }}</span>
              </td>
              <td
                contenteditable
                style="width:15%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <pre
                  style="white-space: pre-wrap;word-break: break-word;font-size:14px;;margin: 2px; background-color: white; border-color: white;"
                  >{{ itm.activity }}</pre
                >
              </td>
              <td
                v-for="(itmx, bd) in item.field.slice(2, item.field.length - 1)"
                :key="bd"
                contenteditable
                style="text-align: center;width:15%;word-wrap: break-word;max-width: 100px;border-color:hsl(0, 0%, 0%);border-style:double;"
              >
                <pre
                  style="white-space: pre-wrap;word-break: break-word;font-size:14px;;margin: 2px; background-color: white; border-color: white;"
                  >{{ itm[itmx.key] }}</pre
                >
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
    // console.log('data', this.data)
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
  page-break-inside: avoid;
  margin-top: 30px;
}
tr {
  page-break-inside: avoid;
}
thead {
  display: table-header-group;
}
tfoot {
  display: table-footer-group;
}
@media print {
  table {
    page-break-inside: avoid;
  }
  tr {
    page-break-inside: avoid;
  }
  thead {
    display: table-header-group;
  }
  tfoot {
    display: table-footer-group;
  }
}
</style>
