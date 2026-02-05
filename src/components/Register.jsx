
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/scet.webp";
import Bar from "./Bar";
import {
  Button,
  Form,
  Row,
  Col,
  Container,
  Card,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function AttractiveRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    course: "",
    yeara: "",
    yearl: "",
    gender: "",
    dob: "",
    branch: "",
    email: "",
    password: "",
    confirmpassword: "",
    qualification: "",
    organisation: "",
    year: "",
    jobprofile: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // Clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.name) newErrors.name = "First name is required.";
    if (!formData.surname) newErrors.surname = "Surname is required.";
    if (!formData.course) newErrors.course = "Please select a course.";
    if (!formData.branch) newErrors.branch = "Please select a branch.";
    if (!formData.yeara) newErrors.yeara = "Admission year required.";
    if (!formData.yearl) newErrors.yearl = "Leaving year required.";
    if (!formData.gender) newErrors.gender = "Please select gender.";
    if (!formData.dob) newErrors.dob = "Date of birth is required.";
    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.Organisation) newErrors.Organisation = "Organisation is required.";
    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    if (!formData.confirmpassword) {
      newErrors.confirmpassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmpassword) {
      newErrors.confirmpassword = "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const existing = JSON.parse(localStorage.getItem("alumniList")) || [];
    existing.push(formData);
    localStorage.setItem("alumniList", JSON.stringify(existing));
    localStorage.setItem("userData", JSON.stringify(formData));
    navigate("/dashboard");
  };

  const yearOptions = Array.from({ length: 26 }, (_, i) => i + 2000);

  return (
    <Container fluid style={{
      backgroundImage: `url(${logo})`,
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
      paddingTop: "3rem",
      paddingBottom: "3rem"
    }}>

      <Card className="mx-auto shadow-lg p-4" style={{ maxWidth: "900px", background: "rgba(255,255,255,0.9)", borderRadius: "20px" }}>
        <Card.Body>
          <Card.Title className="text-center mb-4 fs-2 text-primary fw-bold">Alumni Registration</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col>
                <Form.Label>First Name</Form.Label>
                <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter name" isInvalid={!!errors.name} />
                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Surname</Form.Label>
                <Form.Control type="text" name="surname" value={formData.surname} onChange={handleChange} placeholder="Enter surname" isInvalid={!!errors.surname} />
                <Form.Control.Feedback type="invalid">{errors.surname}</Form.Control.Feedback>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Course</Form.Label>
                <Form.Select name="course" value={formData.course} onChange={handleChange} isInvalid={!!errors.course}>
                  <option value="">Select Course</option>
                  {["B.Tech", "M.Tech", "MCA", "BBA", "BCA", "B.Com", "B.Sc", "M.Sc", "BA", "MA"].map(opt => <option key={opt}>{opt}</option>)}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.course}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Branch</Form.Label>
                <Form.Select name="branch" value={formData.branch} onChange={handleChange} isInvalid={!!errors.branch}>
                  <option value="">Select Branch</option>
                  {["Computer Science", "Information Technology", "Electronics and Communication", "Mechanical Engineering", "Civil Engineering", "Electrical Engineering", "Chemical Engineering", "Biotechnology", "Bio Medical Engineering", "Automobile Engineering", "Aerospace Engineering"].map(opt => <option key={opt}>{opt}</option>)}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.branch}</Form.Control.Feedback>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Year of Admission</Form.Label>
                <Form.Select name="yeara" value={formData.yeara} onChange={handleChange} isInvalid={!!errors.yeara}>
                  <option value="">Select Year</option>
                  {yearOptions.map(y => <option key={y}>{y}</option>)}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.yeara}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Year of Leaving</Form.Label>
                <Form.Select name="yearl" value={formData.yearl} onChange={handleChange} isInvalid={!!errors.yearl}>
                  <option value="">Select Year</option>
                  {yearOptions.map(y => <option key={y}>{y}</option>)}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.yearl}</Form.Control.Feedback>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Gender</Form.Label>
                <Form.Select name="gender" value={formData.gender} onChange={handleChange} isInvalid={!!errors.gender}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} isInvalid={!!errors.dob} />
                <Form.Control.Feedback type="invalid">{errors.dob}</Form.Control.Feedback>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" isInvalid={!!errors.email} />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter password" isInvalid={!!errors.password} />
                <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
              </Col>
              <Col>
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control type="password" name="confirmpassword" value={formData.confirmpassword} onChange={handleChange} placeholder="Confirm password" isInvalid={!!errors.confirmpassword} />
                <Form.Control.Feedback type="invalid">{errors.confirmpassword}</Form.Control.Feedback>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Additional Qualification</Form.Label>
              <Form.Control as="textarea" rows={2} name="qualification" value={formData.qualification} onChange={handleChange} placeholder="Enter other qualifications" />
            </Form.Group>
            <hr className="my-4" />
            <Card.Subtitle className="mb-3 text-center text-secondary">Career Profile</Card.Subtitle>
            <Row className="mb-3">
              <Col>
                <Form.Label>Organisation</Form.Label>
                <Form.Control type="text" name="organisation" value={formData.organisation} onChange={handleChange} placeholder="Enter organisation" />
              </Col>
              <Col>
                <Form.Label>Career Start Year</Form.Label>
                <Form.Select name="year" value={formData.year} onChange={handleChange}>
                  <option value="">Select Year</option>
                  {yearOptions.map(y => <option key={y}>{y}</option>)}
                </Form.Select>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Label>Job/Designation</Form.Label>
              <Form.Control as="textarea" rows={2} name="jobprofile" value={formData.jobprofile} onChange={handleChange} placeholder="Enter job profile" />
            </Form.Group>
            <div className="text-center">
              <Button variant="primary" type="submit" size="lg">Submit</Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
export default AttractiveRegister;


