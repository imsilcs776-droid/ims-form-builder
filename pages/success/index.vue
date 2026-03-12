<template>
  <b-container>
    <b-row align-v="center" class="vh-100">
      <b-col cols="12" class="text-center">
        <feather-icon icon="CheckCircleIcon" size="100" class="text-success" />
        <h1 class="font-weight-bolder my-2">
          {{ ucfirst($route.query.text) }}
        </h1>
      </b-col>
    </b-row>
  </b-container>
</template>
<script>
export default {
  methods: {
    ucfirst(string) {
      if (string.length > 0) {
        return string[0].toUpperCase() + string.slice(1)
      }
      return string
    }
  }
}
</script>
<style>
.vh-100 {
  height: 95vh !important;
}
</style>
