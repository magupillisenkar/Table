import React, { useState } from "react";
import {
  Tabs,
  Row,
  Col,
  Collapse,
  Button,
  Input,
  InputNumber
} from "antd";
import "antd/dist/reset.css";

const { TabPane } = Tabs;
const { Panel } = Collapse;

const FleetDetails = () => {
  const [isEdit, setIsEdit] = useState(false);

  const [data, setData] = useState({
    engineSize: 2.8,
    cylinders: 4,
    transmission: "AUTOMATIC",
    driveType: "4X2",
    fuel: "80 (DIESEL)",
    height: 0,
    length: 0,
    width: 0,
    gvm: 2980,
    tare: 1915,
    seating: 5,
    doors: 2,
    axles: 2,
    colour: "GLACIER WHITE",
    tyreSize: "265/65R17"
  });

  const onChange = (key, value) => {
    setData({ ...data, [key]: value });
  };

  const renderField = (label, value, key, type = "text") => (
    <div style={fieldStyle}>
      <span style={labelStyle}>{label}</span>
      {isEdit ? (
        type === "number" ? (
          <InputNumber
            value={value}
            onChange={(val) => onChange(key, val)}
            style={{ width: "100%" }}
          />
        ) : (
          <Input
            value={value}
            onChange={(e) => onChange(key, e.target.value)}
          />
        )
      ) : (
        <span style={valueStyle}>{value}</span>
      )}
    </div>
  );

  return (
    <div >
      <Tabs type="card" defaultActiveKey="1">
        <TabPane tab="Details" key="1">
          <Collapse defaultActiveKey={["1"]} expandIconPosition="end">
            <Panel
              header="Physical, Capacities and Engine"
              key="1"
            //   extra={

            //   }
            >
                <div> 

                                    <Button
                  size="small"
                  type={isEdit ? "primary" : "default"}
                  onClick={() => setIsEdit(!isEdit)}
                >
                  {isEdit ? "Save" : "Edit"}
                </Button>
                </div>
              <Row gutter={16}>
                
                <Col span={8}>
                  {renderField("Engine size", data.engineSize, "engineSize", "number")}
                  {renderField("Cylinders", data.cylinders, "cylinders", "number")}
                  {renderField("Transmission", data.transmission, "transmission")}
                  {renderField("Drive type", data.driveType, "driveType")}
                  {renderField("Fuel", data.fuel, "fuel")}
                </Col>

                <Col span={8}>
                  {renderField("Height (m)", data.height, "height", "number")}
                  {renderField("Length (m)", data.length, "length", "number")}
                  {renderField("Width (m)", data.width, "width", "number")}
                  {renderField("GVM (kg)", data.gvm, "gvm", "number")}
                  {renderField("Tare (kg)", data.tare, "tare", "number")}
                </Col>

                <Col span={8}>
                  {renderField("Seating capacity", data.seating, "seating", "number")}
                  {renderField("No. of doors", data.doors, "doors", "number")}
                  {renderField("No. of axles", data.axles, "axles", "number")}
                  {renderField("Colour", data.colour, "colour")}
                  {renderField("Tyre size", data.tyreSize, "tyreSize")}
                </Col>
              </Row>
            </Panel>

            <Panel header="Ownership and Allocation" key="2" />
            <Panel header="Purchase & Disposal Life Cycle" key="3" />
            <Panel header="Leasing" key="4" />
            <Panel header="Notes" key="5" />
          </Collapse>
        </TabPane>

        <TabPane tab="Repair & Maintenance" key="2" />
        <TabPane tab="Parent/Child" key="3" />
        <TabPane tab="Renewals" key="4" />
      </Tabs>
    </div>
  );
};

/* ---------- styles ---------- */

const fieldStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
  gap: 10
};

const labelStyle = {
  fontWeight: 600,
  minWidth: 160,
  color: "#333"
};

const valueStyle = {
  color: "#1677ff",
  fontWeight: 500
};

export default FleetDetails;
