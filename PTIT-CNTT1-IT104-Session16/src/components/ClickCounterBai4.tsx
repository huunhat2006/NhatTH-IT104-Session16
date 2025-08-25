import React, { Component } from 'react'

type ClickCounter = {
    count: number
}

export default class ClickCounterBai4 extends Component<object, ClickCounter> {
  constructor(props: object) {
    super(props)
    this.state = {
        count: 0
    }
  }
    handleClick = () => {
        this.setState((prevState) => ({
            count: prevState.count + 1
        }))
    }
    render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}
