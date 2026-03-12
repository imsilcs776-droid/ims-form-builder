<template>
  <b-card-code title="Initials">
    <b-card-text class="mb-0">
      <span
        >You can specify a short string as the content of an avatar via the
      </span>
      <code>text</code>
      <span> prop.</span>
    </b-card-text>

    <div class="demo-inline-spacing">
      <b-avatar size="sm" variant="light-primary" text="PI" />
      <b-avatar variant="light-secondary" text="PI" />
      <b-avatar size="lg" variant="light-success" text="PI" />
      <b-avatar size="70px" variant="light-danger" text="PI" />
    </div>

    <template #code>
      {{ codeInitials }}
    </template>
  </b-card-code>
</template>

<script>
import { BAvatar, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeInitials } from '~/components/vuexy/avatar/code'

export default {
  components: {
    BCardCode,
    BAvatar,
    BCardText
  },
  data() {
    return {
      codeInitials
    }
  }
}
</script>
