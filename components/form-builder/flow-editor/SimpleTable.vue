<template>
  <b-card no-body>
    <div class="px-2 py-2 d-flex justify-content-between">
      <div class="d-flex align-items-center">
        <b-card-title class="mb-0">
          Click and drag to change their order
        </b-card-title>
      </div>

      <div>
        <div class="d-flex flex-row align-items-center">
          <div class="d-flex align-items-center justify-content-end">
            <div class="mr-2">
              <transition name="slide" @after-enter="setFocus">
                <b-form-input
                  v-if="showSearch"
                  id="search-flow"
                  ref="searchFlow"
                  v-model="search"
                  type="text"
                  placeholder="search flow.."
                />
              </transition>
            </div>

            <b-button class="btn-icon" variant="flat" @click="onShowSearch">
              <feather-icon icon="SearchIcon" size="21" />
            </b-button>
          </div>
        </div>
      </div>
    </div>

    <b-table-simple id="simple-table" ref="simple-table" responsive hover>
      <b-thead>
        <b-tr class="text-center">
          <b-th></b-th>
          <b-th v-for="(field, index) in fields" :key="index">
            {{ field }}
          </b-th>
        </b-tr>
      </b-thead>

      <draggable
        v-model="steps"
        v-bind="dragOptions"
        tag="tbody"
        handle=".handle"
        class="body-list"
        @start="drag = true"
        @end="drag = false"
        @change="$emit('onMove')"
      >
        <b-tr
          v-for="item in filteredItems"
          :key="item.order"
          class="text-center"
          :class="[selected === item.order ? 'bg-light' : '']"
          @click.stop="$emit('selectRow', item)"
        >
          <b-td class="handle">
            <b-icon-grip-vertical
              style="width: 24px; height: 24px;"
            ></b-icon-grip-vertical>
          </b-td>

          <b-td>
            {{ item.order + 1 }}
          </b-td>

          <b-td style="min-width: 200px">
            <b-button
              v-b-tooltip.hover
              v-b-hover="handleDetailsHover"
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              title="Details"
              variant="flat-primary"
              @click.stop="$emit('getDetails', item)"
            >
              {{ item.additional.name || 'Blank step name' }}
            </b-button>
          </b-td>

          <b-td style="min-width: 200px">
            {{ item.form }}
          </b-td>

          <b-td style="min-width: 300px">
            <b-avatar
              v-for="verification in item.verificationsName.slice(0, 2)"
              :key="verification"
              :text="verification.match(/\b\w/g).join('')"
              class="mr-50"
              variant="light-success"
            />

            <b-avatar
              v-if="item.verifications.length >= 3"
              text="..."
              class="mr-50"
              variant="light-success"
            />
          </b-td>

          <b-td class="d-none d-lg-block" style="min-width: 300px">
            <b-button
              v-b-tooltip.hover
              title="Edit"
              variant="outline-primary"
              class="ml-50"
              @click.stop="$emit('doEditStep', item)"
            >
              <feather-icon icon="EditIcon" size="16"></feather-icon>
            </b-button>

            <b-button
              v-b-tooltip.hover
              title="Duplicate"
              variant="outline-success"
              class="ml-50"
              @click.stop="$emit('doDuplicateStep', item)"
            >
              <feather-icon icon="CopyIcon" size="16"></feather-icon>
            </b-button>

            <b-button
              v-b-tooltip.hover
              title="Delete"
              variant="outline-danger"
              class="ml-50"
              @click.stop="$emit('doDeleteStep', item)"
            >
              <feather-icon icon="TrashIcon" size="16"></feather-icon>
            </b-button>
          </b-td>

          <b-td class="d-block d-lg-none">
            <b-dropdown
              variant="link"
              toggle-class="text-decoration-none"
              no-caret
              dropright
            >
              <template #button-content>
                <span class="sr-only">Actions</span>
                <feather-icon icon="MoreVerticalIcon" size="16"></feather-icon>
              </template>
              <b-dropdown-item @click.stop="$emit('doEditStep', item)">
                Edit
              </b-dropdown-item>
              <b-dropdown-item @click.stop="$emit('doDuplicateStep', item)">
                Duplicate
              </b-dropdown-item>
              <b-dropdown-item @click.stop="$emit('doDeleteStep', item)">
                Delete
              </b-dropdown-item>
            </b-dropdown>
          </b-td>
        </b-tr>
      </draggable>
    </b-table-simple>
  </b-card>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import draggable from 'vuedraggable'
import Ripple from 'vue-ripple-directive'
import { BIconGripVertical } from 'bootstrap-vue'

export default {
  directives: {
    Ripple
  },
  components: {
    draggable,
    BIconGripVertical
  },
  props: {
    items: {
      type: Array,
      default: () => {
        return []
      }
    },
    fields: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      filteredItems: this.items,
      showSearch: false,
      search: '',
      drag: false,
      detailsHovered: false,
      dragOptions: {
        animation: 200,
        group: 'description',
        disabled: false,
        ghostClass: 'ghost'
      }
    }
  },
  computed: {
    ...mapState('flowEditor', {
      stateSelected: 'selected',
      stateSteps: 'flow'
    }),
    selected: {
      get() {
        return this.stateSelected
      },
      set(value) {
        this.setSelected(value)
      }
    },
    steps: {
      get() {
        return this.stateSteps.forms
      },
      set(val) {
        this.setFlowForms(val)
      }
    }
  },
  watch: {
    search(newValue, oldValue) {
      this.search = newValue

      if (this.search) {
        const regex = new RegExp(`${this.search.toLowerCase()}*`)
        const filterData = this.items.filter(item =>
          regex.test((item.additional.name || '').toLowerCase())
        )
        this.filteredItems = filterData
      } else {
        this.filteredItems = this.items
      }
    },
    items(value) {
      this.filteredItems = value
    },
    steps(newValue, oldValue) {
      this.$root.$emit('bv::refresh::table', 'simple-table')
    }
  },
  mounted() {
    document.querySelector('.content-wrapper').addEventListener('click', e => {
      this.selected = null
    })
  },
  methods: {
    ...mapMutations('flowEditor', {
      setSelected: 'SET_SELECTED',
      setFlowForms: 'SET_FLOW_FORMS'
    }),
    handleDetailsHover(hovered) {
      try {
        this.detailsHovered = hovered
      } catch (error) {
        console.error(error)
      }
    },
    setFocus() {
      try {
        if (this.$refs.searchFlow) {
          this.$refs.searchFlow.focus()
        }
      } catch (error) {
        console.error(error)
      }
    },
    onShowSearch() {
      try {
        this.search = ''
        this.showSearch = !this.showSearch
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.handle {
  cursor: move;
}
.flip-list-move {
  transition: transform 0.5s;
}
.no-move {
  transition: transform 0s;
}
.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
.list-group {
  min-height: 20px;
}
.list-group-item {
  cursor: move;
}
.list-group-item i {
  cursor: pointer;
}
</style>
