import React, { Component } from "react";

type State = {
  id: number;
  ten: string;
  ngaySinh: string;
  diaChi: string;
};

class Exercise02 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: 1,
      ten: "Hoàng Văn Quân",
      ngaySinh: "05/04/2006",
      diaChi: "Hà Nội, Việt Nam",
    };
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p><b>ID:</b> {this.state.id}</p>
        <p><b>Họ và tên:</b> {this.state.ten}</p>
        <p><b>Ngày sinh:</b> {this.state.ngaySinh}</p>
        <p><b>Địa chỉ:</b> {this.state.diaChi}</p>
      </div>
    );
  }
}

export default Exercise02;
