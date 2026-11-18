import { Component } from 'react'

// If an optional piece fails (old GPU, WebGL off), drop it and keep the rest of the page.
export default class Optional extends Component {
  state = { failed: false }
  static getDerivedStateFromError () { return { failed: true } }
  render () { return this.state.failed ? null : this.props.children }
}
