<template>
  <b-row>
    <b-col md="6">
      <p class="mb-1 font-weight-bolder">
        Our Flow
        <small v-if="!show">
          Our form currently in hide mode
        </small>
      </p>
    </b-col>
    <b-col md="6">
      <div class="d-flex justify-content-end">
        <feather-icon
          :icon="show ? 'EyeOffIcon' : 'EyeIcon'"
          size="18"
          class="mr-2 pointer"
          @click="show = !show"
        ></feather-icon>
        <feather-icon
          :icon="viewIcon"
          size="18"
          class="pointer"
          @click="isGrid = !isGrid"
        ></feather-icon>
      </div>
    </b-col>

    <template v-if="show">
      <template v-if="isGrid">
        <b-col v-for="flow in rangedFlows" :key="flow.id" md="3">
          <card-item
            v-bind="flow"
            :title="flow.name"
            :is-flow="true"
            @edit="doEditFlow(flow.id)"
            @duplicate="doDuplicateFlow(flow.id)"
            @delete="onDeleteFlow(flow.id)"
          ></card-item>
        </b-col>
        <b-col md="3">
          <b-card
            class="bg-gradient-primary card-flow"
            @click="showAllFlow = !showAllFlow"
          >
            <div class="p-1">
              <p class="mb-0 text-center">{{ showAllFlowText }}</p>
            </div>
          </b-card>
        </b-col>
      </template>
      <b-col v-else md="12">
        <data-tables
          :items="flows"
          :fields="fields"
          :filter="keyword"
          :options.sync="pageOptions"
          @edit="data => doEditFlow(data.item.id)"
          @duplicate="data => doDuplicateFlow(data.item.id)"
          @delete="data => onDeleteFlow(data.item.id)"
        >
          <template #title> List of flows </template>
          <template #top-action>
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
                      @input="onSearch"
                    />
                  </transition>
                </div>
                <b-button class="btn-icon" variant="flat" @click="onShowSearch">
                  <feather-icon icon="SearchIcon" size="21" />
                </b-button>
              </div>
            </div>
          </template>
        </data-tables>
      </b-col>
    </template>
  </b-row>
</template>

<script>
export default {
  data: () => ({
    showSearch: false,
    showAllFlow: false,
    search: '',
    keyword: '',
    timeoutId: null,
    show: true,
    isGrid: true,
    pageOptions: {
      currentPage: 1,
      limit: 10
    },
    fields: ['no', 'name', 'category', 'actions']
  }),
  computed: {
    viewIcon() {
      return this.isGrid ? 'ListIcon' : 'GridIcon'
    },
    showAllFlowText() {
      return this.showAllFlow ? 'Hide some flows' : 'Show all flows'
    },
    flows() {
      return this.$store.state.dashboard.flows
        .map((item, index) => ({
          ...item,
          no: index + 1,
          name: item.name,
          category: item.description
        }))
        .sort((flowA, flowB) => {
          const dateFlowA = new Date(flowA.updatedAt)
          const dateFlowB = new Date(flowB.updatedAt)

          if (dateFlowA > dateFlowB) return -1
          if (dateFlowA < dateFlowB) return 1
          return 0
        })
    },
    rangedFlows() {
      const showedIndex = this.showAllFlow ? this.flows.length : 7
      return this.flows.slice(0, showedIndex)
    }
  },
  methods: {
    onSearch(value) {
      if (this.timeoutId) clearTimeout(this.timeoutId)
      this.timeoutId = setTimeout(() => {
        this.keyword = value
      }, 500)
    },
    onShowSearch() {
      this.keyword = ''
      this.showSearch = !this.showSearch
    },
    setFocus() {
      if (this.$refs.searchFlow) {
        this.$refs.searchFlow.focus()
      }
    },
    onDeleteFlow(id) {
      this.$swal({
        title: 'Delete Flow',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>flow</b>?',
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Delete',
        customClass: {
          cancelButton: 'btn btn-primary ml-1',
          confirmButton: 'btn btn-danger'
        },
        buttonsStyling: false
      }).then(result => {
        if (result.value) {
          this.deleteFlow(id)
        }
      })
    },
    deleteFlow(id) {
      this.$store
        .dispatch('dashboard/deleteFlow', id)
        .then(() => {
          this.toast('info', `Flow deleted!`)
        })
        .catch(() => {
          this.toast('error', 'Failed to delete flow!')
        })
    },
    async doDuplicateFlow(id) {
      const { success } = await this.$store.dispatch(
        'dashboard/duplicateFlow',
        id
      )
      this.toast(
        success ? 'info' : 'error',
        success ? `Flow Succesfully duplicated` : 'Failed to duplicate flow!'
      )
    },
    doEditFlow(id) {
      this.$router.push(`/flow/editor/${id}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.card-flow {
  min-height: 110px;
}
.slide-enter-active {
  transition: all 0.3s ease;
}
.slide-leave-active {
  transition: all 0.1ms ease;
}
.slide-enter,
.slide-leave-to {
  transform: translateX(10px);
  opacity: 1;
}
</style>
