export default {
  data() {
    return {
      deafultSftd: {
        sections: [
          {
            sectionFormat: {
              pageWidth: 612,
              pageHeight: 792,
              leftMargin: 72,
              rightMargin: 72,
              topMargin: 72,
              bottomMargin: 72,
              differentFirstPage: false,
              differentOddAndEvenPages: false,
              headerDistance: 36,
              footerDistance: 36,
              bidi: false
            },
            blocks: [
              {
                paragraphFormat: {
                  lineSpacing: 1,
                  lineSpacingType: 'Multiple',
                  styleName: 'Normal',
                  listFormat: {}
                },
                characterFormat: {},
                inlines: []
              }
            ],
            headersFooters: {
              header: {
                blocks: [
                  {
                    paragraphFormat: { listFormat: {} },
                    characterFormat: {},
                    inlines: []
                  }
                ]
              },
              footer: {
                blocks: [
                  {
                    paragraphFormat: { listFormat: {} },
                    characterFormat: {},
                    inlines: []
                  }
                ]
              },
              evenHeader: {},
              evenFooter: {},
              firstPageHeader: {},
              firstPageFooter: {}
            }
          }
        ],
        characterFormat: {
          bold: false,
          italic: false,
          fontSize: 11,
          fontFamily: 'Calibri',
          underline: 'None',
          strikethrough: 'None',
          baselineAlignment: 'Normal',
          highlightColor: 'NoColor',
          fontColor: 'empty',
          boldBidi: false,
          italicBidi: false,
          fontSizeBidi: 11,
          fontFamilyBidi: 'Calibri',
          allCaps: false
        },
        paragraphFormat: {
          leftIndent: 0,
          rightIndent: 0,
          firstLineIndent: 0,
          textAlignment: 'Left',
          beforeSpacing: 0,
          afterSpacing: 0,
          lineSpacing: 1,
          lineSpacingType: 'Multiple',
          listFormat: {},
          bidi: false
        },
        defaultTabWidth: 36,
        trackChanges: true,
        enforcement: false,
        hashValue: '',
        saltValue: '',
        formatting: false,
        protectionType: 'NoProtection',
        dontUseHTMLParagraphAutoSpacing: false,
        formFieldShading: true,
        styles: [
          {
            name: 'Normal',
            type: 'Paragraph',
            paragraphFormat: { listFormat: {} },
            characterFormat: {},
            next: 'Normal'
          },
          {
            name: 'Heading 1',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 12,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level1',
              listFormat: {}
            },
            characterFormat: {
              fontSize: 16,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontSizeBidi: 16,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 1 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 1 Char',
            type: 'Character',
            characterFormat: {
              fontSize: 16,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontSizeBidi: 16,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          },
          {
            name: 'Default Paragraph Font',
            type: 'Character',
            characterFormat: {}
          },
          {
            name: 'Heading 2',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 2,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level2',
              listFormat: {}
            },
            characterFormat: {
              fontSize: 13,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontSizeBidi: 13,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 2 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 2 Char',
            type: 'Character',
            characterFormat: {
              fontSize: 13,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontSizeBidi: 13,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          },
          {
            name: 'Heading 3',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 2,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level3',
              listFormat: {}
            },
            characterFormat: {
              fontSize: 12,
              fontFamily: 'Calibri Light',
              fontColor: '#1F3763',
              fontSizeBidi: 12,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 3 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 3 Char',
            type: 'Character',
            characterFormat: {
              fontSize: 12,
              fontFamily: 'Calibri Light',
              fontColor: '#1F3763',
              fontSizeBidi: 12,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          },
          {
            name: 'Heading 4',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 2,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level4',
              listFormat: {}
            },
            characterFormat: {
              italic: true,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              italicBidi: true,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 4 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 4 Char',
            type: 'Character',
            characterFormat: {
              italic: true,
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              italicBidi: true,
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          },
          {
            name: 'Heading 5',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 2,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level5',
              listFormat: {}
            },
            characterFormat: {
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 5 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 5 Char',
            type: 'Character',
            characterFormat: {
              fontFamily: 'Calibri Light',
              fontColor: '#2F5496',
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          },
          {
            name: 'Heading 6',
            type: 'Paragraph',
            paragraphFormat: {
              leftIndent: 0,
              rightIndent: 0,
              firstLineIndent: 0,
              textAlignment: 'Left',
              beforeSpacing: 2,
              afterSpacing: 0,
              lineSpacing: 1.0791666507720947,
              lineSpacingType: 'Multiple',
              outlineLevel: 'Level6',
              listFormat: {}
            },
            characterFormat: {
              fontFamily: 'Calibri Light',
              fontColor: '#1F3763',
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Normal',
            link: 'Heading 6 Char',
            next: 'Normal'
          },
          {
            name: 'Heading 6 Char',
            type: 'Character',
            characterFormat: {
              fontFamily: 'Calibri Light',
              fontColor: '#1F3763',
              fontFamilyBidi: 'Calibri Light'
            },
            basedOn: 'Default Paragraph Font'
          }
        ],
        lists: [],
        abstractLists: [],
        comments: [],
        revisions: [],
        customXml: []
      },
      heading: {
        paragraphFormat: {
          leftIndent: 36,
          firstLineIndent: -18,
          lineSpacing: 1,
          lineSpacingType: 'Multiple',
          styleName: 'Normal',
          listFormat: {
            listId: -1,
            listLevelNumber: 0
          }
        },
        characterFormat: {
          bold: true,
          boldBidi: true
        },
        inlines: [
          {
            characterFormat: {
              bold: true,
              bidi: false,
              boldBidi: true
            },
            text: ''
          }
        ]
      },
      textDefault: {
        paragraphFormat: {
          leftIndent: 0,
          firstLineIndent: 0,
          lineSpacing: 1,
          lineSpacingType: 'Multiple',
          styleName: 'Normal',
          listFormat: {
            listId: -1,
            listLevelNumber: 0
          }
        },
        characterFormat: {},
        inlines: [
          {
            characterFormat: {
              bidi: false
            },
            text: ''
          }
        ]
      },
      imageDefault: {
        paragraphFormat: {
          leftIndent: 0,
          firstLineIndent: 0,
          lineSpacing: 1,
          lineSpacingType: 'Multiple',
          styleName: 'Normal',
          listFormat: {
            listId: -1,
            listLevelNumber: 0
          }
        },
        characterFormat: {},
        inlines: [
          {
            characterFormat: {},
            imageString: ''
          }
        ]
      },
      inlineFormatBold: {
        characterFormat: {
          bold: true,
          bidi: false,
          boldBidi: true
        },
        text: ''
      },
      inlineFormatReg: {
        characterFormat: {
          bidi: false
        },
        text: ''
      },
      tableFormat: {
        rows: [],
        grid: [],
        tableFormat: {
          borders: {
            top: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            left: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            right: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            bottom: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            diagonalDown: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            diagonalUp: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            horizontal: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            vertical: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            }
          },
          shading: {},
          leftIndent: 0,
          tableAlignment: 'Left',
          topMargin: 0,
          rightMargin: 5.4,
          leftMargin: 5.4,
          bottomMargin: 0,
          preferredWidthType: 'Auto',
          bidi: false,
          allowAutoFit: true
        },
        description: null,
        title: null,
        columnCount: 2
      },
      rowFormat: {
        cells: [],
        rowFormat: {
          height: 1,
          allowBreakAcrossPages: true,
          heightType: 'AtLeast',
          isHeader: false,
          borders: {
            top: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            left: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            right: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            bottom: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            diagonalDown: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            diagonalUp: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            horizontal: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            },
            vertical: {
              hasNoneStyle: false,
              lineStyle: 'Single',
              lineWidth: 0.5
            }
          },
          gridBefore: 0,
          gridAfter: 0
        }
      },
      cellFormat: {
        blocks: [],
        cellFormat: {
          borders: {
            top: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            left: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            right: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            bottom: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            diagonalDown: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            diagonalUp: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            horizontal: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            },
            vertical: {
              hasNoneStyle: false,
              lineStyle: 'None',
              lineWidth: 0
            }
          },
          shading: {
            backgroundColor: 'empty',
            foregroundColor: 'empty',
            textureStyle: 'TextureNone'
          },
          preferredWidth: 100,
          preferredWidthType: 'Point',
          cellWidth: 100,
          columnSpan: 1,
          rowSpan: 1,
          verticalAlignment: 'Top'
        },
        columnIndex: 0
      },
      imgFormat: {
        characterFormat: {},
        imageString: '',
        isMetaFile: false,
        width: 142.2,
        height: 88.28251999999999,
        iscrop: false,
        verticalPosition: null,
        horizontalPosition: null,
        textWrappingStyle: 'Inline'
      },
      tempSftd: null
    }
  },
  methods: {
    async makeSftd(data) {
      this.tempSftd = Object.assign({}, this.deafultSftd)
      const blocks = await this.generateSectionData(data)
      this.tempSftd.sections[0].blocks = blocks
      return this.tempSftd
    },
    async generateSectionData(data) {
      const blocks = []
      const keys = await Object.keys(data)
      let idx = 0
      for await (const property of keys) {
        const tempValue = data[property].value
        if (tempValue) {
          const heading = Object.assign({}, this.heading)
          heading.inlines[0].text = this.titleCase(property)
          blocks.push(JSON.stringify(heading))
          if (typeof tempValue === 'string') {
            const text = Object.assign({}, this.textDefault)
            text.inlines[0].text = tempValue
            blocks.push(JSON.stringify(text))
          } else if (
            typeof tempValue === 'object' &&
            tempValue?.items &&
            tempValue.items.length > 0
          ) {
            const table = this.generateTable(tempValue?.items)
            blocks.push(table)
          } else if (
            typeof tempValue === 'object' &&
            tempValue?.jsonObject &&
            tempValue?.value.length > 0
          ) {
            const table2 = this.generateTable(tempValue?.value)
            blocks.push(table2)
          } else if (Array.isArray(tempValue)) {
            tempValue.forEach(x => {
              const text = Object.assign({}, this.textDefault)
              if (typeof x === 'string') {
                text.inlines[0].text = x
                blocks.push(JSON.stringify(text))
              } else if (x?.diagram) {
                text.inlines[0].text = x.name
                blocks.push(JSON.stringify(text))
                const text2 = Object.assign({}, this.textDefault)
                const inlineImage = Object.assign({}, this.imgFormat)
                inlineImage.imageString = x.imgBase
                text2.inlines[0] = inlineImage
                blocks.push(JSON.stringify(text2))
                // eslint-disable-next-line no-prototype-builtins
              } else if (typeof x === 'object' && x?.judulBab) {
                const textHeader = Object.assign({}, this.heading)
                textHeader.inlines[0].text = x.judulBab
                text.inlines[0].text = x.deskripsiBab
                blocks.push(JSON.stringify(textHeader))
                blocks.push(JSON.stringify(text))
                x.children.forEach(y => {
                  const pasal = Object.assign({}, this.heading)
                  const pasalDesc = Object.assign({}, this.textDefault)
                  pasal.inlines[0].text = y.pasal || ''
                  pasalDesc.inlines[0].text = y.deskripsiPasa || ''
                  blocks.push(JSON.stringify(pasal))
                  blocks.push(JSON.stringify(pasalDesc))
                  y.children.forEach(z => {
                    console.log(z)
                    const poin = Object.assign({}, this.heading)
                    const poinDesc = Object.assign({}, this.textDefault)
                    poin.inlines[0].text = z.poin || ''
                    poinDesc.inlines[0].text = z.deskripsiPoin || ''
                    blocks.push(JSON.stringify(poin))
                    blocks.push(JSON.stringify(poinDesc))
                  })
                })
              }
            })
          }
        }
        idx++
        if (idx === keys.length) {
          return blocks.map(x => {
            return JSON.parse(x)
          })
        }
      }
    },
    generateTable(items) {
      const temp = Object.assign({}, this.tableFormat)
      const keys = Object.keys(items[0])
      temp.columnCount = keys.length
      const rows = []
      for (let i = -1; i < items.length; i++) {
        const rowTemp = Object.assign({}, this.rowFormat)
        temp.grid.push(100)
        const item = i === -1 ? items[0] : items[i]
        const isHeader = i === -1
        const cellTemp = this.generateCell(keys, item, isHeader)
        rowTemp.cells = cellTemp
        rows.push(JSON.stringify(rowTemp))
      }
      temp.rows = rows.map(x => {
        return JSON.parse(x)
      })
      return JSON.stringify(temp)
    },
    generateCell(keys, item, isHeader) {
      const cells = []
      keys.forEach((x, idxCol) => {
        const cellTemp = Object.assign({}, this.cellFormat)
        cellTemp.columnIndex = idxCol
        const blocks = []
        const text = Object.assign(
          {},
          isHeader ? this.heading : this.textDefault
        )
        let tempText = isHeader ? x : item[x]
        tempText = tempText ? tempText.toString() : ''
        if (
          tempText.includes('data:image/') ||
          tempText.includes('http://') ||
          tempText.includes('https://')
        ) {
          const inlineImage = Object.assign({}, this.imgFormat)
          inlineImage.imageString = tempText
          text.inlines[0] = inlineImage
        } else {
          text.inlines[0].text = tempText
        }
        if (isHeader) {
          const strings = x.split(' ')
          strings.forEach(str => {
            const headerText = Object.assign({}, this.heading)
            headerText.inlines[0].text = str
            blocks.push(JSON.stringify(headerText))
          })
        } else {
          blocks.push(JSON.stringify(text))
        }
        cellTemp.blocks = blocks.map(x => {
          return JSON.parse(x)
        })
        cells.push(JSON.stringify(cellTemp))
      })
      return cells.map(x => {
        return JSON.parse(x)
      })
    },
    generateBase64Image(img) {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0)
      const dataURL = canvas.toDataURL('image/png')
      return dataURL.replace(/^data:image\/(png|jpg);base64,/, '')
    }
  }
}
