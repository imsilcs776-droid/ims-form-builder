<template>
  <div v-if="isGenerated">
    <div v-if="stepMode">
      <b-card>
        <b-row>
          <b-col cols="10">
            <h2 class="font-weight-bolder" v-text="formTitle" />
            <p class="text-subtitle-1 text-justify" v-text="formDescription" />
          </b-col>
          <b-col v-if="isHistory" cols="2" class="text-right">
            <b-button
              variant="outline-primary"
              size="sm"
              block
              @click="$emit('open-history')"
              >History</b-button
            >
          </b-col>
          <b-col v-if="!modeView" cols="2" class="text-right">
            <b-button
              variant="outline-success"
              size="sm"
              block
              @click="showPreviewDocument"
              >Preview Dokumen <span class="mdi mdi-arrow-right"></span
            ></b-button>
          </b-col>
          <b-col v-if="modeView" cols="2" class="text-right">
            <b-button
              variant="outline-success"
              size="sm"
              block
              @click="modeView = false"
            >
              <span class="mdi mdi-arrow-left"></span> Kembali ke mode
              form</b-button
            >
          </b-col>
          <br />
          <b-col v-if="isRevice" cols="12" class="text-right">
            <b-badge variant="success">{{ textRevice }}</b-badge>
          </b-col>
        </b-row>
        <span v-for="(attachment, idxFile) in attachments" :key="idxFile">
          <card-attachment class="mb-1" :attachment="attachment" />
        </span>
      </b-card>
      <div v-if="modeView">
        <word-editor
          v-if="businessId === '9'"
          v-model="values"
          :approver="approver"
        />
        <word-editor-ik
          v-if="businessId === '10'"
          v-model="values"
          :approver="approver"
        />
        <word-editor-form
          v-if="businessId === '11'"
          v-model="values"
          :approver="approver"
        />
        <b-card class="wizard-footer-right">
          <b-row align-h="end">
            <div
              v-if="
                (!isApproval && !isPreview) ||
                  (isApproval && capabilities.editable)
              "
              class="d-flex justify-content-end"
            >
              <b-button
                size="lg"
                class="mr-1"
                variant="secondary"
                @click="
                  setStatus('DRAFT')
                  confirmDialogDraft()
                "
              >
                Simpan Sebagai Draft
              </b-button>
            </div>
            <div
              v-if="isApproval && !isPreview"
              class="d-flex justify-content-end"
            >
              <div class="d-flex align-items-center">
                <b-form-checkbox
                  v-if="capabilities.editable || isRevise"
                  v-model="isEdit"
                  name="check-button"
                  switch
                  inline
                >
                  <span class="switch-icon-left">
                    <span class="mdi mdi-pencil-off" />
                  </span>
                  <span class="switch-icon-right">
                    <span class="mdi mdi-pencil" />
                  </span>
                </b-form-checkbox>
                <b-button
                  v-if="isRevise"
                  size="lg"
                  class="mr-1"
                  variant="info"
                  @click="
                    setStatus('RVSED')
                    $emit('open-dialog')
                  "
                >
                  Submit revise
                </b-button>
                <b-button
                  v-if="capabilities.disposable"
                  size="lg"
                  class="mr-1"
                  variant="warning"
                  @click="
                    setStatus('DISPS')
                    $emit('open-dialog')
                  "
                >
                  Disposition
                </b-button>
                <b-button
                  v-if="isShownDiposeDH"
                  size="lg"
                  class="mr-1"
                  variant="primary"
                  @click="
                    setStatus('DISPS')
                    $emit('open-dialog')
                  "
                >
                  {{ titleDisposeDHorManagerLabel }} Selanjutnya
                </b-button>
                <b-button
                  v-if="capabilities.rejectable"
                  size="lg"
                  class="mr-1"
                  variant="danger"
                  @click="
                    setStatus('REJCT')
                    $emit('open-dialog')
                  "
                >
                  Reject
                </b-button>
                <b-button
                  v-if="!isShownDiposeDH && !isRevise"
                  size="lg"
                  variant="success"
                  @click="
                    setStatus('APPRD')
                    $emit('open-dialog')
                  "
                >
                  Approve
                </b-button>
              </div>
            </div>
          </b-row>
        </b-card>
      </div>
      <form-wizard
        v-else
        ref="wizard"
        color="#2186D8"
        :title="null"
        :subtitle="null"
        layout="vertical"
        finish-button-text="Submit"
        back-button-text="Previous"
        class="wizard-vertical mb-3"
      >
        <tab-content
          v-for="(section, index) in sections"
          :key="index"
          :title="section.title"
        >
          <validation-observer :ref="`ref_${section.id}`" tag="form">
            <b-row>
              <b-col cols="12" class="mb-2">
                <h5 class="mb-0">
                  {{ section.title }}
                </h5>
                <small class="text-muted">
                  {{ section.description }}
                </small>
              </b-col>
              <b-col cols="12" class="mb-2">
                <span
                  v-for="(attachment, idxFileSection) in section.attachments"
                  :key="idxFileSection"
                >
                  <card-attachment class="mb-1" :attachment="attachment" />
                </span>
              </b-col>
              <b-col
                v-for="(field, fieldKey) in section.fields"
                :key="`field_${fieldKey}`"
                :md="field.properties.decorator.columns || 12"
                class="pb-1"
              >
                <template
                  v-if="!isFieldHide(field.id) || isNotQualified(field.id)"
                >
                  <validation-provider
                    v-slot="{ errors }"
                    :name="field.properties.decorator.label"
                    :rules="rules(field)"
                  >
                    <field-render
                      v-model="values[field.name].value"
                      v-bind="field"
                      :default-value="values[field.name].value"
                      :disabled="disabled"
                      :is-approval="isApproval"
                      :show-comment.sync="isShow"
                      :all-history="allHistory"
                    ></field-render>
                    <small class="text-danger">{{ errors[0] }}</small>
                  </validation-provider>
                </template>
              </b-col>
            </b-row>
          </validation-observer>
        </tab-content>
        <template slot="footer" slot-scope="props">
          <div class="wizard-footer-left">
            <wizard-button
              v-if="props.activeTabIndex > 0"
              :style="props.fillButtonStyle"
              @click.native="props.prevTab()"
              >Previous</wizard-button
            >
          </div>
          <div class="wizard-footer-right">
            <div class="d-flex">
              <div
                v-if="
                  (!isApproval && !isPreview) ||
                    (isApproval && capabilities.editable)
                "
                class="d-flex justify-content-end"
              >
                <b-button
                  size="lg"
                  class="mr-1"
                  variant="secondary"
                  @click="
                    setStatus('DRAFT')
                    confirmDialogDraft()
                  "
                >
                  Simpan Sebagai Draft
                </b-button>
              </div>
              <div
                v-if="isApproval && !isPreview"
                class="d-flex justify-content-end"
              >
                <div class="d-flex align-items-center">
                  <b-form-checkbox
                    v-if="capabilities.editable || isRevise"
                    v-model="isEdit"
                    name="check-button"
                    switch
                    inline
                  >
                    <span class="switch-icon-left">
                      <span class="mdi mdi-pencil-off" />
                    </span>
                    <span class="switch-icon-right">
                      <span class="mdi mdi-pencil" />
                    </span>
                  </b-form-checkbox>
                  <b-button
                    v-if="props.isLastStep && isRevise"
                    size="lg"
                    class="mr-1"
                    variant="info"
                    @click="
                      setStatus('RVSED')
                      $emit('open-dialog')
                    "
                  >
                    Submit revise
                  </b-button>
                  <b-button
                    v-if="capabilities.disposable && props.isLastStep"
                    size="lg"
                    class="mr-1"
                    variant="warning"
                    @click="
                      setStatus('DISPS')
                      $emit('open-dialog')
                    "
                  >
                    Disposition
                  </b-button>
                  <b-button
                    v-if="isShownDiposeDH && props.isLastStep"
                    size="lg"
                    class="mr-1"
                    variant="primary"
                    @click="
                      setStatus('DISPS')
                      $emit('open-dialog')
                    "
                  >
                    {{ titleDisposeDHorManage }} Selanjutnya
                  </b-button>
                  <b-button
                    v-if="capabilities.rejectable && props.isLastStep"
                    size="lg"
                    class="mr-1"
                    variant="danger"
                    @click="
                      setStatus('REJCT')
                      $emit('open-dialog')
                    "
                  >
                    Reject
                  </b-button>
                  <b-button
                    v-if="!isShownDiposeDH && props.isLastStep && !isRevise"
                    size="lg"
                    variant="success"
                    @click="
                      setStatus('APPRD')
                      $emit('open-dialog')
                    "
                  >
                    Approve
                  </b-button>
                </div>
              </div>
              <wizard-button
                v-if="!props.isLastStep"
                class="wizard-footer-right"
                :style="props.fillButtonStyle"
                @click.native="validationStep()"
              >
                Next
              </wizard-button>
              <wizard-button
                v-else-if="props.isLastStep && !isApproval"
                :style="props.fillButtonStyle"
                class="wizard-footer-right finish-button"
                :disabled="isPreview"
                @click.native="
                  $route.query.approve_order
                    ? (setStatus('WAITN'), $emit('open-dialog'))
                    : validationStep()
                "
              >
                {{ props.isLastStep ? 'Submit' : 'Next' }}
              </wizard-button>
            </div>
          </div>
        </template>
      </form-wizard>
    </div>
    <div v-else>
      <b-card>
        <b-row>
          <b-col cols="10">
            <h2 class="font-weight-bolder" v-text="formTitle" />
            <p class="text-subtitle-1 text-justify" v-text="formDescription" />
          </b-col>
          <b-col v-if="isHistory" cols="2" class="text-right">
            <b-button
              variant="outline-primary"
              size="sm"
              @click="$emit('open-history')"
              >History</b-button
            >
          </b-col>
        </b-row>
        <span v-for="(attachment, idxFile) in attachments" :key="idxFile">
          <card-attachment class="mb-1" :attachment="attachment" />
        </span>
      </b-card>
      <div>
        <validation-observer ref="formBasic" tag="form">
          <div
            v-for="(section, index) in sections"
            :key="index"
            class="mt-1 mb-1"
          >
            <b-card
              v-if="!isSectionHide(section.id) || isNotQualified(section.id)"
              class="section"
            >
              <b-row>
                <b-col cols="12">
                  <h2 class="font-weight-bolder">
                    {{ section.title }}
                  </h2>
                  <p class="text-subtitle-1 text-justify">
                    {{ section.description }}
                  </p>
                </b-col>
                <b-col cols="12" class="mb-2">
                  <span
                    v-for="(attachment, idxFileSection) in section.attachments"
                    :key="idxFileSection"
                  >
                    <card-attachment class="mb-1" :attachment="attachment" />
                  </span>
                </b-col>
              </b-row>
              <b-row>
                <b-col
                  v-for="field in section.fields"
                  :key="field.id"
                  :md="field.properties.decorator.columns || 12"
                  class="pr-1 pl-1 pb-1"
                >
                  <span
                    v-if="!isFieldHide(field.id) || isNotQualified(field.id)"
                  >
                    <validation-provider
                      v-slot="{ errors }"
                      :name="field.properties.decorator.label"
                      :rules="rules(field)"
                    >
                      <field-render
                        v-model="values[field.name].value"
                        v-bind="field"
                        :disabled="disabled"
                        :is-approval="isApproval"
                        :show-comment.sync="isShow"
                        :all-history="allHistory"
                        @add-collection="addCollection"
                      ></field-render>
                      <small class="text-danger">{{ errors[0] }}</small>
                    </validation-provider>
                  </span>
                </b-col>
              </b-row>
            </b-card>
          </div>
        </validation-observer>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { FormWizard, TabContent, WizardButton } from 'vue-form-wizard'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import WordEditor from './FieldWordEditor'
