/* eslint-disable compat/compat */
import React, { useEffect, useRef, useState } from 'react';
import {
  Table,
  Input,
  Button,
  Space,
  Checkbox,
  Divider,
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import Highlighter from 'react-highlight-words';

const ALL_COLUMNS = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    sorter: true,
  },
  {
    title: 'Gender',
    dataIndex: 'gender',
    key: 'gender',
    filters: [
      { text: 'Male', value: 'male' },
      { text: 'Female', value: 'female' },
    ],
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Action',
    key: 'action',
    render: () => <a style={{ color: 'red' }}>Delete</a>,
  },
];

const AdvancedAntdTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const [checkedList, setCheckedList] = useState(
    ALL_COLUMNS.map(col => col.key)
  );

  const searchInput = useRef(null);

  const [tableParams, setTableParams] = useState({
    pagination: {
      current: 1,
      pageSize: 5,
    },
  });

  // ---------------- SEARCH ----------------
  const getColumnSearchProps = dataIndex => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          scroll={{ y: 400 }}
          onChange={e =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: 'block' }}
        />
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<SearchOutlined />}
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
          >
            Search
          </Button>
          <Button
            size="small"
            onClick={() => {
              clearFilters();
              setSearchText('');
            }}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: filtered => (
      <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ?.toString()
        .toLowerCase()
        .includes(value.toLowerCase()),
    render: text =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: '#ffc069' }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text?.toString() || ''}
        />
      ) : (
        text
      ),
  });

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  // ---------------- API ----------------
  const fetchData = () => {
    setLoading(true);
    fetch(
      `https://660d2bd96ddfa2943b33731c.mockapi.io/api/users?page=${tableParams.pagination.current}&limit=${tableParams.pagination.pageSize}`
    )
      .then(res => res.json())
      .then(res => {
        setData(res);
        setLoading(false);
        setTableParams({
          ...tableParams,
          pagination: {
            ...tableParams.pagination,
            total: 100,
          },
        });
      });
  };

  useEffect(fetchData, [
    tableParams.pagination?.current,
    tableParams.pagination?.pageSize,
    tableParams.sortOrder,
    tableParams.sortField,
    JSON.stringify(tableParams.filters),
  ]);

  const handleTableChange = (pagination, filters, sorter) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: sorter.order,
      sortField: sorter.field,
    });
  };

  // ---------------- COLUMNS WITH ALL FEATURES ----------------
  const finalColumns = ALL_COLUMNS
    .map(col => ({
      ...col,
      ...(col.dataIndex
        ? getColumnSearchProps(col.dataIndex)
        : {}),
      hidden: !checkedList.includes(col.key),
    }))
    .filter(col => !col.hidden);

  return (
    <>
      {/* Column Toggle */}
      <Divider>Show / Hide Columns</Divider>
      <Checkbox.Group
        value={checkedList}
        options={ALL_COLUMNS.map(col => ({
          label: col.title,
          value: col.key,
        }))}
        onChange={setCheckedList}
      />

      {/* TABLE */}
      <Table
        style={{ marginTop: 20 }}
        rowKey="id"
        columns={finalColumns}
        dataSource={data}
        loading={loading}
        pagination={tableParams.pagination}
        onChange={handleTableChange}
        expandable={{
          expandedRowRender: record => (
            <p style={{ margin: 0 }}>
              <b>Email:</b> {record.email}
            </p>
          ),
          rowExpandable: record => record.name,
        }}
      />
    </>
  );
};

export default AdvancedAntdTable;
