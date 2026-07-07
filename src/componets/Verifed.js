import React, { useState } from "react";
import "../css/Verified.css";
import "bootstrap/dist/css/bootstrap.css";
import { Button } from "react-bootstrap";

function Verified() {
  const [validated, setValidated] = useState(null);
  const queryString = window.location.pathname.split("/").pop();

  const verifyAccount = () => {
    fetch("http://localhost:8080/customer/verifiedToken-" + queryString)
      .then((response) => response.json())
      .then((result) => {
        setValidated(Boolean(result));
      })
      .catch(() => {
        setValidated(false);
      });
  };

  return (
    <div className="row d-flex justify-content-center">
      <div className="text-center">
        <Button onClick={verifyAccount}>Verify</Button>
        {validated === true && <p>Account is Verified!</p>}
        {validated === false && <p>Account NOT verified: token invalid</p>}
      </div>
    </div>
  );
}

export default Verified;
