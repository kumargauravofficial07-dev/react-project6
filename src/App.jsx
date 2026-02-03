import React, { Component } from "react";
import "./App.css";
import { APIURL, callApi } from "./lib.js";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      data: [],
      showpopup: false,
      userdata: null,
    };
  }
  
  componentDidMount() {
    callApi("GET", APIURL, "", (res) => {
      this.setState({ data: res });
    });
  }

  showUserInfo = (user) => {
    this.setState({ showpopup: true, userdata: user });
  };

  closeUserInfo = () => {
    this.setState({ showpopup: false, userdata: null });
  };

  render() {
    const { data, showpopup, userdata } = this.state;

    return (
      <div className="app">
        <div className="header">Example for the APIS and Fetch Functions</div>

        <div className="section">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td className="viewIcon" onClick={() => this.showUserInfo(user)}>
                    
                    👤
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
                    <td>2500031798</td> 
            <td>Kumar Gaurav</td>
            <td>Gaurav,</td>
            <td>kumargauravofficial07@gmail.com</td>
         
        <div className="footer">
          Copyright © 2026. All rights reserved. - Kumar Gaurav. CSE
        </div>

        {showpopup && userdata && (
          <div className="overlay">
            <div className="popup">
              <div className="popupHeader">
                <span></span>
                <button onClick={this.closeUserInfo}>✕</button>
              </div>

              <div className="popupSection">
                <p><span>ID</span><span>{userdata.id}</span></p>
                <p><span>Name</span><span>{userdata.name}</span></p>
                <p><span>Username</span><span>{userdata.username}</span></p>
                <p><span>Email ID</span><span>{userdata.email}</span></p>
                <p>
                  <span>
                  </span>
                </p>
                <span>
                  </span>
                  <p>
                </p>
              </div>

              <div className="popupFooter"></div>
            </div>
          </div>
        )}
      </div>
    );
  }
}