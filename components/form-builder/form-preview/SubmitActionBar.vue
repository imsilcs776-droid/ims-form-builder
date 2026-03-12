<template>
  <div class="sticky-top" style="bottom: 90px; z-index: 9">
    <b-card no-body>
      <div
        v-if="
          (!isApproval && !isPreview) || (isApproval && capabilities.editable)
        "
        class="d-flex justify-content-end"
      >
        <b-button
          size="lg"
          class="mr-1"
          variant="secondary"
          @click="
            setStatus('DRAFT')
            confirmDialog()
          "
        >
          Simpan Sebagai Draft
        </b-button>
      </div>
      <div v-if="id" class="p-1 d-flex justify-content-end">
        <div v-if="isApproval || isRevise" class="d-flex align-items-center">
          <b-form-checkbox
            v-if="capabilities.editable"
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
          <b-form-checkbox v-model="isEdit" name="check-button" switch inline>
            <span class="switch-icon-left">
              <span class="mdi mdi-pencil-off" />
            </span>
            <span class="switch-icon-right">
              <span class="mdi mdi-pencil" />
            </span>
          </b-form-checkbox>
          <b-button
            v-if="isRevise"
            class="mr-1"
            variant="info"
            @click="
              setStatus('RVSED')
              confirmDialog()
            "
          >
            Submit revised
          </b-button>
          <b-button
            class="mr-1"
            variant="success"
            @click="
              setStatus('APPRD')
              $emit('open-dialog')
            "
          >
            Approve
          </b-button>
          <b-button
            v-if="capabilities.disposable"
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
            v-if="capabilities.rejectable"
            variant="danger"
            @click="
              setStatus('REJCT')
              $emit('open-dialog')
            "
          >
            Reject
          </b-button>
        </div>
        <div v-if="!isApproval" class="d-inline">
          <b-button variant="flat" :disabled="disabled" @click="goToEditor()">
            <span>Discard</span>
          </b-button>
        </div>
        <div v-if="!isApproval" class="d-inline">
          <b-button
            variant="primary"
            :disabled="id === '-1' || disabled || isPreview"
            @click="
              $route.query.approve_order
                ? (setStatus('WAITN'), $emit('open-dialog'))
                : onSubmit()
            "
          >
            <span>Submit</span>
          </b-button>
        </div>
      </div>
    </b-card>
  </div>
</template>

<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false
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
    isRenewal: {
      type: Boolean,
      default: false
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
    }
  },
  data() {
    return {
      dialog: {
        approve: false,
        reject: false
      },
      approver: null,
      rejects: [],
      statusCode: null,
      dispositionUsers: [],
      approverUsers: [],
      // capabilities: {
      //   disposable: false,
      //   editable: false,
      //   rejectable: false
      // },
      roles: null,
      submitToUsers: [],
      statuses: []
    }
  },
  computed: {
    isEdit: {
      set(val) {
        this.$emit('update:disabled', val)
      },
      get() {
        return this.disabled
      }
    },
    cek() {
      return !this.isEdit
    },
    id() {
      return this.$route.params.id || ''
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
  // async created() {
  //   this.getStatuses()
  //   if (this.isApproval) {
  //     this.getUsers()
  //   }
  //   await this.getApproverOrder()
  //   if (!this.isApproval) {
  //     this.getUsersByRoles()
  //   }
  // },
  methods: {
    onSubmit() {
      this.$emit('submit')
    },
    goToEditor() {
      if (this.id === '-1') {
        return this.$router.go(-1)
      }

      return this.$router.push({
        name: 'form-editor-id',
        params: { id: this.id }
      })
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
    }
  }
}
</script>
<style lang="scss" scoped>
.sticky {
  position: fixed;
  height: 100px;
  width: 100%;
  bottom: 0;
}
</style>
