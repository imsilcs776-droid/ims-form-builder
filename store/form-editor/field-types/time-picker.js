const TimePicker = {
  identifier: 'time-picker',
  name: 'time_picker',
  datatype: 'string',
  description: '',
  properties: {
    isData: true,
    decorator: {
      currentTime: false,
      label: '',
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

export default TimePicker
