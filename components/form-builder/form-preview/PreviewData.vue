<template>
  <div :class="!embedMode ? 'pt-5 mt-1' : ''">
    <b-row class="match-height" align-h="start">
      <b-col offset="2" cols="12" md="10" lg="8">
        <b-card no-body class="action-bar" bg-variant="white">
          <div class="p-1 d-flex justify-content-between">
            <b-button
              v-ripple.400="'rgba(113, 102, 240, 0.15)'"
              variant="outline-primary"
              @click="handleBack"
            >
              <feather-icon icon="ArrowLeftIcon" class="mr-50" />
              <span class="align-middle">Back</span>
            </b-button>
          </div>
        </b-card>
      </b-col>
    </b-row>
    <b-row class="match-height" align-h="center">
      <b-col cols="12" md="10" lg="8">
        <b-card>
          <h2 class="font-weight-bolder" v-text="formTitle" />
          <p class="text-subtitle-1 text-justify" v-text="formDescription" />
        </b-card>
        <b-card class="section">
          <b-table responsive :items="items" />
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import Ripple from 'vue-ripple-directive'

export default {
  directives: {
    Ripple
  },
  computed: {
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    },
    submission() {
      return this.$store.state.formEditor.submission
    },
    form() {
      return this.$store.state.formEditor.form
    },
    formTitle() {
      return this.form?.title
    },
    formDescription() {
      return this.form?.description
    },
    items() {
      const result = []
      if (Array.isArray(this.submission)) {
        this.submission.forEach(sub => {
          const mappedData = {}
          const detailSub = sub.data?.detail
          if (detailSub) {
            Object.keys(detailSub).forEach(keySub => {
              mappedData[keySub] = Array.isArray(detailSub[keySub]?.value)
                ? detailSub[keySub]?.value.join(', ')
                : detailSub[keySub]?.value
              if (Array.isArray(detailSub[keySub].classifications)) {
                mappedData[
                  `${keySub}_classification`
                ] = this.findClassification(
                  detailSub[keySub].classifications,
                  detailSub[keySub].value
                )
              }
            })
          }
          result.push(mappedData)
        })
      } else {
        const mappedData = {}
        const detailSub = this.submission?.data?.detail
        if (detailSub) {
          Object.keys(detailSub).forEach(keySub => {
            mappedData[keySub] = Array.isArray(detailSub[keySub]?.value)
              ? detailSub[keySub]?.value.join(', ')
              : detailSub[keySub]?.value
            if (Array.isArray(detailSub[keySub].classifications)) {
              mappedData[`${keySub}_classification`] = this.findClassification(
                detailSub[keySub].classifications,
                detailSub[keySub].value
              )
            }
          })
        }
        result.push(mappedData)
      }
      return result
    }
  },
  methods: {
    handleBack() {
      this.$router.go(-1)
    },
    findClassification(classifications, val) {
      let result = null
      const compare = (post, operator, value) => {
        switch (operator) {
          case '>':
            return post > value
          case '<':
            return post < value
          case '>=':
            return post >= value
          case '<=':
            return post <= value
          case '=':
            return post === value
          case '!=':
            return post !== value
        }
      }
      for (const classify of classifications) {
        const { treshold, name } = classify
        if (compare(val, treshold?.operator, treshold?.value)) {
          result = name
          break
        }
      }
      return result
    }
  }
}
</script>

<style lang="scss">
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

#draft-button {
  &::after {
    content: '';
  }
}

.section {
  border-top: 8px solid $primary;
}
</style>
