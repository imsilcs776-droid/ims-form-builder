const MultipleChoices = {
  identifier: 'multiple-choice',
  name: 'multiple_choice',
  datatype: 'json',
  description: '',
  properties: {
    isData: false,
    decorator: {
      label: '',
      items: [],
      itemText: '',
      itemValue: '',
      row: false,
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

export default MultipleChoices
