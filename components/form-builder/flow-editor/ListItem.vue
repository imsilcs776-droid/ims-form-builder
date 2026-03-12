<template>
  <div>
    <p class="mb-50">
      {{ title }}
    </p>

    <div class="border rounded mb-2 p-50">
      <b-form-input
        id="search-verificator"
        ref="searchVerificator"
        v-model="search"
        type="text"
        placeholder="Search verificator..."
      />

      <div
        v-if="itemsExist"
        class="mt-1"
        :style="[
          items.length >= 3 || search !== ''
            ? { 'max-height': '50vh', 'overflow-y': 'scroll' }
            : { 'max-height': 'unset', 'overflow-y': 'unset' }
        ]"
      >
        <b-list-group
          v-for="(item, index) in filteredItems"
          :key="item.id"
          flush
          class="mt-1"
        >
          <b-list-group-item
            class="d-flex justify-content-between align-items-center p-50 rounded"
            style="border-bottom: 0"
          >
            <div class="flex-fill mr-50">
              <span class="mr-50"> {{ index + 1 }}. </span>

              <span class="text-wrap">
                {{ item.name }}
              </span>
            </div>

            <div class="flex-shrink-0">
              <b-button
                v-b-tooltip.hover
                title="Edit"
                variant="primary"
                class="btn-icon mr-50"
                size="sm"
                @click.stop="$emit('doEdit', item)"
              >
                <feather-icon icon="Edit2Icon" />
              </b-button>

              <b-button
                v-b-tooltip.hover
                title="Delete"
                variant="danger"
                class="btn-icon"
                size="sm"
                @click.stop="$emit('doDelete', item)"
              >
                <feather-icon icon="TrashIcon" />
              </b-button>
            </div>
          </b-list-group-item>
        </b-list-group>
      </div>

      <b-list-group v-else flush class="mt-1">
        <b-list-group-item
          class="d-flex justify-content-center align-items-center p-50 rounded"
          style="border-bottom: 0"
        >
          <span class="text-muted">Verificator not added yet!</span>
        </b-list-group-item>
      </b-list-group>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: 'Title'
    },
    items: {
      type: Array,
      default: () => {
        return []
      }
    },
    itemsExist: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      search: '',
      filteredItems: this.items
    }
  },
  watch: {
    search(newValue, oldValue) {
      this.search = newValue

      if (this.search) {
        const regex = new RegExp(`${this.search.toLowerCase()}*`)
        const filterData = this.items.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
        this.filteredItems = filterData
      } else {
        this.filteredItems = this.items
      }
    },
    items(value) {
      this.filteredItems = value
    }
  }
}
</script>
