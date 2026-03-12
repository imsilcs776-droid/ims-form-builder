const RelatedDocumentProcedure = {
  identifier: 'related-document-procedure',
  name: 'related-document-procedure',
  datatype: 'options',
  description: '',
  properties: {
    isData: false,
    decorator: {
      label: '',
      itemText: '',
      itemValue: '',
      items: [],
      placeholder: '',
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
    autocomplete: false,
    isBulk: false,
    multiple: {
      enabled: false
    }
  },
  is_duplicate: false
}

export default RelatedDocumentProcedure
