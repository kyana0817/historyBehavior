'use strict';

const currentParams = document.getElementById('current_params')

const updateParams = () => {
  console.log('updating params')
  const params = new URLSearchParams(window.location.search)
  currentParams.textContent = params.toString()
}

const _pushState = history.pushState
const _replaceState = history.replaceState
history.pushState = function(...args) {
  console.trace('pushState', ...args)
  _pushState.apply(this, args)
  updateParams()
}

history.replaceState = function(...args) {
  console.trace('replaceState', ...args)
  _replaceState.apply(this, args)
  updateParams()
}

updateParams()

document.getElementById('add_param').addEventListener('click', () => {
  const url = new URL(window.location)
  const randomKey = Math.random().toString(36).substring(2, 7)
  const randomValue = Math.random().toString(36).substring(2, 7)
  url.searchParams.set(randomKey, randomValue)
  history.pushState(null, '', url)
})

document.getElementById('replace_param').addEventListener('click', () => {
  const url = new URL(window.location)
  url.searchParams.delete('auth_code')
  history.replaceState(null, '', url)
})


