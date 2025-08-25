import React, { Component } from 'react';
import './ThemeSwitcher.css';

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  handleToggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;

    return (
      <div className={isDarkMode ? 'container dark' : 'container light'}>
        <h2>
          {isDarkMode ? '🌙 Chế độ Tối đang bật' : '☀️ Chế độ Sáng đang bật'}
        </h2>
        <button onClick={this.handleToggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}
