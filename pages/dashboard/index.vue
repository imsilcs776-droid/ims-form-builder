<template>
  <section id="dashboard">
    <div v-if="!embedMode" class="pt-5 mt-1"></div>
    <b-row class="match-height">
      <b-col v-if="embedMode" md="12">
        <!-- <div v-if="showResult" class="card">
          <div class="card-body">
            <div class="card-title">
              <p class="mb-0">Results:</p>
            </div>
            <div
              v-for="(form, i) in filteredForms.slice(0, 5)"
              :key="`result-${i}`"
              class="py-1 px-2 border rounded cursor-pointer result-item mb-50"
              @click="gotoForm(form.id)"
            >
              {{ form.name }}
            </div>
          </div>
        </div> -->
      </b-col>
      <b-col md="12">
        <our-form></our-form>
      </b-col>
      <!-- Temporary disabled -->
      <!-- <b-col md="12">
        <our-flow></our-flow>
      </b-col> -->
    </b-row>
  </section>
</template>

<script>
export default {
  components: {},
  data: () => ({
    searchKeyword: '',
    showResult: false
  }),
  async fetch() {
    this.$store.commit('dashboard/SET_SEARCH', '')
    await this.$store.dispatch('dashboard/getForms')
    // await this.$store.dispatch('dashboard/getFlows')
    this.$store.commit('formEditor/RESET_FORM')
  },
  computed: {
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    forms() {
      return this.$store.state.dashboard.forms.map((item, index) => ({
        ...item,
        no: index + 1,
        name: item.title,
        category: 'blank',
        tag: 'blank'
      }))
    },
    filteredForms() {
      return this.forms.filter(
        x => x.name.search(new RegExp(this.searchKeyword, 'gi')) !== -1
      )
    },
    currentPage() {
      return this.$store.state.dashboard.currentPage
    }
  },
  methods: {
    gotoForm(id) {
      let url = `/form/editor/${id}`
      if (this.embedMode) url = `/form/editor/${id}?mode=embed`
      this.$router.push(url)
    },
    async onSearch() {
      // console.log('on search')
      this.$store.commit('dashboard/SET_SEARCH', this.searchKeyword)
      await this.$store.dispatch('dashboard/getForms', {
        isInitial: true
      })
    },
    onKeyupSearch(callback = null, param = null, resetFilter) {
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        if (typeof resetFilter === 'function') {
          resetFilter()
        }
        if (typeof callback === 'function') {
          if (param) {
            callback(param)
          } else {
            callback()
          }
        }
      }, 600)
    }
  }
}
</script>

<style scoped>
.result-item:hover {
  background-color: #f1f1f1;
}
</style>
