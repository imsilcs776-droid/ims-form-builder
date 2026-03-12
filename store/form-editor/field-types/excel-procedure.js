const ExcelProcedure = {
  identifier: 'excel-procedure',
  name: 'excel-procedure',
  datatype: 'json',
  description: 'excel-procedure',
  properties: {
    isData: false,
    decorator: {
      label: '',
      itemText: '',
      itemValue: '',
      items: [],
      placeholder: '',
      columns: 12,
      fields: [],
      fieldValue: [],
      autofocus: false,
      dense: false,
      min: 0,
      max: 99999999999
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

export default ExcelProcedure
