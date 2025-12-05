import React, { useState, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Filters from "./components/Filters";
import DisputeList from "./components/DisputeList";
import mockData from "./mock/disputes";

export default function App() {
  const [disputes, setDisputes] = useState(mockData);
  const [filters, setFilters] = useState({
    type: "all",
    provider: "all",
    from: "",
    to: "",
  });

  // ação sobre disputa: approve / deny / partial
  const handleAction = (id, action) => {
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status:
                action === "approve"
                  ? "Aprovado"
                  : action === "deny"
                  ? "Negado"
                  : "Parcial",
              history: [
                { date: new Date().toISOString(), action, by: "Usuário" },
                ...(d.history || []),
              ],
            }
          : d
      )
    );
  };

  // filtro aplicado via useMemo para performance
  const filtered = useMemo(() => {
    return disputes.filter((d) => {
      if (filters.type !== "all" && d.type !== filters.type) return false;
      if (filters.provider !== "all" && d.provider !== filters.provider)
        return false;
      if (filters.from && new Date(d.date) < new Date(filters.from))
        return false;
      if (filters.to && new Date(d.date) > new Date(filters.to)) return false;
      return true;
    });
  }, [disputes, filters]);

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col>
          <h2>Lista de Disputas</h2>
        </Col>
      </Row>
      <Row>
        <Col md={3} className="mb-3">
          <Filters
            filters={filters}
            setFilters={setFilters}
            providers={[...new Set(disputes.map((d) => d.provider))]}
            types={[...new Set(disputes.map((d) => d.type))]}
          />
        </Col>
        <Col md={9}>
          <DisputeList disputes={filtered} onAction={handleAction} />
        </Col>
      </Row>
    </Container>
  );
}
