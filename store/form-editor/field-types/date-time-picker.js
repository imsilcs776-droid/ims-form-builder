const DateTimePicker = {
  identifier: 'date-time-picker',
  name: 'date_time_picker',
  datatype: 'datetime',
  description: '',
  properties: {
    isData: true,
    decorator: {
      label: '',
      currentDate: false,
      currentTime: false,
      placeholder: '',
      columns: 12
    },
    classifications: [],
    dueDate: {
      enabled: false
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

export default DateTimePicker
