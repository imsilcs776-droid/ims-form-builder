<template>
  <b-row
    class="match-height"
    :class="!embedMode ? 'pt-5 mt-1' : ''"
    align-h="center"
  >
    <b-col v-if="previewMode" cols="12" md="9" lg="9">
      <preview-action-bar
        class="sticky-top"
        style="top: 24px; z-index: 9"
      ></preview-action-bar>
    </b-col>
    <b-col
      cols="12"
      :md="showHistory || showComment.open ? 8 : 10"
      :lg="showHistory || showComment.open ? 8 : 10"
    >
      <form-render
        ref="formRender"
        :disabled.sync="edit"
        :submission-id="submissionId"
        :submission-number="submissionNumber"
        :form-id="formId"
        :additional-body="additionalBody"
        :is-approval="isApproval"
        :is-revise="isRevise"
        :is-preview="isPreview"
        :is-renewal="isRenewal"
        :capabilities="capabilities"
        :is-last-order="isLastOrder"
        :show-comment.sync="showComment"
        :all-history="allHistory"
        :id-repo="idRepo"
        @open-history="
          showHistory = true
          showComment.open = false
        "
        @set-status="setStatus($event)"
        @open-dialog="
          dialog.approve = true
          getDeptDispose()
          getRejectUser()
        "
        @set-data-approver="setDataApprover($event)"
        @set-data-options-approver="setDataOptionsApprover($event)"
      />
    </b-col>
    <Transition>
      <b-col v-if="showComment.open" cols="12" md="4" lg="4">
        <timeline-comment
          :label="showComment.label"
          :field-id="showComment.id"
          :history-comments="historyComments"
          :is-revise="isRevise"
          @close-comment="
            showComment.open = false
            showHistory = false
          "
          @get-history-comments="getHistoryComments"
          @get-all-history="getAllHistory"
        ></timeline-comment>
      </b-col>
    </Transition>
    <Transition>
      <b-col v-if="showHistory && !showComment.open" cols="12" md="4" lg="4">
        <timeline-history
          label="History"
          :history-submissions="historySubmissions"
          :approval-order-items="approvalOrderItems"
          @close-history="showHistory = false"
          @get-all-history="getHistorySubmissions"
        ></timeline-history>
      </b-col>
    </Transition>
    <b-col v-if="!stepMode" cols="12" md="10" lg="10">
      <submit-action-bar
        v-if="!isPreview"
        :disabled.sync="edit"
        :is-approval="isApproval"
        :is-revise="isRevise"
        :is-preview="isPreview"
        :is-renewal="isRenewal"
        :capabilities="capabilities"
        :id-repo="idRepo"
        @submit="onSubmit()"
        @set-status="setStatus($event)"
        @open-dialog="dialog.approve = true"
      ></submit-action-bar>
      <!-- @set-approver="setApprover($event)" -->
    </b-col>
    <b-modal
      v-model="dialog.approve"
      :title="modalTitle()"
      ok-title="Send"
      no-close-on-backdrop
      @ok="validationForm"
    >
      <validation-observer ref="formRules" tag="form">
        <b-row>
          <b-col cols="12">
            <validation-provider
              v-if="statusCode === 'REJCT'"
              v-slot="{ errors }"
              :name="'Type'"
              rules="required"
            >
              <v-select
                v-model="rejectType"
                label="description"
                :reduce="v => v.id"
                :options="optionsRejectType"
                :placeholder="`Pilih Tipe Reject`"
                @input="setRejectType()"
              ></v-select>
              <small class="text-danger">{{ errors[0] }}</small>
            </validation-provider>
            <br />
            <span>
              {{
                statusCode === 'REJCT'
                  ? 'Dikembalikan ke'
                  : statusCode === 'DISPS'
                  ? 'Dikirimkan Ke :'
                  : titleToSubmitLabel
              }}
            </span>
            <b-form-group>
              <validation-provider
                v-if="statusCode !== 'COMPL'"
                v-slot="{ errors }"
                :name="statusCode === 'REJCT' ? `Type` : `User`"
                rules="required"
              >
                <v-select
                  v-model="approver"
                  label="text"
                  :options="approverUsers"
                  :placeholder="'Select user'"
                  @search="onSearchUser"
                  @input="setApprover()"
                ></v-select>
                <small class="text-danger">{{ errors[0] }}</small>
              </validation-provider>
              <br />
              <b-form-checkbox
                v-if="statusCode !== 'COMPL' && statusCode !== 'REJCT'"
                id="checkboxPLT"
                v-model="isPLT"
                @change="clickIsReplaced"
              >
                Sebagai Pelaksana Harian
              </b-form-checkbox>
              <br />
              <span v-if="isPLT">Menggantikan : </span>
              <v-select
                v-if="isPLT"
                v-model="replacedApprover"
                label="text"
                :reduce="v => v.id"
                :options="approverUsers"
                :placeholder="
                  statusCode === 'REJCT' ? `Select type` : `Select user`
                "
                @input="setReplacedApprover()"
              ></v-select>
              <div v-if="titleToSubmit === 'Diperiksa Oleh Group Head'">
                <span>Harus Diperiksa {{ dhLabel }} :</span>
                <div v-for="(dpt, idx) in departmentApproval" :key="idx">
                  <b-badge variant="primary">{{ dpt.name }}</b-badge>
                </div>
              </div>
              <br />
              <b-button
                v-if="historyDispos === false"
                variant="outline-primary"
                @click="historyDispos = true"
                >Lihat History</b-button
              >
              <timeline-history
                v-if="historyDispos === true"
                label="History"
                :history-submissions="historySubmissions"
                :approval-order-items="approvalOrderItems"
                @close-history="historyDispos = false"
                @get-all-history="getHistorySubmissions"
              ></timeline-history>

              <b-progress
                v-if="progress && isUploading"
                v-model="progress"
                class="mt-1"
                show-progress
                max="100"
              />
            </b-form-group>
          </b-col>
          <b-col cols="12">
            <b-form-group>
              <validation-provider
                v-if="statusCode === 'REJCT'"
                v-slot="{ errors }"
                name="Reason"
                rules="required"
              >
                <b-form-textarea
                  v-model="additionalBody.reason"
                  placeholder="Enter reason"
                  rows="3"
                ></b-form-textarea>
                <small class="text-danger">{{ errors[0] }}</small>
              </validation-provider>
            </b-form-group>
          </b-col>
        </b-row>
      </validation-observer>
      <h5 v-if="isLastOrder && statusCode === 'COMPL'">
        Are you sure to approve this document?
      </h5>
    </b-modal>
    <b-modal
      v-model="dialog.verification"
      title="Verifikasi Pengiriman Data"
      :header-class="`bg-warning`"
      hide-footer
    >
      <b-container class="text-center" fluid>
        <validation-observer ref="formRules" tag="form">
          <b-row>
            <b-col v-if="statusCode === 'REJCT'" cols="12">
              <span>
                Apakah anda yakin ingin melakukan
                <strong>{{ rejectTypeName }}</strong></span
              >
              <br />
              <span> kepada {{ approver && approver.full_name }} </span>
            </b-col>
            <b-col v-if="statusCode === 'WAITN'" cols="12">
              <span>
                Apakah anda yakin ingin melakukan
                <strong>{{ titleToSubmitLabel }}</strong></span
              >
              <br />
              <span> kepada {{ approver && approver.full_name }} </span>
            </b-col>
            <b-col v-if="statusCode === 'DISPS'" cols="12">
              <span> Apakah anda yakin ingin melakukan Disposisi </span>
              <br />
              <span> kepada {{ approver && approver.full_name }} </span>
            </b-col>
            <b-col v-if="statusCode === 'APPRD'" cols="12">
              <span>
                Apakah anda yakin ingin meneruskan
                <strong> {{ titleToSubmitLabel }}</strong>
              </span>
              <br />
              <span>
                kepada
                <strong>{{ approver && approver.full_name }} </strong>
              </span>
            </b-col>
            <b-col v-if="statusCode === 'RVSED'" cols="12">
              <span>
                Apakah anda yakin ingin meneruskan
                <strong> {{ titleToSubmitLabel }}</strong>
              </span>
              <br />
              <span>
                kepada
                <strong>{{ approver && approver.full_name }}</strong>
              </span>
            </b-col>
          </b-row>
        </validation-observer>
        <br />
        <b-col
          cols="12"
          sm="12"
          class="d-flex align-items-center justify-content-center justify-content-sm-end"
        >
          <b-button variant="outline-primary">Cancel</b-button>
          <b-button
            variant="primary"
            :disabled="disabledSubmit"
            @click="validationSubmitForm"
            ><span v-if="!disabledSubmit">Send</span>
            <span v-else>Loading</span></b-button
          >
        </b-col>
      </b-container>
    </b-modal>
  </b-row>
