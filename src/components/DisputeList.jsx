import React from "react";
import { ListGroup } from "react-bootstrap";
import DisputeItem from "./DisputeItem";

export default function DisputeList({ disputes, onAction }) {
  if (!disputes.length) return <p>Nenhuma disputa encontrada.</p>;
  return (
    <ListGroup>
      {disputes.map((d) => (
        <ListGroup.Item key={d.id} className="mb-2">
          <DisputeItem dispute={d} onAction={onAction} />
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
