import React, { useState } from "react";
import { Row, Col, Button, Badge, Modal } from "react-bootstrap";
import { FaHistory } from "react-icons/fa";

export default function DisputeItem({ dispute, onAction }) {
  const [showHist, setShowHist] = useState(false);
  const formattedDate = new Date(dispute.date).toLocaleDateString();

  return (
    <>
      <Row>
        <Col md={8}>
          <h5>
            {dispute.title} <Badge bg="info">{dispute.type}</Badge>
          </h5>
          <p className="mb-1">
            Prestador: {dispute.provider} — Data: {formattedDate}
          </p>
          <p className="text-muted small">{dispute.description}</p>
        </Col>
        <Col md={4} className="d-flex flex-column align-items-end gap-2">
          <div>
            <Button
              size="sm"
              variant="success"
              className="me-1"
              onClick={() => onAction(dispute.id, "approve")}
            >
              Aprovar
            </Button>
            <Button
              size="sm"
              variant="danger"
              className="me-1"
              onClick={() => onAction(dispute.id, "deny")}
            >
              Negar
            </Button>
            <Button
              size="sm"
              variant="warning"
              onClick={() => onAction(dispute.id, "partial")}
            >
              Parcial
            </Button>
          </div>
          <div>
            <Button size="sm" variant="light" onClick={() => setShowHist(true)}>
              <FaHistory /> Histórico
            </Button>
          </div>
        </Col>
      </Row>

      <Modal show={showHist} onHide={() => setShowHist(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Histórico: {dispute.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {dispute.history && dispute.history.length ? (
            <ul>
              {dispute.history.map((h, idx) => (
                <li key={idx}>
                  {new Date(h.date).toLocaleString()} — {h.action} por {h.by}
                </li>
              ))}
            </ul>
          ) : (
            <p>Sem histórico.</p>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}