</template>

<script>
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import vSelect from 'vue-select'
import { required } from '~/@core/utils/validations/validations'
import 'vue-form-wizard/dist/vue-form-wizard.min.css'
import '~/components/form-builder/scss/vue/libs/vue-wizard.scss'
import TimelineComment from '~/components/form-builder/form-preview/TimelineComment.vue'
import TimelineHistory from '~/components/form-builder/form-preview/TimelineHistory.vue'
import file from '~/mixins/file'
import { isObject, isString } from '~/@core/utils/utils'

export default {
  components: {
    vSelect,
    ValidationProvider,
    ValidationObserver,
    TimelineComment,
    TimelineHistory
  },
  mixins: [file],
  props: {
    disabled: {
      type: Boolean,
      default: false
    },
    submissionId: {
      type: String,
      default: null
    },
    submissionNumber: {
      type: String,
      default: null
    },
    formId: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      managerLabel: 'Manager',
      dhLabel: 'DH',
      ghLabel: 'GH',
      managerDHLabel: 'Manager / DH',
      dhSismanLabel: 'DH Sisman',
      ghSismanLabel: 'GH Sisman',
      disabledSubmit: false,
      required,
      historyDispos: false,
      signature: null,
      signatureId: null,
      isSignatureAvailable: false,
      isLastOrder: false,
      additionalBody: {
        approver: null,
        status: null,
        reason: null,
        rejectType: null
      },
      titleToSubmit: '',
      titleToSubmitLabel: '',
      isPLT: false,
      dialog: {
        approve: false,
        verification: false
      },
      approver: null,
      replacedApprover: null,
      rejects: [],
      statusCode: null,
      dispositionUsers: [],
      approverUsers: [],
      submitToUsers: [],
      optionsRejectType: [],
      rejectType: [],
      rejectTypeName: 'Tolak untuk direvisi',
      roles: null,
      statuses: [],
      capabilities: {
        disposable: false,
        editable: false,
        rejectable: false
      },
      showComment: {
        id: null,
        label: null,
        open: false
      },
      historyComments: [],
      allHistory: [],
      showHistory: false,
      historySubmissions: [],
      departmentApproval: [],
      approvalOrderItems: []
    }
  },
  computed: {
    edit: {
      set(val) {
        this.$emit('update:disabled', val)
      },
      get() {
        return this.disabled
      }
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form?.active_version
    },
    stepMode() {
      let tempActiveVersion = null
      const selectedVersion = this.selectedVersion || this.activeVersion
      tempActiveVersion = this.form?.versions.find(
        version => version.id === selectedVersion
      )
      if (tempActiveVersion) {
        return tempActiveVersion?.stepMode
      } else {
        return false
      }
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    previewMode() {
      if (!this.$route.query.preview) return false

      return this.$route.query.preview === '1'
    },
    isApproval() {
      return !!this.$route.query.su_id && !this.$route.query.is_renewal
    },
    isRevise() {
      return !!this.$route.query.is_revise
    },
    isPreview() {
      return !!this.$route.query.is_preview
    },
    isRenewal() {
      return !!this.$route.query.is_renewal
    },
    idRepo() {
      return this.$route.query.repo_number
    },
    options() {
      let data = []
      if (this.statusCode === 'APPRD') {
        data = this.approverUsers
      }
      if (this.statusCode === 'DISPS') {
        data = this.dispositionUsers
      }
      if (this.statusCode === 'WAITN') {
        data = this.submitToUsers
      }
      if (this.statusCode === 'REJCT') {
        data = this.rejects
      }
      return data
    }
  },
  watch: {
    showComment: {
      handler(newVal) {
        if (newVal.open === true) {
          this.getHistoryComments()
        }
      },
      deep: true
    }
  },
  async created() {
    this.getStatuses()
    // this.refreshUsers()
    // if (this.isApproval && !this.isPreview) {
    //   this.getUsers()
    // }
    if (this.$route.query?.approve_order) {
      await this.getApproverOrder()
    }
    if (this.$route.query?.su_id) {
      await this.getHistorySubmissions()
      this.getAllHistory()
    }
    if (this.$route.query.ac_id) {
      await this.getOrderApproveOrderItems()
    }
    if (!this.isApproval) {
      this.getUsersByRoles()
    }
  },
  mounted() {
    this.getOptionsRejectType()
    this.getDataLabel()
  },
  methods: {
    async getDataLabel() {
      const filter = {
        _and: [
          { i_com_code: { _eq: this.$auth.user.i_com_code } },
          { instansi: { _eq: this.$auth.user.instansi } }
        ]
      }
      const param = {
        fields: ['*'],
        filter: JSON.stringify(filter)
      }
      const res = await this.$axios.get(
        `/items/dept_publisher_label_per_company?fields=*&filter=${JSON.stringify(
          filter
        )}`,
        param
      )
      console.log('res.data', res.data.data)
      if (res.data.data.length) {
        this.dhLabel = res.data.data[0].label_job_name_dh_bpo
        this.ghLabel = res.data.data[0].label_job_name_gh_bpo
        this.managerLabel = res.data.data[0].label_job_name_manager_bpo
        this.dhSismanLabel = res.data.data[0].label_dh
        this.ghSismanLabel = res.data.data[0].label_gh
        this.managerDHLabel = res.data.data[0].label_dh_or_gh_bpo
      }
      if (
        this.$auth.user.instansi === 'PLTP' ||
        this.$auth.user.instansi === 'PLMT' ||
        this.$auth.user.instansi === 'PLJM'
      ) {
        this.dhLabel = 'Vice President'
        this.ghLabel = 'Senior Vice President'
        this.managerLabel = 'Manager'
        this.dhSismanLabel = 'Vice President Penyusunan SPO'
        this.ghSismanLabel = 'Senior Vice President Sistem Manajemen'
        this.managerDHLabel = 'Manager / Vice President'
      }
      if (this.$auth.user.instansi === 'PLSL') {
        this.dhLabel = 'Vice President'
        this.ghLabel = 'Senior Vice President'
        this.managerLabel = 'Manager'
        this.dhSismanLabel = 'VP Sistem Manajemen dan K3L'
        this.ghSismanLabel = 'SVP Perencanaan Strategis dan Transformasi'
        this.managerDHLabel = 'Manager / Vice President'
      }
    },
    getDeptDispose() {
      this.departmentApproval = JSON.parse(
        localStorage.getItem('department')
          ? localStorage.getItem('department')
          : []
      )
    },
    setDataApprover(data) {
      // console.log('Data Approver terpilih', data)
      if (data) {
        this.approver = {
          text: data.full_name,
          full_name: data.full_name,
          is_active: true,
          name_with_job_department: data.full_name,
          id: data.id
        }
        this.additionalBody.approver = data.id
        this.setApprover()
      }
    },
    setDataOptionsApprover(data) {
      // console.log('Data Approver options', data)
      this.approverUsers = data.map(val => {
        val.text = val.full_name
        val.is_active = true
        val.name_with_job_department = val.full_name
        return val
      })
    },
    onSearchUser(userInput) {
      // console.log(userInput)
      this.refreshUsers(userInput)
    },
    async refreshUsers(user) {
      let filter
      if (user) {
        filter = {
          _or: [
            { email: { _icontains: user } },
            { first_name: { _icontains: user } },
            { last_name: { _icontains: user } },
            { full_name: { _icontains: user } }
          ]
        }
      }
      // console.log(filter)

      const params = {
        fields: ['*,profile.*', 'department.*', 'job.*', 'level.*'],
        filter: JSON.stringify(filter),
        limit: -1
      }
      await this.getUserReviewer(params)
    },
    async getUserReviewer(params) {
      // console.log(params)
      await this.$axios.get('/users' + this.formatParams(params)).then(res => {
        // console.log(res)
        this.approverUsers = res.data.data.map(val => {
          val.text = val.full_name
            ? val.full_name
            : val.first_name +
              ' ' +
              val.last_name +
              ' - ' +
              (val.i_job_name ? val.i_job_name : 'staff')
          val.is_active = this.getStatus(val.status)
          val.name_with_job_department = val.full_name
          // val.first_name && val.last_name
          //   ? val.first_name +
          //     ' ' +
          //     val.last_name +
          //     ' - ' +
          //     val.job?.name +
          //     ' - ' +
          //     val.department?.name
          //   : val.profile?.full_name +
          //     ' - ' +
          //     val.job?.name +
          //     ' - ' +
          //     val.department?.name
          return val
        })
        // console.log(this.approverUsers)
      })
    },
    formatParams(params) {
      let query = ''
      if (isObject(params)) {
        query += '?'
        let q = []
        for (const param in params) {
          if (params[param] || params[param] === 0) {
            q.push(`${param}=${params[param]}`)
          }
        }
        q = q.join('&')
        query += q
      } else if (isString(params)) {
        query += '?' + params
      }
      return query
    },
    getStatus(status) {
      if (status === 'active') {
        return true
      } else {
        return false
      }
    },
    doUpload() {
      this.isSignatureAvailable = false
      // console.log(this.signature)
      this.doUploadFile(
        this.signature,
        process.env.API_URL + 'files',
        true
      ).then(res => {
        this.isLoading.photo = false
        // console.log(res)
        if (res) {
          this.signatureId = res.data.data.id
          // console.log(res.data.data.id)
        }
      })
    },
    onSubmit() {
      // console.log('masuk submit')
      this.$refs.formRender
        .validationStep()
        .then(res => {
          // console.log('masuk valid submit', res)
          // window.parent.postMessage(
          //   {
          //     // func: 'receiveMessage',
          //     message: res
          //   },
          //   '*'
          // )
        })
        .catch(error => {
          console.error(error)
        })
    },
    setApprover() {
      this.additionalBody.approver = this.approver.id
      const filter = {
        _and: [
          { validity_period: { _gt: new Date().toISOString() } },
          { actor: { _eq: this.approver.id } }
        ]
      }
      this.$axios
        .get(
          'items/acting_substitute?sort=-created_at&fields=*,substitute_actor.*&filter=' +
            JSON.stringify(filter)
        )
        .then(resp => {
          // console.log(resp.data.data)
          if (resp.data.data.length) {
            this.toast('success', 'Atasan Terkait Digantikan oleh PLT')
            this.approverUsers = resp.data.data.map(val => {
              val.text = val.substitute_actor.full_name
                ? val.substitute_actor.full_name
                : val.substitute_actor.first_name +
                  ' ' +
                  val.substitute_actor.last_name +
                  ' - ' +
                  (val.substitute_actor.i_job_name
                    ? val.substitute_actor.i_job_name
                    : 'staff')
              val.substitute_actor.is_active = this.getStatus(
                val.substitute_actor.status
              )
              val.substitute_actor.name_with_job_department =
                val.substitute_actor.full_name
              val.id = val.substitute_actor.id
              val.full_name = val.substitute_actor.full_name
              // val.first_name && val.last_name
              //   ? val.first_name +
              //     ' ' +
              //     val.last_name +
              //     ' - ' +
              //     val.job?.name +
              //     ' - ' +
              //     val.department?.name
              //   : val.profile?.full_name +
              //     ' - ' +
              //     val.job?.name +
              //     ' - ' +
              //     val.department?.name
              return val
            })
            this.replacedApprover = this.approver
            this.additionalBody.replacedApprover = this.replacedApprover.id
            this.isPLT = true
            this.approver = this.approverUsers[0]
            this.additionalBody.approver = this.approverUsers[0].id

            // console.log('this.additionalBody', this.additionalBody)
            // console.log('this.approverUsers[0].id', this.approverUsers[0].id)
            // console.log('this.approverUsers', this.approverUsers)
            // console.log('this.approver', this.approver)
          } else {
            this.additionalBody.approver = this.approver.id
          }
        })
    },
    async setRejectType() {
      // this.additionalBody.rejectType = this.rejectType
      await this.optionsRejectType.forEach(element => {
        if (element.id === this.rejectType) {
          this.rejectTypeName = element.description
          this.additionalBody.rejectType = this.rejectType
        }
      })
    },
    setReplacedApprover() {
      if (this.isPLT) {
        this.additionalBody.replacedApprover = this.replacedApprover
      }
    },
    clickIsReplaced() {
      if (this.isPLT) {
        this.additionalBody.replacedApprover = this.replacedApprover
      } else {
        this.replacedApprover = null
        this.additionalBody.replacedApprover = this.replacedApprover
      }
    },
    setStatus(statusCode) {
      this.statusCode =
        this.isLastOrder && statusCode === 'APPRD' ? 'COMPL' : statusCode
      const status = {
        id: this.statuses.find(v => v.code === this.statusCode)?.id,
        code: this.statusCode
      }

      // if (this.statusCode === 'WAITN') {
      //   this.titleToSubmit = 'Pemeriksa:'
      // }

      this.additionalBody.status = status
      // this.approver = null
    },
    modalTitle() {
      if (this.statusCode === 'APPRD' || this.statusCode === 'COMPL') {
        return 'Approve to'
      }
      if (this.statusCode === 'DISPS') {
        return 'Send to'
      }
      if (this.statusCode === 'WAITN') {
        return 'Submit to'
      }
      if (this.statusCode === 'REJCT') {
        return 'Reject to'
      }
    },
    getUsers() {
      this.$axios
        .get(
          `/workflows/approve-orders/${this.$route.query.approve_order}/approvers`
        )
        .then(({ data: { data } }) => {
          this.dispositionUsers = data.disposition_options.map(v => {
            v.text = `${v.first_name} ${v.last_name}`
            return v
          })
          this.approverUsers = data.approver_options.map(v => {
            v.text = `${v.first_name} ${v.last_name}`
            return v
          })
        })
    },
    handleSubmitSignature() {
      this.isLoading.submit = true
      this.$axios
        .post('/items/user_signatures', { image: this.signatureId })
        .then(res => {
          // console.log(res)
          this.toast('success', 'Berhasil Upload Tandatangan')
          this.isLoading.submit = false
          this.getSignature()
        })
    },
    // getDepartmentApproval() {
    //   const data = localStorage.getItem('department')
    //   this.departmentApproval = JSON.parse(data)
    // },
    getRejectUser() {
      if (this.statusCode === 'REJCT') {
        // console.log('history', this.historySubmissions)
        this.approver = this.historySubmissions[0].created_by
        this.setApprover()
      }
    },
    async getApproverOrder() {
      await this.getDataLabel()
      const fields = [
        '*',
        'approve_to.*',
        'approve_to.approve_capability.*',
        'approve_to.approve_capability.*',
        'approve_to.roles.*',
        'assign_to.*',
        'assign_to.approve_capability.*',
        'rejects.reject_to.*',
        'rejects.type.id',
        'rejects.type.name',
        'rejects.approve_order'
      ]
      const params = {
        fields
      }
      await this.$axios
        .get(
          `/items/approve_orders/${this.$route.query.approve_order}?sort=created_at`,
          {
            params
          }
        )
        .then(({ data: { data } }) => {
          // console.log('approver', data)
          console.log('this.titleToSubmit', !this.titleToSubmit)
          this.titleToSubmit = data?.approve_to?.name
          if (
            this.titleToSubmit ===
              'Ditinjau Oleh Departemen Head Sistem Manajemen Mutu' &&
            (this.$auth.user.instansi === 'PLTP' ||
              this.$auth.user.instansi === 'PLSL' ||
              this.$auth.user.instansi === 'PLMT' ||
              this.$auth.user.instansi === 'PLJM')
          ) {
            this.titleToSubmit =
              'Ditinjau Oleh Vice President Penyusunan Standar Prosedur Operasional '
          }
          if (
            this.titleToSubmit === 'Ditinjau Group Head Sisman' &&
            (this.$auth.user.instansi === 'PLTP' ||
              this.$auth.user.instansi === 'PLSL' ||
              this.$auth.user.instansi === 'PLMT' ||
              this.$auth.user.instansi === 'PLJM')
          ) {
            this.titleToSubmit =
              'Ditinjau Oleh Senior Vice President Sistem Manajemen dan HSSE '
          }
          if (!this.titleToSubmit) {
            this.titleToSubmitLabel = `Ditinjau Oleh ${this.managerDHLabel}`
          }
          if (this.titleToSubmit === 'Diperiksa Oleh Manager / DeptHead') {
            this.titleToSubmitLabel = `Ditinjau Oleh ${this.managerDHLabel}`
          }
          if (this.titleToSubmit === 'Diperiksa Oleh Group Head') {
            this.titleToSubmitLabel = `Ditinjau Oleh ${this.ghLabel}`
          }
          if (
            this.titleToSubmit ===
            'Ditinjau Oleh Departemen Head Sistem Manajemen Mutu'
          ) {
            this.titleToSubmitLabel = `Ditinjau Oleh ${this.dhSismanLabel}`
          }
          if (this.titleToSubmit === 'Ditinjau Group Head Sisman') {
            this.titleToSubmitLabel = `Ditinjau Oleh ${this.ghSismanLabel} `
          }
          localStorage.setItem('stepName', data?.approve_to?.name)
          if (this.isApproval) {
            this.isLastOrder = !data.approve_to
            this.capabilities.disposable =
              data.assign_to.approve_capability?.disposable
            this.capabilities.editable =
              data.assign_to.approve_capability?.editable
            this.capabilities.rejectable =
              data.assign_to.approve_capability?.rejectable
            data.rejects.forEach(v => {
              this.rejects.push({
                id: v.type?.id,
                text: `${v.reject_to?.name} ${v.type?.name}`
              })
            })
          }
          const roles = {}
          if (data.approve_to && data.approve_to.roles.length > 0) {
            data.approve_to.roles.forEach((v, i) => {
              roles[v.roles_id] = true
            })
          }
          this.roles = roles
        })
    },
    getUsersByRoles() {
      const arrRoles = []
      for (const id in this.roles) {
        arrRoles.push(parseInt(id))
      }
      const fields = [
        '*',
        'user.first_name',
        'user.last_name',
        'user.email',
        'user.id'
      ]
      const filter = {
        _and: [
          {
            role: {
              _in: arrRoles
            }
          }
        ]
      }
      const params = { fields, filter }
      if (arrRoles.length > 0) {
        this.$axios
          .get('/items/Privileges', { params })
          .then(({ data: { data } }) => {
            data.forEach(v => {
              if (v.user) {
                this.submitToUsers.push({
                  id: v.user.id,
                  text: `${v.user.first_name} ${v.user.last_name}`
                })
              }
            })
          })
      }
    },
    async getStatuses() {
      const {
        data: { data }
      } = await this.$axios.get('/items/statuses')
      this.statuses = data
    },
    async getOptionsRejectType() {
      const {
        data: { data }
      } = await this.$axios.get('/items/form_reject_types')
      this.optionsRejectType = data
      this.optionsRejectType.forEach(element => {
        if (element.code === 'RVISI') {
          this.rejectType = element.id
          this.additionalBody.rejectType = element.id
        }
      })
    },
    validationForm(bvModalEvent) {
      return new Promise((resolve, reject) => {
        bvModalEvent.preventDefault()
        this.$refs.formRules.validate().then(success => {
          if (success) {
            resolve(true)
            if (this.statusCode === 'COMPL') {
              this.onSubmit()
            } else {
              this.dialog.verification = true
            }
            this.dialog.approve = false
          } else {
            // eslint-disable-next-line prefer-promise-reject-errors
            reject()
          }
        })
      })
    },
    validationSubmitForm(bvModalEvent) {
      this.disabledSubmit = true
      return new Promise((resolve, reject) => {
        bvModalEvent.preventDefault()
        // console.log('masuk')
        this.$refs.formRules.validate().then(success => {
          // console.log('validate')
          if (success) {
            resolve(true)
            // console.log('validate kirim')
            this.onSubmit()
            this.dialog.approve = false
          } else {
            // eslint-disable-next-line prefer-promise-reject-errors
            reject()
          }
        })
      })
    },
    getHistoryComments() {
      const fields = [
        '*',
        'created_by',
        'created_by.first_name',
        'created_by.last_name',
        'created_by.user_role.name',
        'created_by.avatar.id',
        'created_by.job.code',
        'created_by.job.name',
        'created_by.full_name'
      ]
      const filter = {
        _and: [
          {
            form_field: {
              _eq: this.showComment.id
            }
          },
          {
            submission: {
              _eq: this.$route.query.su_id
            }
          }
        ]
      }
      const sort = '-created_at'
      const params = { fields, filter, sort }
      this.$axios
        .get('/items/form_comment_logs', { params })
        .then(({ data: { data } }) => {
          this.historyComments = data
        })
    },
    getAllHistory() {
      this.$axios
        .get(`/comments/submissions/${this.$route.query.su_id}/status`)
        .then(({ data: { data } }) => {
          this.allHistory = data
        })
    },
    getHistorySubmissions() {
      this.historySubmissions = []
      // const fields = [
      //   'created_at',
      //   'created_by.*',
      //   'status.code',
      //   'status.name',
      //   'status.description',
      //   'created_by.avatar.id',
      //   'approve_order.assign_to.*',
      //   'id'
      // ]
      // const filter = {
      //   _and: [
      //     {
      //       submission: {
      //         _eq: this.$route.query.su_id
      //       }
      //     }
      //   ]
      // }
      // const sort = '-created_at'
      // const params = { fields, filter, sort }
      // this.$axios
      //   .get('/items/form_logs', { params })
      //   .then(({ data: { data } }) => {
      //     this.historySubmissions = data
      //     localStorage.setItem('history', JSON.stringify(data))
      //   })
      // /workflows/submissions/{submission_id}/history
      this.$axios
        .get(`/workflows/submissions/${this.$route.query.su_id}/history`)
        .then(({ data: { data } }) => {
          this.historySubmissions = data
          // console.log('this.historySubmissions', this.historySubmissions)
          localStorage.setItem('history', JSON.stringify(data))
        })
    },
    getOrderApproveOrderItems() {
      const fields = ['id', 'assign_to.*', 'approve_to.*']
      const filter = {
        _and: [
          {
            activity: {
              _eq: this.$route.query.ac_id
            }
          }
        ]
      }
      const sort = 'created_at'
      const params = { fields, filter, sort }
      this.$axios
        .get('/items/approve_orders', { params })
        .then(({ data: { data } }) => {
          data.forEach(element => {
            this.approvalOrderItems.push({
              id: element.id,
              name: element.assign_to.name
            })
            localStorage.setItem(
              'approvalOrderItems',
              JSON.stringify(this.approvalOrderItems)
            )
          })
        })
    }
  }
}
</script>

<style lang="scss">
#draft-button {
  &::after {
    content: '';
  }
}
#signature {
  border: double 3px transparent;
  border-radius: 5px;
  background-image: linear-gradient(white, white),
    radial-gradient(circle at top left, #4bc5e8, #9f6274);
  background-origin: border-box;
  background-clip: content-box, border-box;
}

.container {
  width: '100%';
  padding: 8px 16px;
}

.buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 8px;
}
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
