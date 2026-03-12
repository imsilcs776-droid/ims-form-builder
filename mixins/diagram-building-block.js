import Vue from 'vue'
import {
  Diagram,
  DiagramPlugin,
  SymbolPalettePlugin,
  DataBinding,
  DiagramTools,
  PrintAndExport,
  UndoRedo,
  DiagramConstraints
} from '@syncfusion/ej2-vue-diagrams'
import { ToolbarPlugin } from '@syncfusion/ej2-vue-navigations'
Vue.use(DiagramPlugin)
Vue.use(ToolbarPlugin)
Vue.use(SymbolPalettePlugin)
Diagram.Inject(DataBinding, PrintAndExport, UndoRedo)

export default {
  data() {
    return {
      canvas: {
        width: '100%',
        height: '600px'
      },
      pageSettings: {},
      constraints: DiagramConstraints.Default | DiagramConstraints.Tooltip,
      tooltip: {
        content: 'Berikan Tanda "#" Untuk Parent dan "-" pada penomoran anak ',
        relativeMode: 'Mouse'
      },
      nodes: [],
      connectors: [],
      tempConnectors: [],
      tempNodes: [],
      offset: {
        x: 250,
        y: 250
      },
      difference: {
        x: 10,
        y: 10
      },
      size: {
        width: 150,
        height: 100
      },
      expandMode: 'Single',
      palettes: [
        {
          id: 'connectors',
          expanded: true,
          symbols: [
            {
              id: 'connector1',
              type: 'Orthogonal',
              sourcePoint: { x: 0, y: 0 },
              targetPoint: { x: 60, y: 60 },
              targetDecorator: {
                shape: 'Arrow',
                style: {
                  strokeColor: '#757575',
                  fill: '#757575'
                }
              },
              style: {
                strokeColor: '#6BA5D7',
                fill: '#6BA5D7',
                strokeWidth: 2
              }
            }
          ],
          iconCss: 'shapes',
          title: 'Connectors'
        }
      ],
      dragEnter: args => {
        const obj = args.element
        if (obj && obj.width && obj.height) {
          const oWidth = obj.width
          const oHeight = obj.height
          const ratio = 100 / obj.width
          obj.width = 100
          obj.height *= ratio
          if (obj.offsetX) {
            obj.offsetX += (obj.width - oWidth) / 2
          }
          if (obj.offsetY) {
            obj.offsetY += (obj.height - oHeight) / 2
          }
          obj.style = { fill: '#357BD2', strokeColor: 'white' }
        }
      },
      palette: {
        width: '100%',
        height: '20%'
      },
      palettegetNodeDefaults: symbol => {
        symbol.style = { strokeColor: '#757575' }
        if (symbol.id === 'Terminator' || symbol.id === 'Process') {
          symbol.width = 80
          symbol.height = 40
        } else if (
          symbol.id === 'Decision' ||
          symbol.id === 'Document' ||
          symbol.id === 'PreDefinedProcess' ||
          symbol.id === 'PaperTap' ||
          symbol.id === 'DirectData' ||
          symbol.id === 'MultiDocument' ||
          symbol.id === 'Data'
        ) {
          symbol.width = 50
          symbol.height = 40
        } else {
          symbol.width = 50
          symbol.height = 50
        }
      },
      getSymbolInfo: symbol => {
        return { fit: true }
      },
      symbolMargin: { left: 15, right: 15, top: 15, bottom: 15 },
      symbolHeight: 60,
      symbolWidth: 60,
      isShown: false,
      hasChanges: false,
      delay: 500,
      tool: DiagramTools.DrawOnce || DiagramTools.ZoomPan,
      collectionChange: args => {
        setTimeout(() => {
          if (args.state === 'Changed' && args.type === 'Removal') {
            this.deleteConnector(args.element.id)
            this.hasChanges = true
          }
        }, this.delay)
      },
      connectionChange: args => {
        setTimeout(() => {
          if (args.state === 'Changed') {
            if (args.connector.sourceID && args.connector.targetID) {
              this.insertConnector(
                args.connector.id,
                args.connector.sourceID,
                args.connector.targetID
              )
              this.hasChanges = true
            }
          }
        }, this.delay)
      },
      nodePositionChange: args => {
        setTimeout(() => {
          if (args.state === 'Completed') {
            if (args.source.nodes) {
              args.source.nodes.forEach(node => {
                this.updateNodePosition(node.id, node.offsetX, node.offsetY)
                this.hasChanges = true
              })
            } else {
              this.updateNodePosition(
                args.source.id,
                args.source.offsetX,
                args.source.offsetY
              )
              this.hasChanges = true
            }
          }
        }, this.delay)
      }
    }
  },
  methods: {
    createNode(input, sizeWidth, sizeHeight, x, y, hexColor) {
      const newNode = {
        id: input.id,
        offsetX: x,
        offsetY: y,
        width: sizeWidth,
        height: sizeHeight,
        shape: {
          type: 'Basic',
          shape: 'Rectangle',
          cornerRadius: 10
        },
        annotations: [
          {
            content: input.name,
            style: {
              color: 'white'
            }
          }
        ],
        style: {
          fill: hexColor,
          strokeColor: 'none'
        }
      }
      return newNode
    },
    createConnector(connectorId, sourceId, targetId) {
      const newConnector = {
        id: connectorId,
        sourceID: sourceId,
        targetID: targetId,
        type: 'Orthogonal',
        style: {
          strokeColor: '#6BA5D7',
          fill: '#6BA5D7',
          strokeWidth: 2
        }
      }
      return newConnector
    },
    generateNode(
      inputNodes,
      sizeWidth,
      sizeHeight,
      offsetX,
      offsetY,
      hexColor,
      diffX,
      diffY
    ) {
      const offset = {
        x: offsetX,
        y: offsetY
      }
      inputNodes.forEach(item => {
        const node = this.createNode(
          item,
          sizeWidth,
          sizeHeight,
          offset.x,
          offset.y,
          hexColor
        )
        offset.y = offset.y + sizeHeight + diffY
        this.nodes.push(node)
      })
    },
    loadNodes(nodes, comparatorNodes) {
      this.canvas.width = '100%'
      this.nodes = nodes
      this.tempNodes = JSON.parse(JSON.stringify(nodes))
      let comparators = JSON.parse(JSON.stringify(comparatorNodes))
      comparators = comparators.filter(comparator => {
        return !nodes.map(node => node.id).includes(comparator.id)
      })
      // generate new node from comparator nodes
      if (comparators.length !== 0) {
        this.generateNode(comparators, 150, 100, 250, 250, '#17A2B8', 10, 10)
      }
      // update name comparator nodes
      this.nodes.forEach(node => {
        comparatorNodes.forEach(comparator => {
          if (node.id === comparator.id) {
            node.annotations[0].content = comparator.name
          }
        })
      })
      this.tempNodes = JSON.parse(JSON.stringify(this.nodes))
      this.setIsShown()
    },
    setIsShown() {
      setTimeout(() => {
        this.isShown = true
      }, 1000)
    },
    loadConnectors(connectors) {
      this.canvas.width = '100%'
      this.connectors = connectors
      this.tempConnectors = JSON.parse(JSON.stringify(connectors))
      this.setIsShown()
    },
    deleteNode(nodeId) {
      const index = this.nodes.findIndex(node => node.id === nodeId)
      this.nodes.splice(index, 1)
    },
    discardChanges() {
      this.nodes = JSON.parse(JSON.stringify(this.tempNodes))
      setTimeout(() => {
        this.connectors = JSON.parse(JSON.stringify(this.tempConnectors))
        this.hasChanges = false
        this.modal.confirm = false
      }, 1000)
    },
    updateNodePosition(nodeId, offsetX, offsetY) {
      const index = this.nodes.findIndex(node => node.id === nodeId)
      if (index !== -1) {
        this.nodes[index].offsetX = offsetX
        this.nodes[index].offsetY = offsetY
      }
    },
    insertConnector(connectorId, sourceId, targetId) {
      const index = this.connectors.findIndex(conn => conn.id === connectorId)
      if (index === -1) {
        this.createNewConnector(connectorId, sourceId, targetId)
      }
      if (
        index !== -1 &&
        this.connectors[index].sourceID !== sourceId &&
        this.connectors[index].targetID !== targetId
      ) {
        this.updateConnector(index, sourceId, targetId)
      }
    },
    createNewConnector(connectorId, sourceId, targetId) {
      const newConnector = this.createConnector(connectorId, sourceId, targetId)
      this.connectors.push(newConnector)
    },
    updateConnector(index, sourceId, targetId) {
      this.connectors[index].sourceID = sourceId
      this.connectors[index].targetID = targetId
    },
    deleteConnector(connectorId) {
      const index = this.connectors.findIndex(conn => conn.id === connectorId)
      this.connectors.splice(index, 1)
    }
  }
}
