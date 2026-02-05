import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";

function Dashboard() {
  const userData = JSON.parse(localStorage.getItem("userData"));

  return (
    <div className="container-fluid p-4" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <div className="row">
        <div className="col-md-3 bg-primary text-white rounded p-4">
          <div className="text-center mb-4">
            <img src="https://scet.ac.in/theme/default//assets/images/logo-footer.png" width={100} alt="SCET Logo" />
            <h4 className="mt-2">SCET College of <br />Engineering and Technology</h4>
          </div>
          <DropdownButton id="dropdown-basic-button" title="Dashboard" variant="light" className="mb-4">
            <Dropdown.Item href="/home">Home</Dropdown.Item>
            <Dropdown.Item href="/alumni">Alumni</Dropdown.Item>
            <Dropdown.Item href="/login">Login</Dropdown.Item>
                   <Dropdown.Item href="/addmissiondetails">Addmission</Dropdown.Item> 
          </DropdownButton>
        </div>

        <div className="col-md-9">
          <div className="bg-white shadow rounded p-4">
            <h2 className="mb-4">Welcome, {userData?.name} {userData?.surname}!</h2>
            <div className="row">
              <div className="col-md-6">
                <p><strong>Name:</strong> {userData?.name}</p>
                <p><strong>Surname:</strong> {userData?.surname}</p>
                <p><strong>Branch:</strong> {userData?.branch}</p>
                <p><strong>Course:</strong> {userData?.course}</p>
                <p><strong>Year of Admission:</strong> {userData?.yeara}</p>
                <p><strong>Year of Leaving:</strong> {userData?.yearl}</p>
                <p><strong>Gender:</strong> {userData?.gender}</p>
                <p><strong>Date of Birth:</strong> {userData?.birth}</p>
                <p><strong>Email:</strong> {userData?.email}</p>
              </div>
              <div className="col-md-6">
                <p><strong>Password:</strong> {userData?.pass}</p>
                <p><strong>Qualification:</strong> {userData?.qualification}</p>
                <p><strong>Name of Organisation:</strong> {userData?.organisation}</p>
                <p><strong>Job/Designation:</strong> {userData?.jobprofile}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
