const FileImageUpload = {
  identifier: 'file-image-upload',
  name: 'file_image_uploader',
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
      multiple: false,
      hideInput: false,
      placeholder: '',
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
    autohide: false,
    isBulk: false
  },
  is_duplicate: false
}

export default FileImageUpload
