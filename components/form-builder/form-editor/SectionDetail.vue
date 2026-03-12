<template>
  <div class="px-1 pt-1">
    <div class="border-bottom pb-1">
      <p class="mb-0 font-weight-bolder">Section Detail</p>
    </div>
    <div class="mt-1">
      <div>
        <p class="mb-0">Section title</p>
        <b-form-input
          :id="'section' + no"
          v-model="title"
          placeholder="Enter section title..."
          debounce="500"
          :maxlength="maxLength.title"
        />
      </div>
      <div class="mt-1">
        <p class="mb-0">Section description</p>
        <b-form-textarea
          :id="'description' + no"
          v-model="description"
          placeholder="Enter section description"
          rows="2"
          debounce="500"
          :maxlength="maxLength.description"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    no: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      maxLength: {
        title: 50,
        description: 250
      }
    }
  },
  computed: {
    section: {
      get() {
        return this.$store.getters['formEditor/section']
      },
      set(value) {
        this.$store.commit('formEditor/UPDATE_SECTION', {
          ...this.$store.getters['formEditor/section'],
          ...value
        })
      }
    },
    title: {
      get() {
        return this.section?.title
      },
      set(value) {
        this.section = {
          title: value
        }
      }
    },
    description: {
      get() {
        return this.section?.description
      },
      set(value) {
        this.section = {
          description: value
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
