<template>
  <b-card>
    <div class="d-flex justify-content-between mb-2">
      <!-- <div class="h4 font-weight-bolder text-uppercase">{{ label }}</div> -->
      <div></div>
      <feather-icon
        icon="XIcon"
        class="mr-50 c"
        style="cursor: pointer;"
        @click="$emit('close-history')"
      />
    </div>

    <div
      v-if="historySubmissions.length > 0"
      class="h4 font-weight-bolder my-2"
    >
      History
    </div>

    <b-row align-h="end">
      <!-- <b-button variant="outline-primary" @click="downloadData">
        <span class="mdi mdi-cloud-download-outline" />
        Download Data
      </b-button> -->
      <b-dropdown class="mx-1" right variant="outline-primary" text="Download">
        <b-dropdown-item @click="downloadData">
          <b-button variant="link">
            <span v-if="!loadingDownload">
              <span class="mdi mdi-cloud-download-outline" />
              Download PDF
            </span>
            <span v-if="loadingDownload">
              <b-spinner small type="grow" />
              Loading...
            </span>
          </b-button>
        </b-dropdown-item>
        <b-dropdown-item>
          <JsonExcel
            class="btn"
            :fetch="formatData"
            :fields="json_fields"
            :before-generate="startDownload"
            :before-finish="finishDownload"
          >
            <span v-if="!loadingDownload" class="text-primary">
              <span class="mdi mdi-file-excel " />
              Download Excel
            </span>
            <span v-if="loadingDownload">
              <b-spinner small type="grow" />
              Loading...
            </span>
          </JsonExcel>
        </b-dropdown-item>
      </b-dropdown>
      <!-- <b-button
        v-if="isSisman"
        variant="success"
        @click="isChangePath = !isChangePath"
      >
        Perbaiki data approval
      </b-button>
      <b-button
        v-if="isSisman"
        class="ml-1"
        variant="warning"
        @click="dialog.verificationRollback = !dialog.verificationRollback"
      >
        Rollback satu approval
      </b-button> -->
    </b-row>
    <br />
    <h5><strong> Approval Saat Ini</strong></h5>
    <p>
      {{ currentApproval ? currentApproval.officer.full_name : '' }}
      <br />
      <label v-if="isChangePath">Pindah User :</label>
      <v-select
        v-if="isChangePath"
        v-model="approver"
        label="text"
        :options="approverUsers"
        :placeholder="'Pilih user'"
        @search="onSearchUser"
      ></v-select>
      <span
        ><strong class="text-muted">{{
          currentApproval ? currentApproval.form_actor.name : ''
        }}</strong></span
      >
      <br />
    </p>
    <b-button
      v-if="isChangePath"
      variant="primary"
      @click="updateLastAssessor()"
    >
      Ubah
    </b-button>
    <br />
    <br />
    <br />
    <app-timeline v-for="(val, key) in historySubmissions" :key="key">
      <!-- 12 INVOICES HAVE BEEN PAID -->
      <app-timeline-item :variant="variant(key)">
        <div
          class="d-flex flex-sm-row flex-column flex-wrap justify-content-between mb-1 mb-sm-0"
        >
          <h6 class="font-weight-bolder">
            {{ createdAt(val.created_at) }}
          </h6>
        </div>
        <p class="font-italic">
          {{ val.status_name && val.status_name }}
          <br />
          <label v-if="isChangePath">Pindah Type Approve :</label>
          <v-select
            v-if="isChangePath"
            v-model="val.approveType"
            label="name"
            :options="approverTypeOptions"
            :placeholder="'Pilih type approve'"
          ></v-select>
          <br />
        </p>
        <b-media>
          <template #aside>
            <b-avatar />
          </template>
          <h6 class="font-weight-bolder">
            {{ val.full_name }}
            <br />
            <label v-if="isChangePath">Pindah User :</label>
            <v-select
              v-if="isChangePath"
              v-model="val.approver"
              label="text"
              :options="approverUsers"
              :placeholder="'Pilih user'"
              @search="onSearchUser"
            ></v-select>
          </h6>
          <p class="text-muted">
            <!-- {{ val.created_by.job && val.created_by.job.name }} -->
            <strong class="text-muted">
              {{
                val.assign_to_name
                  ? val.assign_to_name
                  : 'Melakukan Publish Dokumen'
              }}
            </strong>
            <br />
            <label v-if="isChangePath">Pindah Type Approval :</label>
            <v-select
              v-if="isChangePath"
              v-model="val.selectedApproval"
              placeholder="Pilih approval"
              label="name"
              :reduce="option => option.id"
              :options="approvalOrderItems"
            ></v-select>
          </p>
          <b-button
            v-if="isChangePath"
            variant="primary"
            @click="updatePathApproval(val)"
          >
            Ubah
          </b-button>
          <br />
          <br />
        </b-media>
      </app-timeline-item>
    </app-timeline>
    <b-modal
      v-model="dialog.verification"
      title="Verifikasi Pengiriman Data"
      ok-title="Send"
      :header-class="`bg-warning`"
      no-close-on-backdrop
      @ok="validationSubmitForm"
    >
      <b-container class="text-center" fluid>
        <validation-observer ref="formRules" tag="form">
          <b-row>
            <b-col>
              <span>
                Apakah anda yakin ingin mengganti approval?
              </span>
            </b-col>
          </b-row>
        </validation-observer>
      </b-container>
    </b-modal>
    <b-modal
      v-model="dialog.verificationRollback"
      title="Verifikasi Rollback"
      ok-title="Send"
      :header-class="`bg-warning`"
      no-close-on-backdrop
      @ok="validationRollbackApproval"
    >
      <b-container class="text-center" fluid>
        <validation-observer ref="formRules" tag="form">
          <b-row>
            <b-col>
              <span>
                Apakah anda yakin ingin rollback approval?
                <br />
                <strong>
                  Aksi ini akan meng urungkan satu approval terakhir dan tidak
                  bisa dikembalikan</strong
                >
              </span>
            </b-col>
          </b-row>
        </validation-observer>
      </b-container>
    </b-modal>
  </b-card>
