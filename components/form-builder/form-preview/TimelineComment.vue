<template>
  <b-card>
    <div class="d-flex justify-content-between mb-2">
      <div class="h4 font-weight-bolder text-uppercase">{{ label }}</div>
      <feather-icon
        icon="XIcon"
        class="mr-50 c"
        style="cursor: pointer;"
        @click="$emit('close-comment')"
      />
    </div>
    <b-row v-if="!isRevise">
      <b-col cols="12">
        <b-media>
          <template #aside>
            <b-avatar :src="avatar(user.avatar)" />
          </template>
          <h6>{{ user.full_name }}</h6>
          <p class="text-muted">{{ user.department.name }}</p>
        </b-media>
        <validation-observer ref="formRules" tag="form">
          <b-row>
            <b-col cols="12">
              <b-form-group label="Catatan Revisi">
                <validation-provider
                  v-slot="{ errors }"
                  name="Reason"
                  rules="required"
                >
                  <b-form-textarea
                    v-model="comment"
                    placeholder="Enter reason"
                    rows="3"
                  ></b-form-textarea>
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </b-form-group>
            </b-col>
            <b-col cols="12" class="text-right">
              <b-button
                variant="primary"
                :disabled="loading.comment"
                @click="validationForm"
                >Submit</b-button
              >
            </b-col>
          </b-row>
        </validation-observer>
      </b-col>
    </b-row>

    <div v-if="historyComments.length > 0" class="h4 font-weight-bolder my-2">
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
    </b-row>
    <br />
    <app-timeline v-for="(val, key) in historyComments" :key="key">
      <!-- 12 INVOICES HAVE BEEN PAID -->
      <app-timeline-item :variant="variant(key)">
        <div
          class="d-flex flex-sm-row flex-column flex-wrap justify-content-between mb-1 mb-sm-0"
        >
          <h6 class="font-weight-bolder">
            {{ createdAt(val.created_at) }}
          </h6>
          <feather-icon
            :class="val.solved ? `btn-flat-success` : `text-muted`"
            size="20"
            icon="CheckCircleIcon"
          />
        </div>
        <b-media>
          <template #aside>
            <b-avatar :src="avatar(val.created_by.avatar)" />
          </template>
          <h6 class="font-weight-bolder">{{ val.created_by.full_name }}</h6>
          <p class="text-muted">{{ val.created_by.full_name.split('#')[1] }}</p>
        </b-media>
        <p class="font-italic">
          {{ val.comment }}
        </p>
        <b-button
          :variant="val.solved ? `flat-secondary` : `flat-primary`"
          class="mb-2"
          :disabled="loading.solved"
          @click="updateComment(val.id, val.solved)"
        >
          <template v-if="loading.solved && val.id === activeId">
            <b-spinner small type="grow" />
            Loading...
          </template>
          <template v-else>
            <span
              class="mdi"
              :class="val.solved ? `mdi-comment` : `mdi-comment-check-outline`"
            ></span>
            <span class="align-middle">{{
              val.solved ? 'Reopen' : 'Done'
            }}</span>
          </template>
        </b-button>
      </app-timeline-item>
    </app-timeline>
  </b-card>
</template>

<script>
import jsPDF from 'jspdf'
import JsonExcel from 'vue-json-excel'
import { mapGetters } from 'vuex'
import { BAvatar, BMedia, VBToggle, VBTooltip } from 'bootstrap-vue'
import Ripple from 'vue-ripple-directive'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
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
    ValidationProvider,
    ValidationObserver,
    JsonExcel
  },
  directives: { 'b-toggle': VBToggle, 'b-tooltip': VBTooltip, Ripple },
  mixins: [utils],
  props: {
    label: {
      type: String,
      default: ''
    },
    fieldId: {
      type: String,
      default: ''
    },
    historyComments: {
      type: Array,
      default: () => []
    },
    isRevise: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      json_fields: {
        Tanggal: 'Tanggal',
        Komentator: 'Komentator',
        Jabatan: 'Jabatan',
        Deskripsi: 'Deskripsi',
        Status: 'Status'
      },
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
      variants: ['success', 'info', 'warning', 'primary', 'danger', 'secondary']
    }
  },
  computed: {
    ...mapGetters(['user'])
  },
  methods: {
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
    formatData() {
      // console.log(this.dataTable)
      return this.dataTable
    },
    async startDownload() {
      this.loadingDownload = true
      await this.historyComments.forEach(elm => {
        const body = {
          Tanggal: this.format(
            new Date(elm.created_at),
            '  dd/MM/yyyy HH:mm:ss'
          ),
          Komentator: elm.created_by.full_name,
          Jabatan: elm.created_by.full_name.split('#')[1],
          Deskripsi: elm.comment,
          Status: elm.solved ? 'unsolved' : 'solved'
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
      let space = 40
      this.historyComments.forEach((elm, idx) => {
        if (count === 5) {
          count = 1
          height = 1
          space = 40
          doc.addPage()
        }
        doc.text(
          `${idx + 1} - Tanggal: ${this.format(
            new Date(elm.created_at),
            '  dd/MM/yyyy HH:mm:ss'
          )} Status ${elm.solved ? 'unsolved' : 'solved'} \n 
          Pemberi Komentar : ${elm.created_by.full_name} \n
          Jabatan : ${elm.created_by.full_name.split('#')[1]} \n 
          Deskripsi: ${elm.comment} \n`,
          12,
          height + count * space
        )
        space = 45
        count++
      })

      // doc.autoTable({
      //   margin: { top: 30 },
      //   body: dataTable
      // })
      doc.save(`${this.label}.pdf`)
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
