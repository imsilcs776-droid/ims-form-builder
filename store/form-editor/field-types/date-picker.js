const DatePicker = {
  identifier: 'date-picker',
  name: 'date_picker',
  datatype: 'date',
  description: '',
  properties: {
    isData: true,
    decorator: {
      label: '',
      currentDate: false,
      placeholder: '',
      columns: 12
    },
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

export default DatePicker
