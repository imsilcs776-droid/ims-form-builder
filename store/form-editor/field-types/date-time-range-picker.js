const DateTimeRangePicker = {
  identifier: 'date-time-range-picker',
  name: 'date_time_range_picker',
  datatype: 'json',
  description: '',
  properties: {
    isData: true,
    decorator: {
      label: '',
      currentDate: false,
      currentTime: false,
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

export default DateTimeRangePicker
