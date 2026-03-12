import * as moment from 'moment'
import { isObject, isString } from '~/@core/utils/utils'
export default {
  methods: {
    /**
     * @param {String} url
     * @param {Object} params
     * @returns {Promise}
     */
    async fetchData(url, params) {
      const newParams = this.formatParams(params)
      const data = await this.$axios
        .get(url + newParams)
        .then(res => {
          if (res.data.success) {
            return res.data.data
          } else {
            this.toast('error', res.data.message)
            return []
          }
        })
        .catch(err => {
          console.log(err)
          this.toast('error', err.message)
          return []
        })
      return data
    },
    async detailData(url, id) {
      const data = await this.$axios
        .get(`${url}/${id}`)
        .then(res => {
          return res.data.data
        })
        .catch(err => {
          console.log(err)
          this.toast('error', err.message)
        })
      return data
    },
    async postData(url, body) {
      const data = await this.$axios
        .post(url, body)
        .then(res => {
          return res.data
        })
        .catch(err => {
          console.log(err)
          this.toast('error', err.data.message)
        })
      return data
    },
    async deleteData(url, id) {
      const itemId = `/${id}`
      const data = await this.$axios
        .delete(url + itemId)
        .then(res => {
          return res.data
        })
        .catch(err => {
          console.log(err)
          this.toast('error', err.message)
        })
      return data
    },
    async editData(url, id, body) {
      const itemId = `/${id}`
      const data = await this.$axios
        .put(url + itemId, body)
        .then(res => {
          return res.data
        })
        .catch(err => {
          console.log(err)
          this.toast('error', err.message)
        })
      return data
    },
    /**
     *
     * @param {String} url
     * @param {Array} data
     */
    deleteBatch(url, data) {
      const promises = []
      data.forEach(val => {
        if ('id' in val && val.id) {
          promises.push(
            this.$axios.delete(`${url}/${val.id}`).then(res => {
              return res
            })
          )
        }
      })
      if (promises.length > 0) {
        Promise.all(promises).then(res => {
          this.toast('success', 'Data deleted successfully')
        })
      }
    },
    formatParams(params) {
      let query = ''
      if (isObject(params)) {
        query += '?'
        for (const param in params) {
          if (params[param] || params[param] === 0) {
            query += `${param}=${params[param]}&`
          }
        }
      } else if (isString(params)) {
        query += '?' + params
      }
      return query
    },
    /**
     * @param {Function} callback
     * @param {Any} param
     * @param {Function} resetFilter
     */
    onKeyupSearch(callback = null, param = null, resetFilter) {
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        if (typeof resetFilter === 'function') {
          resetFilter()
        }
        if (typeof callback === 'function') {
          if (param) {
            callback(param)
          } else {
            callback()
          }
        }
      }, 600)
    },
    getInitialName(name) {
      const splits = name.split(' ')
      let initials = splits[0].substring(0, 1).toUpperCase()
      if (splits.length > 1) {
        initials += splits[splits.length - 1].substring(0, 1).toUpperCase()
      }
      return initials
    },
    computedStringToDate(date, format = 'dd/mm/yyyy', isDatetime = false) {
      const separator = date.includes('-') ? '-' : '/'
      let splitDate = []
      let formattedDate
      let splitTime = ''

      if (isDatetime) {
        const idxSpace = date.indexOf(' ')
        splitDate = date.substr(0, idxSpace).split(separator)
        splitTime = date.substr(idxSpace)
      } else {
        splitDate = date.split(separator)
      }

      if (format === 'dd' + separator + 'mm' + separator + 'yyyy') {
        formattedDate = new Date(
          splitDate[2] + '-' + splitDate[1] + '-' + splitDate[0] + splitTime
        )
      } else if (format === 'mm' + separator + 'dd' + separator + 'yyyy') {
        formattedDate = new Date(
          splitDate[2] + '-' + splitDate[0] + '-' + splitDate[1] + splitTime
        )
      } else {
        formattedDate = new Date(
          splitDate[0] + '-' + splitDate[1] + '-' + splitDate[2] + splitTime
        )
      }

      return formattedDate
    },
    computedStringToMoment(date, format = 'dd/mm/yyyy', isDatetime = false) {
      if (date) {
        const dateInput = moment(
          this.computedStringToDate(date, format, isDatetime)
        )
        return dateInput
      } else {
        return null
      }
    },
    computedMomentToString(date, format = 'YYYY-MM-DD') {
      if (date) {
        return moment(date).format(format)
      } else {
        return null
      }
    },
    changeToCamelCase(val) {
      return val
        .replace(/(?:^\w|[A-Z]|\b\w)/g, function(word, index) {
          return index === 0 ? word.toLowerCase() : word.toUpperCase()
        })
        .replace(/\s+/g, '')
        .replace(/[^\w\s]/gi, '')
        .replace(/(^&)|,/g, '')
    }
  }
}
