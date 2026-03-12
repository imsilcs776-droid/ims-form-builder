<template>
  <b-row class="row-our-form">
    <modal-preview-form v-model="showPreviewForm"></modal-preview-form>
    <b-col md="6">
      <h2 class="mb-1 font-weight-bolder">
        Form
      </h2>
      <modal-create-form v-model="showCreateForm"></modal-create-form>
      <modal-import-form
        v-model="showImportForm"
        @toggleModal="showPreviewForm = true"
      ></modal-import-form>
    </b-col>
    <!-- <b-col md="6">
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
          @click="onClickGrid()"
        ></feather-icon>
      </div>
    </b-col> -->
    <template v-if="show">
      <template v-if="isGrid">
        <b-col v-for="form in rangedForms" :key="form.id" md="3">
          <card-item
            v-bind="form"
            :category="form.category"
            @edit="editForm(form)"
            @duplicate="duplicateForm(form.id)"
            @delete="onDeleteForm(form.id)"
            @export="onExportForm(form.id)"
          ></card-item>
        </b-col>
        <b-col lg="12" md="12" sm="12" xl="12">
          <infinite-loading
            v-if="currentPage <= totalPage && currentPage > 1"
            @infinite="infiniteHandler"
          />
          <!-- <infinite-loading /> -->
        </b-col>
        <!-- <b-col md="3">
          <b-card
            class="bg-gradient-primary card-form pointer"
            @click="showAllForm = !showAllForm"
          >
            <div class="p-1">
              <p class="mb-0 text-center">{{ showAllFormText }}</p>
            </div>
          </b-card>
        </b-col> -->
      </template>
      <b-col v-else md="12">
        <b-card>
          <b-row align-h="end">
            <b-col cols="12" md="3">
              <b-input-group class="input-group-merge">
                <b-form-input
                  id="search-form"
                  v-model="search"
                  type="text"
                  placeholder="Search"
                  @input="onKeyupSearch(null, null, handleSearch)"
                />
                <b-input-group-append is-text>
                  <feather-icon icon="SearchIcon" />
                </b-input-group-append>
              </b-input-group>
            </b-col>
            <b-col cols="12" md="2">
              <b-dropdown
                id="dropdown-create-form"
                block
                variant="primary"
                right
                text="Add Form"
              >
                <b-dropdown-item @click="createForm(false)">
                  <span>Single Mode</span>
                </b-dropdown-item>
                <b-dropdown-item @click="createForm(true)">
                  <span>Bulk Mode</span>
                </b-dropdown-item>
              </b-dropdown>
            </b-col>
            <b-col cols="12" md="2">
              <b-button
                block
                type="file"
                variant="info"
                @click="showImportForm = true"
              >
                <feather-icon icon="UploadIcon"></feather-icon>
                Import
              </b-button>
            </b-col>
          </b-row>
          <data-tables
            :items="forms"
            :fields="fields"
            @edit="data => editForm(data.item)"
            @duplicate="data => duplicateForm(data.item.id)"
            @delete="data => onDeleteForm(data.item.id)"
            @export="data => onExportForm(data.item.id)"
            @row-selected="onClick"
          />
          <card-pagination
            class="mt-1"
            :total-page="totalPage"
            :total="count"
            :limit="limit"
            :current="currentPage"
            @update="setPagination"
            @fetch-data="refreshForms"
          />
        </b-card>
      </b-col>
    </template>
  </b-row>
