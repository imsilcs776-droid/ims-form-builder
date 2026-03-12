const Number = {
  identifier: 'number',
  name: 'number',
  datatype: 'number',
  description: '',
  properties: {
    isData: false,
    decorator: {
      appendIcon: '',
      // autofocus: false,
      label: '',
      placeholder: '',
      prependIcon: '',
      prefix: '',
      min: 0,
      max: 99999999999,
      columns: 12
    },
    classifications: [],
    unit: {
      enabled: false,
      name: ''
    },
    conversions: {
      enabled: false,
      units: []
    },
    textEditor: {
      size: '', // font size
      style: '', // bold, italic, normal
      align: '' // text align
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

export default Number
