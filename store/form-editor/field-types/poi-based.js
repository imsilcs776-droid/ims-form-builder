const PoiBased = {
  identifier: 'poi-based',
  name: 'poi_based_input',
  datatype: 'json',
  description: '',
  properties: {
    isData: true,
    decorator: {
      appendIcon: '',
      // autofocus: false,
      label: '',
      prependIcon: '',
      prefix: '',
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

export default PoiBased
