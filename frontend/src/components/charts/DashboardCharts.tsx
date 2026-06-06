import { Card, Col, Row } from "react-bootstrap";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartPoint } from "../../types/stats";

const COLORS = ["#00a86b", "#0d5c3f", "#f5b301", "#06b6d4", "#6366f1"];

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  height?: number;
}

export function ChartCard({ title, children, height = 280 }: ChartCardProps) {
  return (
    <Card className="border-0 shadow-sm chart-card h-100">
      <Card.Body>
        <Card.Title className="h6 mb-3">{title}</Card.Title>
        <div style={{ width: "100%", height }}>{children}</div>
      </Card.Body>
    </Card>
  );
}

interface Props {
  barData?: ChartPoint[];
  barTitle?: string;
  pieData?: ChartPoint[];
  pieTitle?: string;
  lineData?: ChartPoint[];
  lineTitle?: string;
  secondBarData?: ChartPoint[];
  secondBarTitle?: string;
}

export default function DashboardCharts({
  barData,
  barTitle,
  pieData,
  pieTitle,
  lineData,
  lineTitle,
  secondBarData,
  secondBarTitle,
}: Props) {
  return (
    <Row className="g-3 mb-4">
      {pieData && pieTitle && (
        <Col lg={6}>
          <ChartCard title={pieTitle}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={({ name, percent }) =>
                    `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      )}
      {barData && barTitle && (
        <Col lg={6}>
          <ChartCard title={barTitle}>
            <ResponsiveContainer>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#00a86b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      )}
      {lineData && lineTitle && (
        <Col lg={6}>
          <ChartCard title={lineTitle}>
            <ResponsiveContainer>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00a86b"
                  strokeWidth={2}
                  dot={{ fill: "#00a86b" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      )}
      {secondBarData && secondBarTitle && (
        <Col lg={6}>
          <ChartCard title={secondBarTitle}>
            <ResponsiveContainer>
              <BarChart data={secondBarData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#0d5c3f" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Col>
      )}
    </Row>
  );
}

export function StatTiles({
  items,
}: {
  items: { label: string; value: number | string }[];
}) {
  return (
    <Row className="g-3 mb-4">
      {items.map((item) => (
        <Col key={item.label} xs={6} md={3}>
          <Card className="border-0 shadow-sm stat-tile h-100">
            <Card.Body>
              <Card.Title className="h6 text-muted mb-1">{item.label}</Card.Title>
              <p className="display-6 mb-0 fw-bold text-primary">{item.value}</p>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
