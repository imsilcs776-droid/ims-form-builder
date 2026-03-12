const CameraBased = {
  identifier: 'camera-based',
  name: 'camera_based_input',
  datatype: 'file',
  description: '',
  properties: {
    isData: true,
    decorator: {
      appendIcon: '',
      // autofocus: false,
      label: '',
      prependIcon: '',
      prefix: '',
      rules: [],
      hideInput: false,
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
    autohide: false
  },
  is_duplicate: false
}

export default CameraBased
