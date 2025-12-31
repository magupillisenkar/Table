import {
  Table,
  Input,
  Button,
  Space,
  Dropdown,
  Checkbox
} from "antd";
import {
  SearchOutlined,
  DownloadOutlined
} from "@ant-design/icons";
import Highlighter from "react-highlight-words";
import { useState, useRef } from "react";
import * as XLSX from "xlsx";
import "antd/dist/reset.css";
import FleetDetails from "./FleetDetails";
import { fleetData } from "../fleetData";

const FleetTable = () => {
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef(null);

  /* ---------------- SEARCH ---------------- */
  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            icon={<SearchOutlined />}
            size="small"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
          >
            Search
          </Button>
          <Button size="small" onClick={() => handleReset(clearFilters)}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ?.toString()
        .toLowerCase()
        .includes(value.toLowerCase()),
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text || ""}
        />
      ) : (
        text
      )
  });

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText("");
  };

  /* ---------------- COLUMNS ---------------- */
  const allColumns = [
    { title: "Fleet Number", dataIndex: "fleetNumber", key: "fleetNumber", searchable: true },
    { title: "Fleet Type", dataIndex: "fleetType", key: "fleetType", searchable: true },
    { title: "Registration", dataIndex: "registration", key: "registration", searchable: true },
    { title: "Make", dataIndex: "make", key: "make" },
    { title: "Model", dataIndex: "model", key: "model" },
    { title: "Series", dataIndex: "series", key: "series" },
    { title: "Body", dataIndex: "body", key: "body" },
    { title: "Status", dataIndex: "status", key: "status" },
    { title: "Department", dataIndex: "department", key: "department" }
  ];

  const [visibleColumns, setVisibleColumns] = useState(
    allColumns.map(col => col.key)
  );

  const columnMenu = (
    <Checkbox.Group
      value={visibleColumns}
      onChange={setVisibleColumns}
      style={{ padding: 12, display: "flex", flexDirection: "column" }}
    >
      {allColumns.map(col => (
        <Checkbox key={col.key} value={col.key}>
          {col.title}
        </Checkbox>
      ))}
    </Checkbox.Group>
  );

  const columns = allColumns
    .filter(col => visibleColumns.includes(col.key))
    .map(col => ({
      ...col,
      ...(col.searchable ? getColumnSearchProps(col.dataIndex) : {})
    }));

  /* ---------------- EXCEL DOWNLOAD ---------------- */
  const downloadExcel = () => {
    const exportData = fleetData.map(row => {
      const obj = {};
      columns.forEach(col => {
        obj[col.title] = row[col.dataIndex];
      });
      return obj;
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Fleet Data");

    XLSX.writeFile(workbook, "fleet_data.xlsx");
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div style={{margin:"30px"}}>
     <div style={{float:"right"}}>
       <Space style={{ marginBottom: 16 }}>
        <Dropdown overlay={columnMenu} trigger={["click"]}>
          <Button>Select Columns</Button>
        </Dropdown>

        <Button
          style={{background:"#2b7905ff", color:"white"}}
          icon={<DownloadOutlined />}
          onClick={downloadExcel}

        >
          Download Excel
        </Button>
      </Space>

     </div>
      <Table
        rowKey="fleetNumber"
        columns={columns}
        dataSource={fleetData}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          pageSizeOptions: ["10", "20", "30"]
        }}
        rowSelection={{ type: "checkbox" }}
        expandable={{
          expandedRowRender: () => <FleetDetails />
        }}
        scroll={{ x: "max-content", y: 600 }}
      />
    </div>
  );
};

export default FleetTable;
