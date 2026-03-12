const Checkbox = {
  identifier: 'check-box',
  name: 'checkbox',
  datatype: 'boolean',
  description: '',
  properties: {
    isData: false,
    decorator: {
      appendIcon: '',
      // dense: false,
      label: '',
      multiple: false,
      prependIcon: '',
      columns: 12
    },
    classifications: [],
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
    randomize: false,
    dragable: false,
    autohide: false,
    isBulk: false
  },
  is_duplicate: false
}

export default Checkbox
