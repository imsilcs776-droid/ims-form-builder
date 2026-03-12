const Location = {
  identifier: 'location-input',
  name: 'location_input',
  datatype: 'string',
  description: '',
  properties: {
    isData: true,
    decorator: {
      appendIcon: '',
      // autofocus: false,
      label: '',
      prependIcon: '',
      prefix: '',
      columns: 12,
      defaultView: {
        center: {
          lng: -80.88293150848199,
          lat: 2.842170943040401e-14
        },
        zoom: -0.3706434003783814,
        bearing: 0,
        pitch: 0
      }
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

export default Location
