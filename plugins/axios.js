export default function({ $axios, $auth, $toast, store, redirect, route }) {
  $axios.setHeader('Cache-Control', 'no-cache')
  $axios.onError(async error => {
    const isApiError =
      error.response.status === 401 || error.response.status === 403
    const checkIsEmbed = !!route.query?.token
    if (store.$auth?.loggedIn && isApiError && !checkIsEmbed) {
      await $auth.logout()
      redirect('/signin')
    } else if (checkIsEmbed && isApiError) {
      if (route.query.token) {
        redirect('/unauthorized/embed')
      }
    } else {
      throw error
    }
  })
}
