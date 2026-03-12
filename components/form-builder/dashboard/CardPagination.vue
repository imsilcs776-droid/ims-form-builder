<template>
  <b-row>
    <b-col
      cols="12"
      sm="6"
      class="d-flex align-items-center justify-content-center justify-content-sm-start"
    >
      <span class="text-muted"
        >Showing {{ limit * currentPage - (limit - 1) }} to {{ to() }} of
        {{ total }} entries</span
      >
    </b-col>
    <!-- Pagination -->
    <b-col
      cols="12"
      sm="6"
      class="d-flex align-items-center justify-content-center justify-content-sm-end"
    >
      <b-pagination
        v-model="currentPage"
        :total-rows="total"
        :per-page="limit"
        first-number
        last-number
        class="mb-0 mt-1 mt-sm-0"
        prev-class="prev-item"
        next-class="next-item"
        @input="onChange"
      >
        <template #prev-text>
          <feather-icon icon="ChevronLeftIcon" size="18" />
        </template>
        <template #next-text>
          <feather-icon icon="ChevronRightIcon" size="18" />
        </template>
      </b-pagination>
    </b-col>
  </b-row>
</template>

<script>
export default {
  name: 'CardPagination',
  props: {
    align: {
      type: String,
      default: 'default'
    },
    current: {
      type: Number,
      default: 1
    },
    limit: {
      type: Number,
      default: 1
    },
    total: {
      type: Number,
      default: 0
    },
    totalPage: {
      type: Number,
      default: 0
    }
  },
  computed: {
    currentPage: {
      get() {
        return this.current
      },
      set(value) {
        this.$emit('update', value)
      }
    }
  },
  methods: {
    onChange() {
      this.$emit('fetch-data')
    },
    to() {
      if (this.currentPage === this.totalPage) {
        return this.total
      }
      return this.limit * this.currentPage
    }
  }
}
</script>
