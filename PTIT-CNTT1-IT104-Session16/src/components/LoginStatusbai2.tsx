import React, { Component } from "react";

type Loggin = {
  isLoggedIn: boolean;
};

export default class LoginStatusbai2 extends Component<object, Loggin> {
  constructor(props: object) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }
  handleClick = () => {
    this.setState ({
        isLoggedIn : true
    })
    if(this.state.isLoggedIn === true) {
        this.setState ({
            isLoggedIn: false
        })
    }
  }
  render() {
    return (
      <div>
        {this.state.isLoggedIn ? <h3>Xin Chào, User!</h3>: <h3>Vui lòng đăng nhập để tiếp tục.</h3>}
        {this.state.isLoggedIn ? <button onClick={this.handleClick}>Đăng suất</button>: <button onClick={this.handleClick}>Đăng nhập</button>}
      </div>
    );
  }
}