import WordEditorIk from './FieldWordEditorIk'
import WordEditorForm from './FieldWordEditorForm'
import 'vue-form-wizard/dist/vue-form-wizard.min.css'
export default {
  components: {
    FormWizard,
    TabContent,
    WizardButton,
    WordEditor,
    WordEditorIk,
    WordEditorForm,
    ValidationProvider,
    ValidationObserver
  },
  props: {
    config: {
      type: Object,
      default: () => {}
    },
    selectedVersion: {
      type: String,
      default: null
    },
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
    },
    additionalBody: {
      type: Object,
      default: () => {}
    },
    isApproval: {
      type: Boolean,
      default: false
    },
    isRevise: {
      type: Boolean,
      default: false
    },
    isPreview: {
      type: Boolean,
      default: false
    },
    idRepo: {
      type: String,
      default: null
    },
    capabilities: {
      type: Object,
      default: () => {
        return {
          disposable: false,
          editable: false,
          rejectable: false
        }
      }
    },
    isLastOrder: {
      type: Boolean,
      default: false
    },
    showComment: {
      type: Object,
      default: () => {}
    },
    allHistory: {
      type: Array,
      default: () => []
    },
    isRenewal: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isRevice: false,
      recomendationOption: [],
      recomendationApproval: null,
      textRevice: '',
      approver: {
        created_by: null,
        checked_by: null,
        approved_by: null,
        published_by: null
      },
      modeView: false,
      titleDisposeDHorManage: null,
      titleDisposeDHorManagerLabel: 'DH',
      isGenerated: false,
      values: {},
      tempFields: [],
      titleToSubmit: null,
      historySubmissionsCount: null,
      dhSismanLabel: '',
      ghSismanLabel: '',
      dhBpoLabel: '',
      ghBpoLabel: '',
      managerBpoLabel: ''
    }
  },
  computed: {
    isShow: {
      deep: true,
      set(val) {
        this.$emit('update:showComment', val)
      },
      get() {
        return this.showComment
      }
    },
    isShownDiposeDH() {
      return (
        this.titleDisposeDHorManage === 'DH' ||
        this.titleDisposeDHorManage === 'MANAGER'
      )
    },
    isCountDept() {
      const data = localStorage.getItem('department')
        ? JSON.parse(localStorage.getItem('department'))
        : []
      if (data.length === 1) {
        return 1
      } else {
        return data.length + 1
      }
    },
    isEdit: {
      set(val) {
        this.$emit('update:disabled', val)
      },
      get() {
        return this.disabled
      }
    },
    latestFormId() {
      return this.$store.getters['formEditor/formId']
    },
    routerData() {
      return this.$store.getters['router/routerData']
    },
    form() {
      return this.$store.state.formEditor.form
    },
    lastSubmissionNumber() {
      return this.$store.state.formEditor.lastSubmissionNumber
    },
    fields() {
      return this.$store.getters['formEditor/fields'].map(field => ({
        label: field.name,
        id: field.id,
        identifier: field.identifier,
        type: 'field'
      }))
    },
    formTitle() {
      return this.form?.title
    },
    formDescription() {
      return this.form?.description
    },
    conditions() {
      let tempActiveVersion = null
      const selectedVersion = this.selectedVersion || this.activeVersion
      tempActiveVersion = this.form?.versions.find(
        version => version.id === selectedVersion
      )
      if (tempActiveVersion) {
        return tempActiveVersion.conditions
      } else {
        return []
      }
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
    sections() {
      let tempActiveVersion = null
      const selectedVersion = this.selectedVersion || this.activeVersion
      tempActiveVersion = this.form?.versions.find(
        version => version.id === selectedVersion
      )
      if (tempActiveVersion) {
        return tempActiveVersion.sections
      } else {
        return []
      }
    },
    sectionConditions() {
      return this.conditions.filter(condition => condition.type === 'sections')
    },
    fieldConditions() {
      return this.conditions.filter(condition => condition.type === 'fields')
    },
    hiddenSections() {
      return this.sectionConditions.map(condition => condition.then.id)
    },
    hiddenFields() {
      return this.fieldConditions.map(condition => condition.then.id)
    },
    attachments() {
      const tempVersion = this.form.versions.find(version => {
        return version.id === this.activeVersion
      })
      if (tempVersion) {
        return tempVersion.attachments
      } else {
        return []
      }
    },
    businessId() {
      if (!this.$route.query.bu_id) return null
      return this.$route.query.bu_id
    },
    activityId() {
      if (!this.$route.query.ac_id) return null
      return this.$route.query.ac_id
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    isBulk() {
      const versionIndex = this.form.versions.findIndex(
        version => version.id === this.form.active_version
      )
      return this.form.versions[versionIndex].is_bulk
    },
    isHistory() {
      return !!this.$route.query.is_history
    },
    draftId() {
      if (!this.$route.query.draft_id) return null
      return this.$route.query.draft_id
    }
  },
  async created() {
    // save parameter to vuex
    this.setParameters(this.$route)

    if (this.draftId) {
      // get submission draft & autofill values
      await this.getSubmissionDraft(this.draftId)
    } else if (this.submissionId) {
      // get submission detail & autofill values
      await this.getSubmission(this.submissionId)
    } else if (this.formId) {
      // get form detail/config
      if (
        this.formId === '-1' ||
        this.formId === undefined ||
        Number(this.formId) === Number(this.latestFormId)
      ) {
        this.generateForm(this.form, null)
      } else {
        this.getConfig(this.formId)
        this.getLastSubmission(this.formId)
      }
    } else {
      this.generateForm(this.form, null)
    }
  },
  async mounted() {
    // await this.checkApprover()
    const fields = [
      'created_at',
      'created_by.first_name',
      'created_by.last_name',
      'created_by.job.name',
      'created_by.full_name',
      'status.code',
      'status.name',
      'status.description',
      'created_by.avatar.id'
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
    const params = { fields, filter, sort }
    if (this.$route.query.su_id) {
      await this.$axios
        .get('/items/form_logs', { params })
        .then(({ data: { data } }) => {
          this.historySubmissionsCount = data.length
        })
    }

    if (this.$route.query.approve_order) {
      await this.$axios
        .get(
          `/items/approve_orders/${this.$route.query.approve_order}?fields=approve_to.*&sort=created_at`
        )
        .then(({ data: { data } }) => {
          this.titleToSubmit = data?.approve_to?.name
        })
    }
    await this.$axios
      .get(`/workflows/approver-type?submission=${this.$route.query.su_id}`)
      .then(({ data }) => {
        console.log('cek approval', data.data)
        console.log(data.data.approver !== 'ORDER')
        this.checkApprover()
        if (data.data.approver !== 'ORDER') {
          this.titleDisposeDHorManage = data.data.approver
          if (this.titleDisposeDHorManage === 'DH') {
            this.titleDisposeDHorManagerLabel = this.dhBpoLabel
          } else if (this.titleDisposeDHorManage === 'MANAGER') {
            this.titleDisposeDHorManagerLabel = this.managerBpoLabel
          }
        }
        if (data.data.order === 1 || data.data.order === 5) {
          this.$axios.get(`/ims/recomendation-assesor/atasan`).then(ress => {
            console.log('hasil', ress)
            this.recomendationOption = ress.data.data
            this.recomendationApproval = ress.data.data[0]
            this.$emit('set-data-approver', ress.data.data[0])
            this.$emit('set-data-options-approver', ress.data.data)
          })
        } else if (data.data.order === 2 && this.isShownDiposeDH) {
          this.$axios
            .get(
              `/ims/recomendation-assesor/same-level/step2?submission_id=${this.$route.query.su_id}`
            )
            .then(ress => {
              console.log('hasil', ress)
              this.recomendationOption = ress.data.data
              this.recomendationApproval = ress.data.data[0]
              this.$emit('set-data-approver', ress.data.data[0])
              this.$emit('set-data-options-approver', ress.data.data)
            })
        } else if (data.data.order === 2 && !this.isShownDiposeDH) {
          this.$axios.get(`/ims/recomendation-assesor/atasan`).then(ress => {
            console.log('hasil', ress)
            this.recomendationOption = ress.data.data
            this.recomendationApproval = ress.data.data[0]
            this.$emit('set-data-approver', ress.data.data[0])
            this.$emit('set-data-options-approver', ress.data.data)
          })
        } else if (data.data.order === 3) {
          this.$axios.get(`/ims/recomendation-assesor/sisman`).then(ress => {
            console.log('hasil', ress)
            this.recomendationOption = ress.data.data
            this.recomendationApproval = ress.data.data[0]
            this.$emit('set-data-approver', ress.data.data[0])
            this.$emit('set-data-options-approver', ress.data.data)
          })
        } else if (data.data.order === 4) {
          this.$axios.get(`/ims/recomendation-assesor/sisman`).then(ress => {
            console.log('hasil', ress)
            this.recomendationOption = ress.data.data
            this.recomendationApproval = ress.data.data[0]
            this.$emit('set-data-approver', ress.data.data[0])
            this.$emit('set-data-options-approver', ress.data.data)
          })
        }
        // console.log('this.titleDisposeDHorManage', this.titleDisposeDHorManage)
      })
  },
  methods: {
    ...mapActions('router', ['setParameters']),
    rules(field) {
      return field.properties?.validator?.required ? 'required' : ''
    },
    checkApprover() {
      // console.log(
      //   'this.values.penomoran_dokumen.value',
      //   this.values.penomoran_dokumen.value
      // )
      // if (this.values.penomoran_dokumen.value?.applicableFor?.id) {
      //   this.$axios
      //     .get(
      //       `/items/dept_publisher_label_per_company?filter[area_numbering_applies][_eq]=${this.values.penomoran_dokumen.value?.applicableFor?.id}`
      //     )
      //     .then(ress => {
      //       if (ress.data.data.length) {
      //         this.dhSismanLabel = ress.data.data[0].label_dh
      //         this.ghSismanLabel = ress.data.data[0].label_gh
      //         this.dhBpoLabel = ress.data.data[0].label_job_name_dh_bpo
      //         this.ghBpoLabel = ress.data.data[0].label_job_name_gh_bpo
      //         this.managerBpoLabel =
      //           ress.data.data[0].label_job_name_manager_bpo
      //       }
      //     })
      // } else {
      this.$axios
        .get(
          `/items/dept_publisher_label_per_company?filter[i_com_code][_eq]=${this.$auth.user.i_com_code}&filter[instansi][_eq]=${this.$auth.user.instansi}`
        )
        .then(ress => {
          if (ress.data.data.length) {
            this.dhSismanLabel = ress.data.data[0].label_dh
            this.ghSismanLabel = ress.data.data[0].label_gh
            this.dhBpoLabel = ress.data.data[0].label_job_name_dh_bpo
            this.ghBpoLabel = ress.data.data[0].label_job_name_gh_bpo
            this.managerBpoLabel = ress.data.data[0].label_job_name_manager_bpo
          } else {
            this.$axios
              .get(
                `/items/dept_publisher_label_per_company?filter[instansi][_eq]=${this.$auth.user.instansi}`
              )
              .then(ress => {
                if (ress.data.data.length) {
                  this.dhSismanLabel = ress.data.data[0].label_dh
                  this.ghSismanLabel = ress.data.data[0].label_gh
                  this.dhBpoLabel = ress.data.data[0].label_job_name_dh_bpo
                  this.ghBpoLabel = ress.data.data[0].label_job_name_gh_bpo
                  this.managerBpoLabel =
                    ress.data.data[0].label_job_name_manager_bpo
                }
              })
          }
        })
      // }
    },
    async showPreviewDocument() {
      // console.log(this.values)
      // console.log(
      //   this.$auth.user.i_job_name ? this.$auth.user.i_job_name : 'Staff'
      // )
      this.approver.created_by = await [
        {
          date: null,
          job_title: 'Staff',
          qrCode: null
        }
      ]
      this.approver.checked_by = await [
        {
          date: null,
          job_title:
            this.dhBpoLabel +
            ' ' +
            this.values.penomoran_dokumen.value?.departmen?.name,
          qrCode: null
        }
      ]
      this.approver.approved_by = await [
        {
          date: null,
          job_title:
            this.ghBpoLabel +
            ' ' +
            this.values.penomoran_dokumen.value?.division?.name,
          qrCode: null
        }
      ]
      this.approver.published_by = await [
        {
          date: null,
          job_title: this.dhSismanLabel,
          qrCode: null
        },
        {
          date: null,
          job_title: this.ghSismanLabel,
          qrCode: null
        }
      ]

      if (this.values.penomoran_dokumen.value.units) {
        await this.values.penomoran_dokumen.value.units.forEach(
          async (element, id) => {
            if (id === 0) {
              this.approver.checked_by = []
            }
            await this.approver.checked_by.push({
              date: null,
              job_title: this.managerBpoLabel + ' ' + element.name,
              qrCode: null
            })
          }
        )
      }
      if (this.values.penomoran_dokumen.value.department) {
        await this.values.penomoran_dokumen.value.department.forEach(
          async (element, id) => {
            if (id === 0) {
              this.approver.checked_by = []
            }
            await this.approver.checked_by.push({
              date: null,
              job_title: this.dhBpoLabel + ' ' + element.name,
              qrCode: null
            })
          }
        )
      }

      this.modeView = true
    },
    validationStep() {
      if (this.modeView) {
        this.handleSubmit()
      } else if (!this.modeView && this.stepMode) {
        return new Promise((resolve, reject) => {
          const activeTabIndex = this.$refs.wizard.activeTabIndex
          const ref = `ref_${this.sections[activeTabIndex].id}`
          const refs = this.$refs[ref]
          refs[0].validate().then(success => {
            if (success) {
              resolve(true)
              if (this.$refs.wizard.isLastStep) {
                this.handleSubmit()
              } else {
                this.$refs.wizard.nextTab()
              }
            } else {
              // eslint-disable-next-line prefer-promise-reject-errors
              reject()
            }
          })
        })
      } else {
        return new Promise((resolve, reject) => {
          this.$refs.formBasic.validate().then(success => {
            if (success) {
              resolve(true)
              this.handleSubmit()
            } else {
              // eslint-disable-next-line prefer-promise-reject-errors
              reject()
            }
          })
        })
      }
    },
    handleSubmit() {
      if (this.formId === '-1') {
        this.toast('info', 'You are on preview mode')
      } else {
        this.onSubmit()
      }
    },
    async onSubmit() {
      if (this.form.id) {
        this.$store.commit('setLoading', true)
        const activeVersion = this.form?.versions.find(
          version => version.id === this.activeVersion
        )
        // const { activity } = this.routerData
        let body
        let urlPost = '/items/submissions'
        let method = 'POST'
        const status = this.additionalBody.status
        const bulkedFields =
          activeVersion?.fields.filter(
            field =>
              field.is_duplicate === false && field?.properties?.isBulk === true
          ) ?? []
        if (
          activeVersion &&
          activeVersion.is_bulk &&
          activeVersion.bulk_number &&
          activeVersion?.bulk_number > 1 &&
          bulkedFields.length > 0
        ) {
          body = []
          const versionFields =
            activeVersion?.fields.filter(
              field => field.is_duplicate === false
            ) ?? []
          for (let i = 0; i < activeVersion.bulk_number; i++) {
            const value = {}
            for (const versionField of versionFields) {
              if (!this.values[`${versionField.name}_${i}`])
                value[`${versionField.name}`] = this.values[
                  `${versionField.name}`
                ]
              else
                value[`${versionField.name}`] = this.values[
                  `${versionField.name}_${i}`
                ]
            }
            body.push({
              form: this.form.id,
              data: {
                company_id: this.$auth.user?.company?.id,
                plant_id: this.$auth.user?.plant?.id,
                product_id: null,
                business_id: this.businessId,
                activity_id: this.activityId,
                flow_id: null,
                detail: value
              },
              business: this.businessId,
              activity: this.activityId,
              company: this.$auth.user?.company?.id,
              plant: this.$auth.user?.plant?.id,
              submission_number: this.lastSubmissionNumber + 1
            })
          }
        } else {
          body = {
            business: this.businessId,
            activity: this.activityId,
            form: this.form.id,
            data: {
              company_id: this.$auth.user?.company?.id,
              plant_id: this.$auth.user?.plant?.id,
              detail: this.values
            },
            send_email: 1
            // business: this.businessId,
            // activity: this.activityId,
            // company: this.$auth.user?.company?.id,
            // plant: this.$auth.user?.plant?.id,
            // submission_number: this.lastSubmissionNumber + 1
          }
          body.approve_order = this.$route.query.approve_order
          body.replaced = this.additionalBody.replacedApprover
          // SUBMIT DRAFT INPUTTER
          if (!this.submissionId && status.code === 'DRAFT') {
            urlPost = '/items/submission_drafts'
            body.status = this.additionalBody.status.id
          }
          // Update draft
          if (
            !this.submissionId &&
            status.code === 'DRAFT' &&
            this.$route.query.draft_id
          ) {
            method = 'PATCH'
            // urlPost = `/workflows/activities/${this.activityId}/submissions/${this.submissionId}/${this.submissionNumber}`
            urlPost = `/items/submission_drafts/${this.$route.query.draft_id}`
            body.status = this.additionalBody.status.id
          }
          // SUBMIT DRAFT REVISE
          else if (this.submissionId && status.code === 'DRAFT') {
            urlPost = '/items/submission_drafts'
            body.status = this.additionalBody.status.id
            body.submission = this.submissionId
          }
          // SUBMIT WAITING STATUS OR RENEWAL
          else if (!this.submissionId && this.isRenewal) {
            body.assign_to = this.additionalBody.approver
            body.replaced = this.additionalBody.replacedApprover
            body.is_revice = 1
            body.submission_revice = this.submissionId
            body.repo_revice = this.idRepo
            urlPost = `/workflows/activities/${this.activityId}/submissions`
          } else if (!this.submissionId && !this.isRenewal) {
            body.assign_to = this.additionalBody.approver
            body.replaced = this.additionalBody.replacedApprover
            body.submission_revice = this.submissionId
            body.repo_revice = this.idRepo
            urlPost = `/workflows/activities/${this.activityId}/submissions`
          } else if (this.submissionId && this.isRenewal) {
            body.assign_to = this.additionalBody.approver
            body.replaced = this.additionalBody.replacedApprover
            body.is_revice = 1
            body.submission_revice = this.submissionId
            body.repo_revice = this.idRepo
            urlPost = `/workflows/activities/${this.activityId}/submissions`
          }
          // SUBMIT APPROVAL STEP
          else {
            method = 'PUT'
            urlPost = `/workflows/activities/${this.activityId}/submissions/${this.submissionId}/${this.submissionNumber}`
            body.status = this.additionalBody.status.id
            body.replaced = this.additionalBody.replacedApprover
            if (status.code !== 'COMPL') {
              if (status.code === 'REJCT') {
                body.reason = this.additionalBody.reason
                body.assign_to = this.additionalBody.approver
                urlPost = `/workflows/activities/${this.activityId}/submissions/${this.submissionId}/${this.submissionNumber}/reject`
              }
              body.reject_type =
                status.code === 'REJCT' ? this.additionalBody.rejectType : null
              body.dispose_to =
                status.code === 'DISPS' ? this.additionalBody.approver : null
              body.assign_to =
                status.code === 'APPRD' ||
                status.code === 'REJCT' ||
                status.code === 'RVSED'
                  ? this.additionalBody.approver
                  : null
            }
          }
          if (this.isRenewal) {
            body.is_revice = 1
          }
        }
        const payload = {
          body,
          urlPost,
          method
        }
        await this.$store.dispatch('formEditor/submitNewSubmission', payload)
        let url = '/form/data'
        if (this.embedMode) {
          // url = url + '?mode=embed'
          url =
            status.code === 'DRAFT'
              ? '/success?mode=embed&text=Draft berhasil disimpan'
              : '/success?mode=embed&text=Form berhasil disubmit'
          this.$router.push(url)
        }
        if (this.$route.query.redirect) {
          this.$router.push(url)
        }
        this.$store.commit('setLoading', false)
      } else {
        this.toast('warning', 'Cant submit form in preview')
      }
    },
    async onSubmitDraft() {
      if (this.form.id) {
        this.$store.commit('setLoading', true)
        let urlPost = '/items/submissions'
        let method = 'POST'
        const status = this.additionalBody.status
        const body = {
          business: this.businessId,
          activity: this.activityId,
          form: this.form.id,
          data: {
            company_id: this.$auth.user?.company?.id,
            plant_id: this.$auth.user?.plant?.id,
            detail: this.values
          },
          send_email: 1
          // business: this.businessId,
          // activity: this.activityId,
          // company: this.$auth.user?.company?.id,
          // plant: this.$auth.user?.plant?.id,
          // submission_number: this.lastSubmissionNumber + 1
        }
        body.approve_order = this.$route.query.approve_order
        // SUBMIT DRAFT INPUTTER
        if (
          !this.submissionId &&
          status.code === 'DRAFT' &&
          !this.$route.query.draft_id
        ) {
          urlPost = '/items/submission_drafts'
          body.status = this.additionalBody.status.id
        }
        // Update draft
        else if (
          !this.submissionId &&
          status.code === 'DRAFT' &&
          this.$route.query.draft_id
        ) {
          method = 'PATCH'
          // urlPost = `/workflows/activities/${this.activityId}/submissions/${this.submissionId}/${this.submissionNumber}`
          urlPost = `/items/submission_drafts/${this.$route.query.draft_id}`
          body.status = this.additionalBody.status.id
        }
        // SUBMIT DRAFT REVISE
        else if (
          this.submissionId &&
          status.code === 'DRAFT' &&
          this.$route.query.draft_id
        ) {
          urlPost = '/items/submission_drafts'
          body.status = this.additionalBody.status.id
          body.submission = this.submissionId
        } else if (
          this.submissionId &&
          status.code === 'DRAFT' &&
          !this.$route.query.draft_id
        ) {
          urlPost = '/items/submission_drafts'
          body.status = this.additionalBody.status.id
          body.submission = this.submissionId
        }

        const payload = {
          body,
          urlPost,
          method
        }
        await this.$store.dispatch('formEditor/submitNewSubmission', payload)
        let url = '/form/data'
        if (this.embedMode) {
          // url = url + '?mode=embed'
          url =
            status.code === 'DRAFT'
              ? '/success?mode=embed&text=Draft berhasil disimpan'
              : '/success?mode=embed&text=Form berhasil disubmit'
          this.$router.push(url)
        }
        if (this.$route.query.redirect) {
          this.$router.push(url)
        }
        this.$store.commit('setLoading', false)
      } else {
        this.toast('warning', 'Cant submit form in preview')
      }
    },
    async getConfig(formId, values) {
      this.isGenerated = false
      this.tempFields = []
      await this.$axios
        .$get(
          `/items/forms/${formId}
          ?fields=*,
          tags.*,
          versions.*,
          versions.attachments.*.*,
          versions.sections.*,
          versions.fields.*,
          versions.sections.fields.*,
          category.*`
        )
        .then(res => {
          this.generateForm(res.data, values)
        })
    },
    async getSubmissionDraft(submissionId) {
      this.isGenerated = false
      this.tempFields = []
      const { data: submissionData } = await this.$axios.$get(
        `/items/submission_drafts/${submissionId}`
      )
      if (submissionData) {
        await this.$store.dispatch(
          'formEditor/getFormDetail',
          submissionData.form
        )
        this.$store.commit('formEditor/SET_SUBMISSION', submissionData)
        this.getConfig(submissionData.form, submissionData)
      }
    },
    async getSubmission(submissionId) {
      this.isGenerated = false
      this.tempFields = []
      const { data: submissionData } = await this.$axios.$get(
        `/items/submissions/${submissionId}`
      )
      if (submissionData) {
        await this.$store.dispatch(
          'formEditor/getFormDetail',
          submissionData.form
        )
        this.$store.commit('formEditor/SET_SUBMISSION', submissionData)
        if (this.isBulk) {
          const detail = {}
          const tempDetail = submissionData.data?.detail ?? {}
          Object.keys(tempDetail).forEach(key => {
            detail[tempDetail[key]?.name] = tempDetail[key]
          })
          const { data: submissionDatas } = await this.$axios.$get(
            `/items/submissions/?filter[form][_eq]=${submissionData.form}&filter[submission_number][_eq]=${submissionData.submission_number}`
          )
          if (submissionDatas && Array.isArray(submissionDatas)) {
            submissionDatas.forEach(subData => {
              const detailObj = subData.data?.detail ?? {}
              Object.keys(detailObj).forEach(key => {
                if (!detail[detailObj[key]?.name])
                  detail[detailObj[key]?.name] = detailObj[key]
              })
            })
          }
          submissionData.data.detail = detail
        }
        this.getConfig(submissionData.form, submissionData)
        if (submissionData.submission_revice) {
          this.isRevice = true
          console.log('masuk get', submissionData.submission_revice)
          this.$axios
            .get(
              `/items/file_publishers?fields=*,document_meta.judul&filter[submission]=${submissionData.submission_revice}`
            )
            .then(test => {
              console.log('data test', test)
              console.log('data test text', test.data.data)
              if (test.data.data.length) {
                this.textRevice = `Perbaikan dari dokumen ${test.data.data[0].document_number} dengan judul ${test.data.data[0].document_meta.judul}`
              }
            })
        }
        if (submissionData.repo_revice) {
          this.isRevice = true
          console.log('masuk get', submissionData.repo_revice)
          this.$axios
            .get(
              `/items/repo_document_submissions?fields=*&filter[id]=${submissionData.repo_revice}`
            )
            .then(test => {
              if (test.data.data.length) {
                this.textRevice = `Perbaikan dari dokumen ${test.data.data[0].number} dengan judul ${test.data.data[0].title}`
              }
            })
        }
      }
    },
    getFieldName(fieldId) {
      let fieldName = false
      this.sections.forEach(section => {
        section.fields.forEach(field => {
          if (field.id === fieldId) {
            fieldName = field.name
          }
        })
      })
      return fieldName
    },
    isNotQualified(id) {
      const condition = this.conditions.find(
        condition => condition.then.id === id
      )
      let notQualified = true
      if (!condition) return false
      const fieldId = condition.if.id
      const fieldName = this.getFieldName(fieldId)
      if (!fieldName) return false
      let fieldValue = this.values[fieldName].value
      let expectedValue = condition.if.value
      const field = this.fields.find(field => field.id === fieldId)
      try {
        if (!isNaN(Number(expectedValue))) {
          expectedValue = Number(expectedValue)
        } else {
          expectedValue = expectedValue.toString()
        }
        if (!isNaN(fieldValue) || fieldValue !== null) {
          if (field.identifier === 'date-picker') {
            expectedValue = new Date(expectedValue).getTime()
            fieldValue = new Date(fieldValue).getTime()
          } else if (typeof fieldValue === 'boolean') {
            fieldValue = fieldValue.toString()
          } else if (typeof fieldValue === 'number') {
            fieldValue = Number(fieldValue)
          }
        }
      } catch (e) {
        console.log(e)
      }
      switch (condition.if.operator) {
        case 'filled':
          if (fieldValue) notQualified = false
          break
        case '=':
          notQualified = fieldValue === expectedValue
          break
        case '<':
          if (fieldValue) {
            notQualified = fieldValue < expectedValue
          } else {
            notQualified = false
          }
          break
        case '>':
          notQualified = fieldValue > expectedValue
          break
        case '<=':
          if (fieldValue) {
            notQualified = fieldValue <= expectedValue
          } else {
            notQualified = false
          }
          break
        case '>=':
          notQualified = fieldValue >= expectedValue
          break
        case '!=':
          if (fieldValue) {
            notQualified = fieldValue !== expectedValue
          } else {
            notQualified = false
          }
          break
        default:
          notQualified = false
          break
      }
      if (condition.defaultVisibility) {
        return !(notQualified && condition.defaultVisibility)
      } else {
        return notQualified
      }
    },
    isFieldHide(id) {
      const isFieldHide = this.hiddenFields.includes(id)
      return isFieldHide
    },
    isSectionHide(id) {
      const isSectionHide = this.hiddenSections.includes(id)
      return isSectionHide
    },
    async getLastSubmission(formId) {
      await this.$store.dispatch('formEditor/getLastSubmission', formId)
    },
    generateForm(form, values) {
      const currentVersion = form.versions.find(
        version => version.id === form.active_version
      )
      if (!currentVersion) {
        this.toast('error', 'can not find form version')
      } else {
        currentVersion.sections.forEach(section =>
          section.fields.forEach(field => {
            this.tempFields.push(field)
          })
        )
        const fieldEntries = this.tempFields.map(field => [
          field.name,
          {
            id: field.id,
            name: field.name,
            value: null,
            parameter: field?.parameter,
            isData: field?.properties?.isData,
            classifications: field?.properties?.classifications ?? null,
            conversions: field?.properties?.conversions?.units ?? null,
            remarks: null,
            inputTime: field?.properties?.inputTime?.enabled ?? null,
            identifier: field?.properties?.identifier,
            unit: field?.properties?.unit ?? null
          }
        ])
        this.values = Object.fromEntries(fieldEntries)
        // autofill values
        if (values) {
          this.values = values.data.detail
          console.log('this.values', this.values)
          this.checkApprover()
        }
        this.isGenerated = true
      }
    },
    addCollection({ name, value }) {
      this.values[name] = {
        ...this.values[name],
        collection: value
      }
    },
    id() {
      return this.$route.params.id || ''
    },
    setStatus(statusCode) {
      this.$emit('set-status', statusCode)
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
    confirmDialogDraft() {
      this.$bvModal
        .msgBoxConfirm('Are you sure to save draft?', {
          cancelVariant: 'outline-secondary'
        })
        .then(value => {
          if (value) {
            this.onSubmitDraft()
          }
        })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

.section {
  border-top: 8px solid $primary;
}
</style>