</template>
<script>
import { mapState, mapActions } from 'vuex'
import download from 'downloadjs'
import { v4 as uuidv4 } from 'uuid'
export default {
  data: () => ({
    showSearch: false,
    showCreateForm: false,
    showImportForm: false,
    showPreviewForm: false,
    showAllForm: false,
    search: '',
    keyword: '',
    timeoutId: null,
    show: true,
    isGrid: false,
    pageOptions: {
      currentPage: 1,
      limit: 10
    },
    fields: [
      {
        key: 'name',
        label: 'name',
        thClass: 'text-left',
        tdClass: 'text-left'
      },
      'category',
      'tag',
      'actions'
    ],
    meta: {
      count: 1,
      total_page: 1,
      current_page: 1,
      limit: 10
    }
  }),
  computed: {
    ...mapState('formEditor', ['form']),
    ...mapState('dashboard', ['currentPage', 'totalPage', 'count', 'limit']),
    viewIcon() {
      return this.isGrid ? 'ListIcon' : 'GridIcon'
    },
    showAllFormText() {
      return this.showAllForm ? 'Hide some forms' : 'Show all forms'
    },
    forms() {
      return this.$store.state.dashboard.forms.map((item, index) => ({
        ...item,
        no: (this.currentPage - 1) * this.limit + (index + 1),
        // no: 0,
        name: item.title,
        // category: 'blank',
        category: item.category?.name ?? 'No Category'
        // tag: 'blank'
      }))
    },
    rangedForms() {
      // const showedIndex = this.showAllForm ? this.forms.length : 7
      // return this.forms.slice(0, showedIndex)
      return this.$store.state.dashboard.forms
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    isBulk() {
      return this.$store.state.formEditor.tempIsBulk
    }
  },
  methods: {
    ...mapActions('formEditor', ['getFormDetail']),
    onSearch(value) {
      if (this.timeoutId) clearTimeout(this.timeoutId)
      this.timeoutId = setTimeout(() => {
        this.keyword = value
      }, 500)
    },
    onClick(form) {
      let url = `/form/preview/${form[0].id}?preview=1&temp=1`
      if (this.embedMode)
        url = `/form/preview/${form[0].id}?mode=embed&preview=1&temp=1`
      this.$router.push(url)
    },
    onShowSearch() {
      this.keyword = ''
      this.showSearch = !this.showSearch
    },
    setFocus() {
      if (this.$refs.searchForm) {
        this.$refs.searchForm.focus()
      }
    },
    // createForm() {
    //   let url = '/form/editor'
    //   if (this.embedMode) url = `/form/editor?mode=embed`
    //   this.$router.push(url)
    // },
    createForm(val) {
      this.$store.commit('formEditor/SET_IS_BULK', val)
      let url = '/form/editor'
      if (this.embedMode) url = `/form/editor?mode=embed`
      if (this.isBulk) {
        url = '/form/editor/bulk'
        if (this.embedMode) url = `/form/editor/bulk?mode=embed`
      }
      this.$router.push(url)
    },

    onDeleteForm(id) {
      this.$swal({
        title: 'Delete Form',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>form</b>?',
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
          this.deleteForm(id)
        }
      })
    },
    async deleteForm(id) {
      this.$store.commit('setLoading', true)
      await this.$store
        .dispatch('dashboard/deleteForm', id)
        .then(() => {
          this.toast('success', 'Form successfully deleted')
        })
        .catch(() => {
          this.toast('error', 'Failed to delete form')
        })
      this.$store.commit('setLoading', false)
    },
    async duplicateForm(id) {
      this.$store.commit('setLoading', true)
      const duplicated = await this.$store.dispatch(
        'dashboard/duplicateForm',
        id
      )
      this.toast(
        duplicated ? 'success' : 'error',
        duplicated
          ? 'Form successfully duplicated'
          : 'Failed to duplicate form!'
      )
      this.$store.commit('setLoading', false)
      this.$router.push('/')
    },
    editForm(data) {
      const activeVersion = data.versions.find(version => {
        return version.id === data.active_version
      })
      let url = activeVersion.is_bulk
        ? `/form/editor/bulk/${data.id}`
        : `/form/editor/${data.id}`
      // if (this.embedMode) url = `/form/editor/${data.id}?mode=embed`
      if (this.embedMode) url = url + '?mode=embed'
      this.$router.push(url)
    },
    async onExportForm(id) {
      this.$store.commit('setLoading', true)
      await this.getFormDetail(id)
      if (this.form) {
        const form = JSON.parse(JSON.stringify(this.form))
        let activeVersionId = form.active_version
        delete form.id
        // eslint-disable-next-line array-callback-return
        form.versions.map(version => {
          if (activeVersionId === version.id) {
            version.id = uuidv4()
            activeVersionId = version.id
          } else {
            version.id = uuidv4()
          }
          // eslint-disable-next-line array-callback-return
          version.sections.map(section => {
            section.id = uuidv4()
            // eslint-disable-next-line array-callback-return
            section.fields.map(field => {
              field.id = uuidv4()
            })
          })
        })
        form.active_version = activeVersionId

        download(
          JSON.stringify(form, null, '\t'),
          `${form.title}.json`,
          'application/json'
        )
      } else {
        this.toast('error', 'Failed to export form!')
      }
      this.$store.commit('setLoading', false)
    },
    doImportFile() {
      console.log('Upload File')
    },
    async infiniteHandler($state) {
      await this.$store.dispatch('dashboard/getForms', { isInitial: false })
      $state.loaded()
    },
    async onClickGrid() {
      this.isGrid = !this.isGrid
      this.$store.commit('dashboard/SET_SEARCH', '')
      await this.$store.dispatch('dashboard/getForms', {
        isInitial: true,
        currentPage: this.isGrid ? undefined : 1
      })
    },
    setPagination(value) {
      this.$store.commit('dashboard/SET_CURRENT_PAGE', value)
    },
    async refreshForms() {
      this.$store.commit('dashboard/SET_TABLE_LOADING', true)
      await this.$store.dispatch('dashboard/getForms', {
        isInitial: true,
        currentPage: this.currentPage
      })
      this.$store.commit('dashboard/SET_TABLE_LOADING', false)
    },
    async handleSearch() {
      // console.log('on search')
      this.$store.commit('dashboard/SET_SEARCH', this.search)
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

<style lang="scss" scoped>
.card-form {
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
