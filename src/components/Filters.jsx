import React from "react";
import { Card, Form, Button } from "react-bootstrap";

export default function Filters({ filters, setFilters, providers, types }) {
  const handleChange = (e) =>
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const reset = () =>
    setFilters({ type: "all", provider: "all", from: "", to: "" });

  return (
    <Card>
      <Card.Body>
        <Card.Title>Filtros</Card.Title>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Tipo</Form.Label>
            <Form.Select
              name="type"
              value={filters.type}
              onChange={handleChange}
            >
              <option value="all">Todos</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Prestador</Form.Label>
            <Form.Select
              name="provider"
              value={filters.provider}
              onChange={handleChange}
            >
              <option value="all">Todos</option>
              {providers.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Data (de)</Form.Label>
            <Form.Control
              type="date"
              name="from"
              value={filters.from}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Data (até)</Form.Label>
            <Form.Control
              type="date"
              name="to"
              value={filters.to}
              onChange={handleChange}
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button variant="secondary" onClick={reset}>
              Limpar
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
