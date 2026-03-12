const Scale = {
  identifier: 'scale-input',
  name: 'scale_input',
  datatype: 'number',
  description: '',
  properties: {
    isData: true,
    decorator: {
      appendIcon: '',
      // autofocus: false,
      label: '',
      prependIcon: '',
      prefix: '',
      min: 0,
      max: 10,
      columns: 12
    },
    classifications: [],
    unit: {
      enabled: false,
      name: ''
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

export default Scale
