<template>
  <b-card-code title="Avatar Group">
    <b-card-text>
      <span>Group multiple avatars together by wrapping them in a </span>
      <code>&lt;b-avatar-group&gt;</code>
      <span> component. Add class </span>
      <code>pull-up</code>
      <span> for pull up the avatar on hover.</span>
    </b-card-text>

    <b-avatar-group size="32px">
      <b-avatar
        class="pull-up"
        :src="require('~/assets/images/portrait/small/avatar-s-5.jpg')"
      />
      <b-avatar
        class="pull-up"
        variant="primary"
        :src="require('~/assets/images/portrait/small/avatar-s-7.jpg')"
      />
      <b-avatar
        class="pull-up"
        :src="require('~/assets/images/portrait/small/avatar-s-10.jpg')"
      />
      <b-avatar
        class="pull-up"
        variant="danger"
        :src="require('~/assets/images/portrait/small/avatar-s-8.jpg')"
      />
      <b-avatar
        class="pull-up"
        :src="require('~/assets/images/portrait/small/avatar-s-20.jpg')"
      />
    </b-avatar-group>

    <template #code>
      {{ codeGroup }}
    </template>
  </b-card-code>
</template>

<script>
import { BAvatarGroup, BAvatar, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code/BCardCode.vue'
import { codeGroup } from '~/components/vuexy/avatar/code'

export default {
  components: {
    BCardCode,
    BAvatarGroup,
    BAvatar,
    BCardText
  },
  data() {
    return {
      codeGroup
    }
  }
}
</script>
