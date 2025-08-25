import React, { Component } from "react";

type Subject = {
  subject: string;
};

type State = {
  subjectList: Subject[];
};

export default class SubjectListbai1 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      subjectList: [
        { subject: "Toán" },
        { subject: "Văn" },
        { subject: "Anh" },
        { subject: "Hóa" },
        { subject: "Sinh" },
      ],
    };
  }

  render() {
    return (
    <div>
        <h2>Danh sách môn học:</h2>
        <ul>
          {this.state.subjectList.map((item, index) => (
            <li key={index}>{item.subject}</li>
          ))}
        </ul>
    </div>
    )
  }
}
