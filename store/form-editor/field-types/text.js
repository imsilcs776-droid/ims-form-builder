const Text = {
  identifier: 'text',
  name: 'text',
  datatype: 'string',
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

export default Text
