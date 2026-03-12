<template>
  <b-card-code title="Basic Map">
    <l-map :zoom="zoom" :center="center">
      <l-tile-layer :url="url" />
      <l-circle
        :lat-lng="circle.center"
        :radius="circle.radius"
        :color="circle.color"
      />
    </l-map>

    <template #code>
      {{ codeBasic }}
    </template>
  </b-card-code>
</template>

<script>
import { LMap, LTileLayer, LCircle } from 'vue2-leaflet'
import BCardCode from '~/components/form-builder/components/b-card-code/BCardCode.vue'
import '~/node_modules/leaflet/dist/leaflet.css'
import { codeBasic } from '~/components/vuexy/leaflet/code'

export default {
  components: {
    LMap,
    LTileLayer,
    LCircle,
    BCardCode
  },
  data() {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      zoom: 8,
      center: [47.31322, -1.319482],
      circle: {
        center: [47.41322, -1.0482],
        radius: 4500,
        color: '#EA5455'
      },
      codeBasic
    }
  }
}
</script>

<style lang="scss">
.vue2leaflet-map {
  &.leaflet-container {
    height: 350px;
  }
}
</style>
