import Vue from 'vue'
import { SpreadsheetPlugin } from '@syncfusion/ej2-vue-spreadsheet'
import { Query } from '@syncfusion/ej2-data'

Vue.use(SpreadsheetPlugin)
export default {
  data() {
    return {
      isLoading: {
        spreadsheet: true
      },
      height: 800,
      rows: [],
      datasets: [],
      query: new Query().select(['EmployeeID', 'Employees']).take(10),
      columns: [
        { width: 100 },
        { width: 130 },
        { width: 100 },
        { width: 220 },
        { width: 150 },
        { width: 180 }
      ]
    }
  },
  methods: {
    loadSpreadsheet() {
      setTimeout(() => {
        this.isLoading.spreadsheet = false
      }, 3000)
    }
  }
}
