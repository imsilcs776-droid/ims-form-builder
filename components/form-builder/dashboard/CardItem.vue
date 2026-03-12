<template>
  <b-card no-body class="card">
    <div class="d-flex justify-content-between p-1">
      <div class="pr-1">
        <b-avatar variant="primary">
          <feather-icon v-if="isFlow" icon="Share2Icon" />
          <feather-icon v-else icon="FileIcon" />
        </b-avatar>
      </div>
      <div class="flex-fill">
        <p class="mb-0">{{ title }}</p>
        <p class="mb-1 small">{{ getCategory }}</p>
        <div class="d-flex">
          <b-badge
            v-for="(tag, idx) in tags"
            :key="idx"
            pill
            variant="light-success"
            >{{ tag }}</b-badge
          >
        </div>
      </div>
      <div>
        <b-dropdown
          id="dropdown-grouped"
          v-ripple.400="'rgba(255, 255, 255, 0.15)'"
          variant="flat-primary"
          right
          class="dropdown-icon-wrapper btn-icon"
        >
          <template #button-content>
            <feather-icon icon="MoreVerticalIcon" class="align-middle" />
          </template>
          <b-dropdown-item @click="$emit('edit')"> Edit </b-dropdown-item>
          <b-dropdown-item @click="$emit('duplicate')">
            Duplicate
          </b-dropdown-item>
          <b-dropdown-item @click="$emit('export')">
            Export
          </b-dropdown-item>
          <b-dropdown-item @click="$emit('delete')"> Delete </b-dropdown-item>
        </b-dropdown>
      </div>
    </div>
  </b-card>
</template>
<script>
import Ripple from 'vue-ripple-directive'

export default {
  directives: {
    Ripple
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    categories: {
      type: Array,
      default: () => []
    },
    category: {
      type: Object,
      default: null
    },
    tags: {
      type: Array,
      default: () => []
    },
    isFlow: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    stringCategories() {
      return this.categories.length
        ? this.categories.map(category => category.name).join(', ')
        : 'No category'
    },
    getCategory() {
      return this.category?.name ?? 'No Category'
    }
  },
  methods: {
    // getCategory(obj) {
    //   console.log(obj)
    //   return 'No Category'
    // }
  }
}
</script>
<style lang="scss" scoped>
.card {
  min-height: 110px;
}
</style>
