const Timer = {
  identifier: 'timer',
  name: 'timer',
  datatype: 'string',
  description: '',
  properties: {
    isData: true,
    decorator: {
      label: '',
      columns: 12
    },
    classifications: [],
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

export default Timer
