<template>
  <b-card no-body>
    <div class="px-2 py-2 d-flex justify-content-between">
      <div class="d-flex align-items-center">
        <b-card-title class="mb-0">
          <slot name="title" />
        </b-card-title>
      </div>
      <div>
        <slot name="top-action" />
      </div>
    </div>
    <b-table
      select-mode="single"
      selectable
      selected-variant="secondary"
      responsive
      hover
      :busy="isBusy"
      :items="pagedItems"
      :fields="fields"
      thead-tr-class="text-center"
      tbody-tr-class="text-center"
      @row-selected="rowSelect"
    >
      <template #table-busy>
        <div class="text-center text-primary my-2">
          <b-spinner class="align-middle"></b-spinner>
          <strong>Loading...</strong>
        </div>
      </template>

      <template #cell(name)="data">
        {{ data.value }}
        <b-badge v-if="checkIsBulk(data.item)" pill variant="primary">
          Bulk Mode
        </b-badge>
      </template>

      <template #cell(stepName)="data">
        <b-button
          v-b-hover="handleDetailsHover"
          v-ripple.400="'rgba(113, 102, 240, 0.15)'"
          variant="flat-primary"
          @click="getData(data)"
        >
          {{ data.value }}
        </b-button>
      </template>

      <template #cell(verificator)="data">
        <b-avatar
          v-for="(verification, i) in data.value"
          :key="`verifycation_${i}`"
          :text="verification"
          variant="light-success"
        />
      </template>
      <template #cell(actions)="data">
        <b-dropdown
          v-if="isMd || isSm"
          variant="flat-primary"
          right
          size="sm"
          class="dropdown-icon-wrapper btn-icon"
          style="margin-top: -3px"
        >
          <template #button-content>
            <feather-icon title="Add to section" icon="MoreVerticalIcon" />
          </template>
          <b-dropdown-item @click="$emit('edit', data)">
            <span class="mdi mdi-pencil text-primary" /><span class="ml-1"
              >Edit</span
            >
          </b-dropdown-item>
          <b-dropdown-item @click="$emit('export', data)">
            <span class="mdi mdi-upload text-primary" /><span class="ml-1"
              >Export</span
            >
          </b-dropdown-item>
          <b-dropdown-item @click="$emit('duplicate', data)">
            <span class="mdi mdi-content-duplicate text-primary" /><span
              class="ml-1"
              >Duplicate</span
            >
          </b-dropdown-item>
          <b-dropdown-item @click="$emit('delete', data)">
            <span class="mdi mdi-delete text-danger" /><span class="ml-1"
              >Delete</span
            >
          </b-dropdown-item>
        </b-dropdown>
        <div v-else>
          <b-button
            v-b-tooltip.hover
            icon
            title="Edit"
            variant="flat-primary"
            class="ml-50"
            size="sm"
            @click="$emit('edit', data)"
          >
            <span class="mdi mdi-pencil" />
          </b-button>
          <b-button
            v-b-tooltip.hover
            icon
            title="Export"
            variant="flat-primary"
            class="ml-50"
            size="sm"
            @click="$emit('export', data)"
          >
            <!-- <feather-icon icon="TrashIcon" size="12"></feather-icon> -->
            <span class="mdi mdi-upload" />
          </b-button>
          <b-button
            v-b-tooltip.hover
            icon
            title="Duplicate"
            variant="flat-primary"
            class="ml-50"
            size="sm"
            @click="$emit('duplicate', data)"
          >
            <span class="mdi mdi-content-duplicate" />
          </b-button>
          <b-button
            v-b-tooltip.hover
            icon
            title="Delete"
            variant="flat-danger"
            class="ml-50"
            size="sm"
            @click="$emit('delete', data)"
          >
            <!-- <feather-icon icon="TrashIcon" size="12"></feather-icon> -->
            <span class="mdi mdi-delete" />
          </b-button>
        </div>
      </template>
      <template #cell(tag)="data">
        <!-- <span v-for="(item, idx) in data.item.tags" :key="idx">
          <b-badge class="mr-1" pill variant="primary">{{ item }}</b-badge>
        </span> -->
        <b-badge
          v-for="(tag, idx) in data.item.tags"
          :key="idx"
          pill
          variant="light-primary"
          style="margin-right: 0.25rem"
          >{{ tag }}</b-badge
        >
      </template>
    </b-table>
    <!-- <div class="px-2 d-flex justify-content-between">
      <p class="mb-0">
        Showing {{ pageOptions.firstRow }} to {{ pageOptions.lastRow }} of
        {{ items.length }} entries
      </p>
      <b-pagination
        v-model="currentPage"
        hide-goto-end-buttons
        :total-rows="filteredItems.length"
        :per-page="options.limit"
      />
    </div> -->
  </b-card>
</template>

<script>
import Ripple from 'vue-ripple-directive'
import breakpoint from '~/utils/breakpoint'
export default {
  directives: {
    Ripple
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    fields: {
      type: Array,
      required: true
    },
    options: {
      type: Object,
      default: () => ({
        currentPage: 1,
        limit: 10
      })
    },
    filter: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      detailsHovered: false
    }
  },
  computed: {
    breakpoint() {
      return breakpoint.screen
    },
    isMd() {
      return breakpoint.screen.md
    },
    isSm() {
      return breakpoint.screen.sm
    },
    pageOptions() {
      const lastPageRows = this.filteredItems.length % this.options.limit
      const lastPage = Math.ceil(this.filteredItems.length / this.options.limit)
      const firstRow =
        this.currentPage > 1
          ? (this.currentPage - 1) * this.options.limit + 1
          : 1

      const calculatedLimit =
        this.filteredItems.length > this.options.limit
          ? this.options.limit
          : this.filteredItems.length
      const lastRow =
        lastPage === 1 || this.currentPage < lastPage || lastPageRows === 0
          ? firstRow - 1 + calculatedLimit
          : firstRow - 1 + lastPageRows
      return {
        firstRow: this.filteredItems.length ? firstRow : 0,
        lastRow
      }
    },
    isBusy() {
      return this.$store.state.dashboard.tableLoading
    },
    currentPage: {
      get() {
        return this.options.currentPage
      },
      set(value) {
        this.$emit('update:options', { ...this.options, currentPage: value })
      }
    },
    pagedItems() {
      return this.filteredItems.slice(
        this.pageOptions.firstRow - 1,
        this.pageOptions.lastRow
      )
    },
    filteredItems() {
      if (this.filter) {
        const regex = new RegExp(`${this.filter.toLowerCase()}*`)
        return this.items.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.items
    }
  },
  methods: {
    rowSelect(e) {
      this.$emit('row-selected', e)
    },
    getData(e) {
      this.$emit('getDetails', e)
    },
    handleDetailsHover(hovered) {
      this.detailsHovered = hovered
    },
    checkIsBulk(item) {
      const activeVersion = item.active_version
      return (
        item.versions.find(version => version.id === activeVersion)?.is_bulk ??
        false
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.underline {
  text-decoration: underline;
}
</style>
