import React from "react";

const SalesAnalytics: React.FC = () => {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <iframe
        src="http://localhost:9088/superset/dashboard/2/?standalone=1"
        title="Sales Analytics Dashboard"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    </div>
  );
};

export default SalesAnalytics;
