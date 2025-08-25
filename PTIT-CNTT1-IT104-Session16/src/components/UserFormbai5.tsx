import React, { Component } from 'react';
import './UserFormbai5.css';

type User = {
  name: string;
  email: string;
  age: number | string;
  isEmail: boolean;
  isAge: boolean;
  submitted: boolean;
};

export default class UserForm extends Component<object, User> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: '',
      email: '',
      age: '',
      isEmail: false,
      isAge: false,
      submitted: false,
    };
  }

  handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ name: e.target.value });
  };

  handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleChangeAge = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ age: e.target.value });
  };

  handleClickSend = () => {
    const { email, age } = this.state;
    const isEmail = !email.includes('@');
    const isAge = Number(age) < 0 || isNaN(Number(age));

    this.setState({
      isEmail,
      isAge,
      submitted: !(isEmail || isAge),
    });
  };

  handleClickDeleteAll = () => {
    this.setState({
      name: '',
      email: '',
      age: '',
      isEmail: false,
      isAge: false,
      submitted: false,
    });
  };

  render() {
    const { name, email, age, isEmail, isAge, submitted } = this.state;

    return (
      <div className="form-container">
        <h2>📝 Nhập thông tin người dùng</h2>
        <input
          type="text"
          placeholder="Họ tên"
          value={name}
          onChange={this.handleChangeName}
        />
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={this.handleChangeEmail}
        />
        <input
          type="text"
          placeholder="Tuổi"
          value={age}
          onChange={this.handleChangeAge}
        />
        <div className="button-group">
          <button onClick={this.handleClickSend}>Gửi</button>
          <button onClick={this.handleClickDeleteAll}>Xóa tất cả</button>
        </div>

        {isEmail && (
          <p className="error">
            ⚠️ <span>Email không hợp lệ</span>
          </p>
        )}
        {isAge && (
          <p className="error">
            ⚠️ <span>Tuổi không được âm</span>
          </p>
        )}

        {submitted && (
          <div className="result">
            ✅ <strong>Thông tin đã nhập:</strong>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