</template>

<script>
import vSelect from 'vue-select'
import jsPDF from 'jspdf'
import JsonExcel from 'vue-json-excel'
import { mapGetters } from 'vuex'
import { BAvatar, BMedia, VBToggle, VBTooltip } from 'bootstrap-vue'
import Ripple from 'vue-ripple-directive'
import { format, subHours } from 'date-fns'
import AppTimeline from '~/components/form-builder/components/app-timeline/AppTimeline.vue'
import AppTimelineItem from '~/components/form-builder/components/app-timeline/AppTimelineItem.vue'
import { codeCustomContent } from '~/components/vuexy/timeline/code'
import utils from '~/mixins/utils'

export default {
  components: {
    AppTimeline,
    AppTimelineItem,
    BMedia,
    BAvatar,
    JsonExcel,
    vSelect
  },
  directives: { 'b-toggle': VBToggle, 'b-tooltip': VBTooltip, Ripple },
  mixins: [utils],
  props: {
    label: {
      type: String,
      default: ''
    },
    historySubmissions: {
      type: Array,
      default: () => []
    },
    approvalOrderItems: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      approver: null,
      currentApproval: null,
      isRollbackPath: false,
      isChangePath: false,
      json_fields: {
        Tanggal: 'Tanggal',
        Approver: 'Approver',
        Status: 'Status'
      },
      dialog: {
        verification: false,
        verificationRollback: false
      },
      dataChangeApproval: null,
      selectedForms: null,
      loadingDownload: false,
      dataTable: [],
      format,
      subHours,
      codeCustomContent,
      comment: null,
      loading: {
        comment: false,
        solved: false
      },
      activeId: null,
      approverUsers: [],
      approverTypeOptions: [],
      variants: ['success', 'info', 'warning', 'primary', 'danger', 'secondary']
    }
  },
  computed: {
    ...mapGetters(['user']),
    isSisman() {
      return this.$auth.user.privileges.find(
        o =>
          o.role.name === 'StaffSisman' ||
          o.role.name === 'DeptHeadSisman' ||
          o.role.name === 'StaffSismanRegional' ||
          o.role.name === 'Super Admin' ||
          o.role.name === 'DeptHeadSismanRegional'
      )
    }
  },
  mounted() {
    this.getStatusesType()
  },
  methods: {
    updateLastAssessor() {
      if (this.approver) {
        // console.log('currentApproval', this.currentApproval, {
        //   officer: this.approver.id
        // })
        this.$axios
          .patch(`/items/form_assesors/${this.currentApproval.id}`, {
            officer: this.approver.id
          })
          .then(ress => {
            // console.log(ress)
            this.$emit('get-all-history')
            this.toast('success', 'Berhasil Mengganti Approval')
          })
          .catch(err => {
            console.log(err)
            this.toast('error', 'Gagal Mengganti Approval')
          })
      } else {
        this.toast('warning', 'isi user terlebih dahulu!')
      }
    },
    validationRollbackApproval() {
      this.$axios
        .put(
          `/workflows/submissions/${this.$route.query.su_id}/reject-roleback`
        )
        .then(ress => {
          // console.log(ress)
          this.$emit('get-all-history')
          this.toast('success', 'Berhasil Merollback Path Approval')
        })
        .catch(err => {
          console.log(err)
          this.toast('error', 'Gagal Merollback Path Approval')
        })
    },
    validationSubmitForm() {
      // console.log('this.dataChangeApproval', this.dataChangeApproval)
      this.$axios
        .put(
          `/workflows/submissions/${this.$route.query.su_id}/assesor-replace`,
          this.dataChangeApproval
        )
        .then(ress => {
          // console.log(ress)
          this.$emit('get-all-history')
          this.toast('success', 'Berhasil Mengganti Path Approval')
        })
        .catch(err => {
          console.log(err)
          this.toast('error', 'Gagal Mengganti Path Approval')
        })
    },
    updatePathApproval(val) {
      // console.log('path approve', val)
      this.dialog.verification = true
      this.dataChangeApproval = {
        officer_replacer_id: val.approver.id,
        form_logs_id: val.log_id,
        approve_order_id: val.selectedApproval,
        status: val.approveType.code
      }
      // console.log('this.dataChangeApproval', this.dataChangeApproval)
      // this.$axios.put(
      //   `/workflows/submissions/${this.$route.query.su_id}/assesor-replace`,
      //   {
      //     officer_replacer_id: 'string',
      //     form_logs_id: 'string',
      //     approve_order_id: 'string'
      //   }
      // )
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
        localStorage.setItem('users', this.approverUsers)
        // console.log(this.approverUsers)
      })
    },
    async getStatusesType() {
      const filter = {
        _and: [
          { category: { _icontains: 'FORM' } },
          {
            _or: [
              { code: { _icontains: 'APPRD' } },
              { code: { _icontains: 'DISPS' } }
            ]
          }
        ]
      }
      // console.log(filter)

      const params = {
        fields: ['*'],
        filter: JSON.stringify(filter),
        limit: -1
      }
      await this.$axios
        .get('items/statuses' + this.formatParams(params))
        .then(res => {
          // console.log(res)
          this.approverTypeOptions = res.data.data
          // console.log(this.approverTypeOptions)
        })
      await this.$axios
        .get(
          `/items/form_assesors?fields=id,form_actor.*,officer.*&sort=-id&filter[submission][_eq]=${this.$route.query.su_id}`
        )
        .then(ress => {
          this.currentApproval = ress.data.data[0]
          // console.log('this.currentApproval', this.currentApproval)
        })
      await this.getFormLog()
    },
    getFormLog() {
      const fields = [
        'id',
        'next_order.assign_to.name',
        'next_order.approve_to.name',
        'status.name'
      ]
      const filter = {
        _and: [
          {
            submission: {
              _eq: this.$route.query.su_id
            }
          }
        ]
      }
      const sort = '-created_at'
      const params = { fields, filter, sort, limit: 1 }
      if (this.$route.query.su_id) {
        this.$axios
          .get('/items/form_logs', { params })
          .then(({ data: { data } }) => {
            // console.log('dataformlog', JSON.stringify(data))
          })
      }
    },
    formatData() {
      // console.log(this.dataTable)
      return this.dataTable
    },
    async startDownload() {
      this.loadingDownload = true
      await this.historySubmissions.forEach(elm => {
        // console.log('elm', elm)
        const body = {
          Tanggal: this.format(
            new Date(elm.created_at),
            '  dd/MM/yyyy HH:mm:ss'
          ),
          Approver: elm.full_name,
          // Jabatan: elm.created_by.job?.name,
          Status: elm.status_name
        }
        this.dataTable.push(body)
      })
      // console.log(this.dataTable)
    },
    finishDownload() {
      this.loadingDownload = false
    },
    downloadData() {
      // eslint-disable-next-line new-cap
      const doc = new jsPDF('p', 'mm', 'a4')
      doc.setFontSize(11)
      doc.text(this.label, 12, 10)
      doc.text(
        'Tanggal Download: ' + this.format(new Date(), '  dd/MM/yyyy HH:mm:ss'),
        12,
        20
      )
      let count = 1
      let height = 5
      this.historySubmissions.forEach((elm, idx) => {
        if (count === 8) {
          count = 1
          height = 1
          doc.addPage()
        }
        doc.text(
          `${idx + 1} - Tanggal: ${this.format(
            new Date(elm.created_at),
            '  dd/MM/yyyy HH:mm:ss'
          )} \n 
          Approver : ${elm.full_name} \n
          Status: ${elm.status_name}`,
          12,
          height + count * 35
        )

        count++
      })

      // doc.autoTable({
      //   margin: { top: 30 },
      //   body: dataTable
      // })
      doc.save(`History.pdf`)
    },
    validationForm(bvModalEvent) {
      return new Promise((resolve, reject) => {
        bvModalEvent.preventDefault()
        this.$refs.formRules.validate().then(success => {
          if (success) {
            resolve(true)
            this.confirmDialog()
          } else {
            // eslint-disable-next-line prefer-promise-reject-errors
            reject()
          }
        })
      })
    },
    confirmDialog() {
      this.$bvModal
        .msgBoxConfirm('Are you sure?', {
          cancelVariant: 'outline-secondary'
        })
        .then(value => {
          if (value) {
            this.onSubmit()
          }
        })
    },
    async onSubmit() {
      this.loading.comment = true
      const payload = [
        {
          created_by: this.user.id,
          created_at: Date.now(),
          submission: this.$route.query.su_id,
          form_field: this.fieldId,
          comment: this.comment
        }
      ]
      await this.postData('/items/form_comment_logs', payload)
        .then(res => {
          if (res.data.length > 0) {
            this.toast('success', 'Successfully add comment')
            this.$emit('get-history-comments')
            this.$emit('get-all-history')
          }
        })
        .catch(err => {
          console.log(err)
        })
      this.loading.comment = false
      this.comment = null
      this.$refs.formRules.reset()
    },
    avatar(avatar) {
      return `${process.env.API_URL}/assets/${avatar?.id}`
    },
    createdAt(date) {
      return this.format(new Date(date), '  dd/MM/yyyy HH:mm:ss')
    },
    variant(key) {
      if (key < this.variants.length) {
        return this.variants[key]
      } else {
        return this.variants[key % 6]
      }
    },
    async updateComment(id, solved) {
      this.activeId = id
      this.loading.solved = true
      await this.$axios
        .patch(`/items/form_comment_logs/${id}`, { solved: !solved })
        .then(({ data: { data } }) => {
          this.$emit('get-history-comments')
          this.$emit('get-all-history')
        })
      this.loading.solved = false
    }
  }
}
</script>
