const DateRangePicker = {
  identifier: 'range-date',
  name: 'range_date',
  datatype: 'json',
  description: '',
  properties: {
    isData: true,
    decorator: {
      label: '',
      currentDate: false,
      start: '',
      end: '',
      placeholder: '',
      columns: 12
    },
    textEditor: {
      size: '',
      style: '',
      align: ''
    },
    validator: {
      enabled: false,
      required: false
    },
    inputTime: {
      enabled: false
    },
    tool: {
      id: ''
    },
    help: {
      enabled: false,
      image: '',
      description: ''
    },
    remarks: {
      enabled: false
    },
    dragable: false,
    autohide: false,
    isBulk: false
  },
  is_duplicate: false
}

export default DateRangePicker
