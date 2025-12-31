// components/FleetGrid.jsx
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Inject,
  Page,
  Filter,
  Search,
  Sort,
  Toolbar,
  Selection,
  DetailRow
} from "@syncfusion/ej2-react-grids";

import { fleetData } from "../fleetData";

const FleetGrid = () => {
  const selectionSettings = {
    type: "Multiple",
    checkboxOnly: false
  };

  const filterSettings = { type: "Menu" };
  const pageSettings = { pageSize: 15 };

  const toolbarOptions = ["Search"];

  const detailTemplate = (props) => (
    <div style={{ padding: "10px" }}>
      <strong>Registration:</strong> {props.registration} <br />
      <strong>Department:</strong> {props.department}
    </div>
  );

  return (
    <GridComponent
      dataSource={fleetData}
      allowPaging={true}
      allowFiltering={true}
      allowSorting={true}
      toolbar={toolbarOptions}
      filterSettings={filterSettings}
      pageSettings={pageSettings}
      selectionSettings={selectionSettings}
      detailTemplate={detailTemplate}
      height="600"
    >
      <ColumnsDirective>
        <ColumnDirective type="checkbox" width="50" />
        <ColumnDirective field="fleetNumber" headerText="Fleet number" width="120" />
        <ColumnDirective field="fleetType" headerText="Fleet type" width="150" />
        <ColumnDirective field="registration" headerText="Registration" width="150" />
        <ColumnDirective field="make" headerText="Make" width="120" />
        <ColumnDirective field="model" headerText="Model" width="120" />
        <ColumnDirective field="series" headerText="Series" width="120" />
        <ColumnDirective field="body" headerText="Body" width="120" />
        <ColumnDirective field="status" headerText="Status" width="120" />
        <ColumnDirective field="department" headerText="Department" width="250" />
      </ColumnsDirective>

      <Inject
        services={[
          Page,
          Filter,
          Search,
          Sort,
          Toolbar,
          Selection,
          DetailRow
        ]}
      />
    </GridComponent>
  );
};

export default FleetGrid;
