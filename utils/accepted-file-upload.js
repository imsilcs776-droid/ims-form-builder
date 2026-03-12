export const acceptedFiles = {
  csv: {
    value: ['.csv', 'text/csv']
  },
  jpeg: {
    value: ['image/jpeg']
  },
  png: {
    value: ['image/png']
  },
  svg: {
    value: ['image/svg+xml']
  },
  'ms-word': {
    value: [
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
  },
  'ms-excel': {
    value: [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ]
  },
  'ms-power-point': {
    value: [
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.slideshow'
    ]
  },
  pdf: {
    value: ['application/pdf']
  }
}

export const acceptedOptions = Object.keys(acceptedFiles)
