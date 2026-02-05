
import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import Bar from "./Bar";
import { Modal, Button } from "react-bootstrap";


function Alumni() {
  const [alumniList, setAlumniList] = useState([]);
  const [filteredAlumni, setFilteredAlumni] = useState([]);



  const [filters, setFilters] = useState({
    branch: '',
    course: '',
    year: '',
    gender: ''
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("alumniList")) || [];
    setAlumniList(data);
    setFilteredAlumni(data);
  }, []);

  useEffect(() => {
    const filtered = alumniList.filter(alum =>
      (!filters.branch || alum.branch === filters.branch) &&
      (!filters.course || alum.course === filters.course) &&
      (!filters.year || alum.year === filters.year) &&
      (!filters.gender || alum.gender === filters.gender)
    );
    setFilteredAlumni(filtered);
  }, [filters, alumniList]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  
const [selectedAlum, setSelectedAlum] = useState(null);
const [showModal, setShowModal] = useState(false);

const handleView = (alum) => {
  setSelectedAlum(alum);
  setShowModal(true);
};

const handleClose = () => {
  setShowModal(false);
  setSelectedAlum(null);
};




  return (
    <div>
      <Bar />
      <div className="container py-5" style={{ position: "relative", bottom: "14vh" }}>
        <Modal show={showModal} onHide={handleClose} centered>
  <Modal.Header closeButton>
    <Modal.Title>{selectedAlum?.name}'s Details</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    {selectedAlum && (
      <>
        {selectedAlum.profilepic && (
          <img
            src={selectedAlum.profilepic}
            alt="Profile"
            className="img-fluid rounded mb-3"
          />
        )}
        <p><strong>Email:</strong> {selectedAlum.email}</p>
        <p><strong>Branch:</strong> {selectedAlum.branch}</p>
        <p><strong>Course:</strong> {selectedAlum.course}</p>
        <p><strong>Gender:</strong> {selectedAlum.gender}</p>
        <p><strong>Year:</strong> {selectedAlum.year}</p>
        <p><strong>City:</strong> {selectedAlum.city}</p>
        <p><strong>Address:</strong> {selectedAlum.address}</p>
        
        <p><strong>Job Profile:</strong> {selectedAlum.jobprofile}</p>
        {/* Add other fields if needed */}
      </>
    )}



  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onClick={handleClose}>
      Close
    </Button>
  </Modal.Footer>
</Modal>

        <h2 className="text-center mb-4">Alumni List</h2>

        {/* Filter Section */}
        <div className="row mb-4">
          <div className="col-md-3">
            <select className="form-select" name="branch" value={filters.branch} onChange={handleFilterChange}>
              <option value="">All Branches</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics and Communication">Electronics and Communication</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Chemical Engineering">Chemical Engineering</option>
              <option value="Biotechnology">Biotechnology</option>
              <option value="Bio Medical Engineering">Bio Medical Engineering</option>
              <option value="Automobile Engineering">Automobile Engineering</option>
              <option value="Aerospace Engineering">Aerospace Engineering</option>
            </select>
          </div>
          <div className="col-md-3">
            <select className="form-select" name="course" value={filters.course} onChange={handleFilterChange}>
              <option value="">All Courses</option>
             <option value="B.Tech">B.Tech</option>
             <option value="M.Tech">M.Tech</option>
             <option value="MCA">MCA</option>
             <option value="BBA">BBA</option>
             <option value="BCA">BCA</option>
             <option value="B.Com">B.Com</option>
             <option value="B.Sc">B.Sc</option>
             <option value="M.Sc">M.Sc</option>
             <option value="BA">BA</option>
             <option value="MA">MA</option>
            </select>
          </div>
          <div className="col-md-3">
            <select className="form-select" name="year" value={filters.year} onChange={handleFilterChange}>
              <option value="">All Years</option>
              {Array.from({ length: 26 }, (_, i) => i + 2000).map((year) => (
                <option value={year} key={year}>{year}</option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <select className="form-select" name="gender" value={filters.gender} onChange={handleFilterChange}>
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {filteredAlumni.length === 0 ? (
          <div className="text-center text-muted">
            <p>No alumni match the selected filters.</p>
          </div>
        ) : (
          <div className="row">
            {filteredAlumni.map((alum, index) => (
              <div className="col-md-6 col-lg-4 mb-4" key={index}>
                <div className="card h-100 shadow border-0">
                  {alum.profilepic && (
                    <img
                      src={alum.profilepic}
                      alt="Profile"
                      className="card-img-top"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                        borderTopLeftRadius: "0.5rem",
                        borderTopRightRadius: "0.5rem"
                      }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title fw-bold text-primary">{alum.name}</h5>
                    <p className="card-text text-secondary mb-1">
                      <strong>Branch:</strong> {alum.branch}
                    </p>
                    <p className="card-text text-secondary mb-1">
                      <strong>Course:</strong> {alum.course}
                    </p>
                    <p className="card-text text-secondary mb-1">
                      <strong>Gender:</strong> {alum.gender}
                    </p>
                    <p className="card-text text-secondary mb-1">
                      <strong>Year:</strong> {alum.year}
                    </p>
                    <p className="card-text text-secondary">
                      <strong>Job Profile:</strong> {alum.jobprofile} <br />
                      <Button variant="primary" className="mt-2" onClick={() => handleView(alum)}>
  View
</Button>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Alumni;

