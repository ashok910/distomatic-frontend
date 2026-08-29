

// // BELOW WORKING 



// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
// import { Toaster } from "react-hot-toast"

// // Auth
// import LoginPage from "./pages/LoginPage"
// import SignupPage from "./pages/SignupPage"

// // Core pages
// import DashboardPage from "./pages/DashboardPage"
// import ProductsPage from "./pages/ProductsPage"
// import ProductDetailsPage from "./pages/ProductDetailsPage"
// import CustomersPage from "./pages/CustomersPage"
// import CustomerDetailsPage from "./pages/CustomerDetailsPage"
// import OrdersPage from "./pages/OrdersPage"
// import OrderDetailsPage from "./pages/OrderDetailsPage"
// import StockPage from "./pages/StockPage"

// // Purchase Orders
// import PurchaseOrdersPage from "./pages/PurchaseOrdersPage"
// import PurchaseOrderDetailsPage from "./pages/PurchaseOrderDetailsPage"
// import CreatePurchaseOrderPage from "./pages/CreatePurchaseOrderPage"

// // Vendors
// import VendorsListPage from "./pages/vendors/VendorsListPage"
// import VendorFormPage from "./pages/vendors/VendorFormPage"
// import VendorDetailsPage from "./pages/vendors/VendorDetailsPage"

// // Purchase Returns
// import PurchaseReturnsPage from "./pages/PurchaseReturnsPage"
// import CreatePurchaseReturnPage from "./pages/CreatePurchaseReturnPage"
// import PurchaseReturnDetailsPage from "./pages/PurchaseReturnDetailsPage"

// // Ledger & Payments
// import LedgerPage from "./pages/LedgerPage"
// import SalesPaymentPage from "./pages/SalesPaymentPage"

// // Layout & Auth
// import ProtectedRoute from "./components/ProtectedRoute"
// import MainLayout from "./components/MainLayout"

// // Reports
// import SalesReportPage from "./pages/SalesReportPage"

// // Sales Analytics
// import SalesAnalytics from "./pages/SalesAnalytics"

// // ✅ SALES RETURN (FIXED)
// import SalesReturnCreatePage from "./pages/SalesReturnCreatePage"
// import SalesReturnPage from "./pages/SalesReturnPage"
// import SalesReturnDetailsPage from "./pages/SalesReturnDetailsPage"

// // Other Pages
// import BeatMasterPage from "./pages/BeatMasterPage"
// import UsersPage from "./pages/UsersPage"
// import OrderEditPage from "./pages/OrderEditPage"
// import SalesPaymentsListPage from "./pages/SalesPaymentsListPage"
// import RolesPage from "./pages/RolesPage"
// import AuditLogsPage from "./pages/AuditLogsPage"

// // reports  
// import OutstandingReport from "./pages/Reports/OutstandingReport"

// // Invoice 

// import InvoiceCreateScreen from "./pages/InvoiceCreateScreen";
// import InvoiceListScreen from "./pages/InvoiceListScreen";
// import InvoiceDetailScreen from "./pages/InvoiceDetailScreen";
// import InvoiceEditScreen from "./pages/InvoiceEditScreen";

// // Purchase Invoice 
// import PurchaseInvoiceDetailScreen from "./pages/PurchaseInvoiceDetailScreen";
// import PurchaseInvoiceCreateScreen from "./pages/PurchaseInvoiceCreateScreen";
// import PurchaseInvoiceEditScreen from "./pages/PurchaseInvoiceEditScreen";

// // Materials
// import MaterialsPage from "./pages/MaterialsPage"
// import MaterialDetailsPage from "./pages/MaterialDetailsPage"


// // Uom Master 
// import UomMasterPage from "./pages/UomMasterPage"

// // PIR 
// import PIRPage from "./pages/PIRPage"
// import PIRDetailsPage from "./pages/PIRDetailsPage"

// // REPORTS
// import SalesSummaryReport from "./pages/SalesSummaryReport"
// import TopProductsReport from "./pages/TopProductsReport"
// import BeatWiseSalesReport from "./pages/BeatWiseSalesReport"
// import StockSummaryReport from "./pages/StockSummaryReport"

// function App() {
//   return (
//     <BrowserRouter>

//       {/* GLOBAL TOASTER */}
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 3000,
//           style: {
//             background: "#1f2937",
//             color: "#fff",
//             borderRadius: "8px",
//             fontSize: "14px",
//           },
//           success: {
//             style: { background: "#16a34a" },
//           },
//           error: {
//             style: { background: "#dc2626" },
//           },
//         }}
//       />

//       <Routes>
//         {/* ===== PUBLIC ===== */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />

//         {/* ===== PROTECTED ===== */}
//         <Route
//           element={
//             <ProtectedRoute>
//               <MainLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Navigate to="/dashboard" replace />} />

//           <Route path="/dashboard" element={<DashboardPage />} />

//           <Route path="/products" element={<ProductsPage />} />
//           <Route path="/products/:id" element={<ProductDetailsPage />} />

//           <Route path="/customers" element={<CustomersPage />} />
//           <Route path="/customers/:id" element={<CustomerDetailsPage />} />

//           <Route path="/orders" element={<OrdersPage />} />
//           <Route path="/orders/:id" element={<OrderDetailsPage />} />
//           <Route path="/orders/payments" element={<SalesPaymentPage />} />

//           <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
//           <Route path="/purchase-orders/new" element={<CreatePurchaseOrderPage />} />
//           <Route path="/purchase-orders/:id" element={<PurchaseOrderDetailsPage />} />

//           <Route path="/purchase-returns" element={<PurchaseReturnsPage />} />
//           <Route path="/purchase-returns/new" element={<CreatePurchaseReturnPage />} />
//           <Route path="/purchase-returns/:id" element={<PurchaseReturnDetailsPage />} />

//           <Route path="/vendors" element={<VendorsListPage />} />
//           <Route path="/vendors/new" element={<VendorFormPage />} />
//           <Route path="/vendors/edit/:id" element={<VendorFormPage />} />
//           <Route path="/vendors/:id" element={<VendorDetailsPage />} />

//           <Route path="/sales-payments" element={<SalesPaymentsListPage />} />

//           <Route path="/ledger" element={<LedgerPage />} />
//           <Route path="/stock" element={<StockPage />} />

//           <Route path="/sales-report" element={<SalesReportPage />} />
//           <Route path="/analytics" element={<SalesAnalytics />} />

//           {/* ✅ SALES RETURNS (FINAL FIX) */}
//           <Route path="/sales-returns" element={<SalesReturnPage />} />
//           <Route path="/sales-returns/new" element={<SalesReturnCreatePage />} />
//           <Route path="/sales-returns/:id" element={<SalesReturnDetailsPage />} />

//           <Route path="/beats" element={<BeatMasterPage />} />
//           <Route path="/users" element={<UsersPage />} />
//           <Route path="/orders/edit/:id" element={<OrderEditPage />} />
//           <Route path="/roles" element={<RolesPage />} />
//           <Route path="/audit-logs" element={<AuditLogsPage />} />

//           {/* reports */}
//           <Route path="/outstanding-report" element={<OutstandingReport />} />

//           <Route path="/invoices" element={<InvoiceListScreen />} />
//           <Route path="/invoices/new" element={<InvoiceCreateScreen />} />
//           <Route path="/invoices/:id" element={<InvoiceDetailScreen />} />
//          {/* <Route path="/invoices/edit/:id" element={<InvoiceEditScreen />} />
//           <Route path="/invoices/:id/edit" element={<InvoiceEditScreen />} /> */}
//           <Route path="/invoices/:id/edit" element={<InvoiceEditScreen />} />



//           <Route path="/purchase-invoices/create" element={<PurchaseInvoiceCreateScreen />} />
//           <Route path="/purchase-invoices/:id/edit" element={<PurchaseInvoiceEditScreen />}/>
//           <Route path="/purchase-invoices/:id" element={<PurchaseInvoiceDetailScreen />}/>

//           {/* Uom Master */}

//           <Route path="/uom-master" element={<UomMasterPage />}/>

//           <Route path="/materials" element={<MaterialsPage />} />

//           <Route path="/materials/:id" element={<MaterialDetailsPage />} />
          
//           <Route path="/pir" element={<PIRPage />}/>
          
//           <Route path="/pir/:id" element={<PIRDetailsPage />}/>


//           <Route path="/reports/sales-summary" element={<SalesSummaryReport />}/>
//           <Route path="/reports/top-products" element={<TopProductsReport />}/>
//           <Route path="/reports/beat-wise-sales" element={<BeatWiseSalesReport />}/>
//           <Route path="/reports/stock-summary" element={<StockSummaryReport />}/>
          
//         </Route>

//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App





// v2



// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
// import { Toaster } from "react-hot-toast"

// // Auth
// import LoginPage from "./pages/LoginPage"
// import SignupPage from "./pages/SignupPage"

// // Core pages
// import DashboardPage from "./pages/DashboardPage"
// import ProductsPage from "./pages/ProductsPage"
// import ProductDetailsPage from "./pages/ProductDetailsPage"
// import CustomersPage from "./pages/CustomersPage"
// import CustomerDetailsPage from "./pages/CustomerDetailsPage"
// import OrdersPage from "./pages/OrdersPage"
// import OrderDetailsPage from "./pages/OrderDetailsPage"
// import StockPage from "./pages/StockPage"

// // Purchase Orders
// import PurchaseOrdersPage from "./pages/PurchaseOrdersPage"
// import PurchaseOrderDetailsPage from "./pages/PurchaseOrderDetailsPage"
// import CreatePurchaseOrderPage from "./pages/CreatePurchaseOrderPage"

// // Vendors
// import VendorsListPage from "./pages/vendors/VendorsListPage"
// import VendorFormPage from "./pages/vendors/VendorFormPage"
// import VendorDetailsPage from "./pages/vendors/VendorDetailsPage"

// // Purchase Returns
// import PurchaseReturnsPage from "./pages/PurchaseReturnsPage"
// import CreatePurchaseReturnPage from "./pages/CreatePurchaseReturnPage"
// import PurchaseReturnDetailsPage from "./pages/PurchaseReturnDetailsPage"

// // Ledger & Payments
// import LedgerPage from "./pages/LedgerPage"
// import SalesPaymentPage from "./pages/SalesPaymentPage"
// import VendorPaymentPage from "./pages/VendorPaymentPage"

// // Layout & Auth
// import ProtectedRoute from "./components/ProtectedRoute"
// import MainLayout from "./components/MainLayout"

// // Reports
// import SalesReportPage from "./pages/SalesReportPage"

// // Sales Analytics
// import SalesAnalytics from "./pages/SalesAnalytics"

// // ✅ SALES RETURN (FIXED)
// import SalesReturnCreatePage from "./pages/SalesReturnCreatePage"
// import SalesReturnPage from "./pages/SalesReturnPage"
// import SalesReturnDetailsPage from "./pages/SalesReturnDetailsPage"

// // Other Pages
// import BeatMasterPage from "./pages/BeatMasterPage"
// import UsersPage from "./pages/UsersPage"
// import OrderEditPage from "./pages/OrderEditPage"
// import SalesPaymentsListPage from "./pages/SalesPaymentsListPage"
// import RolesPage from "./pages/RolesPage"
// import AuditLogsPage from "./pages/AuditLogsPage"

// // reports  
// import OutstandingReport from "./pages/Reports/OutstandingReport"

// // Invoice
// import InvoiceCreateScreen from "./pages/InvoiceCreateScreen"
// import InvoiceListScreen from "./pages/InvoiceListScreen"
// import InvoiceDetailScreen from "./pages/InvoiceDetailScreen"
// import InvoiceEditScreen from "./pages/InvoiceEditScreen"

// // Purchase Invoice
// import PurchaseInvoiceListScreen from "./pages/PurchaseInvoiceListScreen"
// import PurchaseInvoiceDetailScreen from "./pages/PurchaseInvoiceDetailScreen"
// import PurchaseInvoiceCreateScreen from "./pages/PurchaseInvoiceCreateScreen"
// import PurchaseInvoiceEditScreen from "./pages/PurchaseInvoiceEditScreen"


// // Materials
// import MaterialsPage from "./pages/MaterialsPage"
// import MaterialDetailsPage from "./pages/MaterialDetailsPage"

// // Uom Master
// import UomMasterPage from "./pages/UomMasterPage"

// // PIR
// import PIRPage from "./pages/PIRPage"
// import PIRDetailsPage from "./pages/PIRDetailsPage"

// // REPORTS
// import SalesSummaryReport from "./pages/SalesSummaryReport"
// import TopProductsReport from "./pages/TopProductsReport"
// import BeatWiseSalesReport from "./pages/BeatWiseSalesReport"
// import StockSummaryReport from "./pages/StockSummaryReport"

// import VendorPaymentListPage from "./pages/VendorPaymentListPage"
// import DayReport from "./pages/Reports/DayReport"
// import DayWiseSalesReport from "./pages/Reports/DayWiseSalesReport"
// import ReturnReportPage from "./pages/Reports/ReturnReport"

// import OutletPerformanceReport from "./pages/Reports/OutletPerformanceReport"
// import SalesForecastReport from "./pages/Reports/SalesForecastReport"

// import InvoiceRegisterReport from "./pages/Reports/InvoiceRegisterReport"


// function App() {
//   return (
//     <BrowserRouter>

//       {/* GLOBAL TOASTER */}
//       <Toaster
//         position="top-right"
//         toastOptions={{
//           duration: 3000,
//           style: {
//             background: "#1f2937",
//             color: "#fff",
//             borderRadius: "8px",
//             fontSize: "14px",
//           },
//           success: {
//             style: { background: "#16a34a" },
//           },
//           error: {
//             style: { background: "#dc2626" },
//           },
//         }}
//       />

//       <Routes>
//         {/* ===== PUBLIC ===== */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />

//         {/* ===== PROTECTED ===== */}
//         <Route
//           element={
//             <ProtectedRoute>
//               <MainLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Navigate to="/dashboard" replace />} />

//           <Route path="/dashboard" element={<DashboardPage />} />

//           <Route path="/products" element={<ProductsPage />} />
//           <Route path="/products/:id" element={<ProductDetailsPage />} />

//           <Route path="/customers" element={<CustomersPage />} />
//           <Route path="/customers/:id" element={<CustomerDetailsPage />} />

//           <Route path="/orders" element={<OrdersPage />} />
//           <Route path="/orders/:id" element={<OrderDetailsPage />} />
//           <Route path="/orders/payments" element={<SalesPaymentPage />} />
          

//           <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
//           <Route path="/purchase-orders/new" element={<CreatePurchaseOrderPage />} />
//           <Route path="/purchase-orders/:id" element={<PurchaseOrderDetailsPage />} />

//           <Route path="/purchase-returns" element={<PurchaseReturnsPage />} />
//           <Route path="/purchase-returns/new" element={<CreatePurchaseReturnPage />} />
//           <Route path="/purchase-returns/:id" element={<PurchaseReturnDetailsPage />} />

//           <Route path="/vendors" element={<VendorsListPage />} />
//           <Route path="/vendors/new" element={<VendorFormPage />} />
//           <Route path="/vendors/edit/:id" element={<VendorFormPage />} />
//           <Route path="/vendors/:id" element={<VendorDetailsPage />} />

//           <Route path="/sales-payments" element={<SalesPaymentsListPage />} />

//           <Route path="/ledger" element={<LedgerPage />} />
//           <Route path="/stock" element={<StockPage />} />

//           <Route path="/sales-report" element={<SalesReportPage />} />
//           <Route path="/analytics" element={<SalesAnalytics />} />

//           {/* ✅ SALES RETURNS */}
//           <Route path="/sales-returns" element={<SalesReturnPage />} />
//           <Route path="/sales-returns/new" element={<SalesReturnCreatePage />} />
//           <Route path="/sales-returns/:id" element={<SalesReturnDetailsPage />} />

//           <Route path="/beats" element={<BeatMasterPage />} />
//           <Route path="/users" element={<UsersPage />} />
//           <Route path="/orders/edit/:id" element={<OrderEditPage />} />
//           <Route path="/roles" element={<RolesPage />} />
//           <Route path="/audit-logs" element={<AuditLogsPage />} />

//           {/* reports */}
//           <Route path="/outstanding-report" element={<OutstandingReport />} />

//           {/* ── Sales Invoices ── */}
//           <Route path="/invoices" element={<InvoiceListScreen />} />
//           <Route path="/invoices/new" element={<InvoiceCreateScreen />} />
//           <Route path="/invoices/:id" element={<InvoiceDetailScreen />} />
//           <Route path="/invoices/:id/edit" element={<InvoiceEditScreen />} />

//           {/* ── Purchase Invoices ── */}
//           {/* Static segments (/create) MUST come BEFORE dynamic (:id) segments */}
//           <Route path="/purchase-invoices" element={<PurchaseInvoiceListScreen />} />
//           <Route path="/purchase-invoices/create" element={<PurchaseInvoiceCreateScreen />} />
//           <Route path="/purchase-invoices/:id/edit" element={<PurchaseInvoiceEditScreen />} />
//           <Route path="/purchase-invoices/:id" element={<PurchaseInvoiceDetailScreen />} />

//           {/* Uom Master */}
//           <Route path="/uom-master" element={<UomMasterPage />} />

//           <Route path="/materials" element={<MaterialsPage />} />
//           <Route path="/materials/:id" element={<MaterialDetailsPage />} />

//           <Route path="/pir" element={<PIRPage />} />
//           <Route path="/pir/:id" element={<PIRDetailsPage />} />

//           <Route path="/reports/sales-summary" element={<SalesSummaryReport />} />
//           <Route path="/reports/top-products" element={<TopProductsReport />} />
//           <Route path="/reports/beat-wise-sales" element={<BeatWiseSalesReport />} />
//           <Route path="/reports/stock-summary" element={<StockSummaryReport />} />
//           <Route path="/reports/day-report" element={<DayReport />} />
//           <Route path="/reports/daywise-report" element={<DayWiseSalesReport />}/>
//           <Route path="/reports/return-report" element={<ReturnReportPage />}/>
         


//           <Route path="/vendor-payments" element={<VendorPaymentPage />} />

//           <Route path="/vendor-payments-list" element={<VendorPaymentListPage />} />
//           <Route path="/reports/outlet-performance" element={<OutletPerformanceReport />}/>


//           <Route path="/reports/sales-forecast" element={<SalesForecastReport />}/>
//           <Route path="/reports/invoice-register"element={<InvoiceRegisterReport />}/>


      
          


//         </Route>

//       </Routes>
//     </BrowserRouter>
//   )
// }

// export default App




// v3

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { Toaster } from "react-hot-toast"

// Auth
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"

// Core pages
import DashboardPage from "./pages/DashboardPage"
import ProductETLUpload from "./components/Uploads/ProductETLUpload"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
import CustomersPage from "./pages/CustomersPage"
import CustomerDetailsPage from "./pages/CustomerDetailsPage"
import OrdersPage from "./pages/OrdersPage"
import OrderDetailsPage from "./pages/OrderDetailsPage"
import StockPage from "./pages/StockPage"

// Purchase Orders
import PurchaseOrdersPage from "./pages/PurchaseOrdersPage"
import PurchaseOrderDetailsPage from "./pages/PurchaseOrderDetailsPage"
import CreatePurchaseOrderPage from "./pages/CreatePurchaseOrderPage"

// Vendors
import VendorsListPage from "./pages/vendors/VendorsListPage"
import VendorFormPage from "./pages/vendors/VendorFormPage"
import VendorDetailsPage from "./pages/vendors/VendorDetailsPage"

// Purchase Returns
import PurchaseReturnsPage from "./pages/PurchaseReturnsPage"
import CreatePurchaseReturnPage from "./pages/CreatePurchaseReturnPage"
import PurchaseReturnDetailsPage from "./pages/PurchaseReturnDetailsPage"

// Ledger & Payments
import LedgerPage from "./pages/LedgerPage"
import SalesPaymentPage from "./pages/SalesPaymentPage"
import VendorPaymentPage from "./pages/VendorPaymentPage"

// Layout & Auth
import ProtectedRoute from "./components/ProtectedRoute"
import MainLayout from "./components/MainLayout"

// Reports
import SalesReportPage from "./pages/SalesReportPage"
import SalesAnalytics from "./pages/SalesAnalytics"

import SalesReturnCreatePage from "./pages/SalesReturnCreatePage"
import SalesReturnPage from "./pages/SalesReturnPage"
import SalesReturnDetailsPage from "./pages/SalesReturnDetailsPage"

import BeatMasterPage from "./pages/BeatMasterPage"
import UsersPage from "./pages/UsersPage"
import OrderEditPage from "./pages/OrderEditPage"
import SalesPaymentsListPage from "./pages/SalesPaymentsListPage"
import RolesPage from "./pages/RolesPage"
import AuditLogsPage from "./pages/AuditLogsPage"

import OutstandingReport from "./pages/Reports/OutstandingReport"

// Invoice
import InvoiceCreateScreen from "./pages/InvoiceCreateScreen"
import InvoiceListScreen from "./pages/InvoiceListScreen"
import InvoiceDetailScreen from "./pages/InvoiceDetailScreen"
import InvoiceEditScreen from "./pages/InvoiceEditScreen"

// Purchase Invoice
import PurchaseInvoiceListScreen from "./pages/PurchaseInvoiceListScreen"
import PurchaseInvoiceDetailScreen from "./pages/PurchaseInvoiceDetailScreen"
import PurchaseInvoiceCreateScreen from "./pages/PurchaseInvoiceCreateScreen"
import PurchaseInvoiceEditScreen from "./pages/PurchaseInvoiceEditScreen"

// Materials
import MaterialsPage from "./pages/MaterialsPage"
import MaterialDetailsPage from "./pages/MaterialDetailsPage"

// UOM
import UomMasterPage from "./pages/UomMasterPage"

// PIR
import PIRPage from "./pages/PIRPage"
import PIRDetailsPage from "./pages/PIRDetailsPage"

// REPORTS
import SalesSummaryReport from "./pages/SalesSummaryReport"
import TopProductsReport from "./pages/TopProductsReport"
import BeatWiseSalesReport from "./pages/BeatWiseSalesReport"
import StockSummaryReport from "./pages/StockSummaryReport"

import VendorPaymentListPage from "./pages/VendorPaymentListPage"

import DayReport from "./pages/Reports/DayReport"
import DayWiseSalesReport from "./pages/Reports/DayWiseSalesReport"
import ReturnReportPage from "./pages/Reports/ReturnReport"

import OutletPerformanceReport from "./pages/Reports/OutletPerformanceReport"
import SalesForecastReport from "./pages/Reports/SalesForecastReport"
import InvoiceRegisterReport from "./pages/Reports/InvoiceRegisterReport"

import GSTR1Report from "./pages/Reports/GSTR1Report"
import ProfitLossReport from "./pages/Reports/ProfitLossReport"
import GSTR1HSNReport from "./pages/Reports/GSTR1HSNReport";
import GSTR2Report from "./pages/Reports/GSTR2Report";
import GSTR3BPage from "./pages/GstCompliance/GSTR3BPage";
import GSTFilingPage from "./pages/GstCompliance/GSTFilingPage";
import GSTR2BReconciliationPage from "./pages/GstCompliance/GSTR2BReconciliationPage";
import GstSettingsPage from "./pages/GstCompliance/GstSettingsPage";
import GstRateChangesPage from "./pages/GstCompliance/GstRateChangesPage";
import SalesPurchasesReport from "./pages/Reports/SalesPurchasesReport";
import OutstandingBillwiseReport from "./pages/Reports/OutstandingBillwiseReport";

import CustomerPurchasePatternReport from "./pages/Reports/CustomerPurchasePatternReport";
import SupplyGapReport from "./pages/Reports/SupplyGapReport";
import InvoiceCollectionSummaryReport from "./pages/Reports/InvoiceCollectionSummaryReport";
import AccountStatementReport from "./pages/Reports/AccountStatementReport";
import AccountSummaryReport from "./pages/Reports/AccountSummaryReport";
import MarginDifferenceReport from "./pages/Reports/MarginDifferenceReport";
import PurchaseInvoiceDetailReport from "./pages/Reports/PurchaseInvoiceDetailReport";
import SalesDetailReport from "./pages/SalesDetailReport"
import VendorPerformanceReport  from "./pages/Reports/VendorPerformanceReport";
import VendorDependencyRiskReport from "./pages/Reports/VendorDependencyRiskReport"
import CrossSellIntelligenceReport from "./pages/Reports/CrossSellingIntelligenceReport"
import RevenueLeakageReport from "./pages/Reports/RevenueLeakageReport"
import StandardRateVsActualRateReport from "./pages/Reports/StandardRateVsActualRateReport"
import VendorPriceVarianceReport from "./pages/Reports/VendorPriceVarianceReport"
import SchemeListPage from "./pages/Schemes/SchemeListPage"
import SchemeFormPage from "./pages/Schemes/SchemeFormPage";
import SchemeMasterPage from "./pages/Schemes/SchemeMasterPage"
import ClaimMasterPage from "./pages/ClaimMasterPage"
import ClaimDetailsPage from "./pages/ClaimDetailsPage"


// Credit Notes
import CreditNoteListPage from "./pages/CreditNoteListPage"
import CreditNoteDetailsPage from "./pages/CreditNoteDetailsPage"
import CreditNoteLedgerPage from "./pages/CreditNoteLedgerPage"
// import CreditNoteLedgerPage from "./pages/CreditNoteLedgerPage"
// import CreditNotePrintPage from "./pages/CreditNotePrintPage" // once print feature is enabled
import CustomerLedgerPage from "./pages/CustomerLedgerPage"

function App() {

  return (

    <BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1f2937",
            color: "#fff",
            borderRadius: "8px",
            fontSize: "14px",
          },
        }}
      />

      <Routes>

        {/* PUBLIC */}

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        {/* PROTECTED */}

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >

          <Route
            index
            element={
              <Navigate
                to="/dashboard"
                replace
              />
            }
          />

          {/* DASHBOARD */}

          <Route
            path="/dashboard"
            element={<DashboardPage />}
          />

          {/* PRODUCTS */}

          <Route
            path="/products"
            element={<ProductsPage />}
          />

          <Route
            path="/products/upload"
            element={<ProductETLUpload />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetailsPage />}
          />

          {/* CUSTOMERS */}

          <Route
            path="/customers"
            element={<CustomersPage />}
          />

          <Route
            path="/customers/:id"
            element={<CustomerDetailsPage />}
          />

          {/* ORDERS */}

          <Route
            path="/orders"
            element={<OrdersPage />}
          />

          <Route
            path="/orders/:id"
            element={<OrderDetailsPage />}
          />

          <Route
            path="/orders/payments"
            element={<SalesPaymentPage />}
          />

          <Route
            path="/orders/edit/:id"
            element={<OrderEditPage />}
          />

          {/* PURCHASE ORDERS */}

          <Route
            path="/purchase-orders"
            element={<PurchaseOrdersPage />}
          />

          <Route
            path="/purchase-orders/new"
            element={<CreatePurchaseOrderPage />}
          />

          <Route
            path="/purchase-orders/:id"
            element={<PurchaseOrderDetailsPage />}
          />

          {/* PURCHASE RETURNS */}

          <Route
            path="/purchase-returns"
            element={<PurchaseReturnsPage />}
          />

          <Route
            path="/purchase-returns/new"
            element={<CreatePurchaseReturnPage />}
          />

          <Route
            path="/purchase-returns/:id"
            element={<PurchaseReturnDetailsPage />}
          />

          {/* VENDORS */}

          <Route
            path="/vendors"
            element={<VendorsListPage />}
          />

          <Route
            path="/vendors/new"
            element={<VendorFormPage />}
          />

          <Route
            path="/vendors/edit/:id"
            element={<VendorFormPage />}
          />

          <Route
            path="/vendors/:id"
            element={<VendorDetailsPage />}
          />

          {/* PAYMENTS */}

          <Route
            path="/sales-payments"
            element={<SalesPaymentsListPage />}
          />

          <Route
            path="/vendor-payments"
            element={<VendorPaymentPage />}
          />

          <Route
            path="/vendor-payments-list"
            element={<VendorPaymentListPage />}
          />

          {/* STOCK */}

          <Route
            path="/stock"
            element={<StockPage />}
          />

          {/* LEDGER */}

          <Route
            path="/ledger"
            element={<LedgerPage />}
          />


          {/* CREDIT NOTES */}

          <Route
            path="/finance/credit-notes"
            element={<CreditNoteListPage />}
          />

          <Route
            path="/finance/credit-notes/:id"
            element={<CreditNoteDetailsPage />}
          />

          <Route
            path="/finance/credit-notes/:id/ledger"
            element={<CreditNoteLedgerPage />}
          />
          {/* <Route
            path="/finance/credit-notes/:id/print"
            element={<CreditNotePrintPage />}
          /> */}

          {/* ANALYTICS */}

          <Route
            path="/sales-report"
            element={<SalesReportPage />}
          />

          <Route
            path="/analytics"
            element={<SalesAnalytics />}
          />

          {/* SALES RETURNS */}

          <Route
            path="/sales-returns"
            element={<SalesReturnPage />}
          />

          <Route
            path="/sales-returns/new"
            element={<SalesReturnCreatePage />}
          />

          <Route
            path="/sales-returns/:id"
            element={<SalesReturnDetailsPage />}
          />
        
          <Route
            path="/schemes"
            element={<SchemeListPage />}
          />

          <Route
            path="/schemes_master"
            element={<SchemeMasterPage />}
          />

          <Route
            path="/schemes/new"
            element={<SchemeFormPage />}
          />

          <Route
            path="/schemes/edit/:id"
            element={<SchemeFormPage />}
          />

          <Route
            path="/claim_master"
            element={<ClaimMasterPage />}
          />
          <Route
            path="/claims/:id"
            element={<ClaimDetailsPage />}
          />

          


          {/* ADMIN */}

          <Route
            path="/beats"
            element={<BeatMasterPage />}
          />

          <Route
            path="/users"
            element={<UsersPage />}
          />

          <Route
            path="/roles"
            element={<RolesPage />}
          />

          <Route
            path="/audit-logs"
            element={<AuditLogsPage />}
          />

          {/* OUTSTANDING */}

          <Route
            path="/outstanding-report"
            element={<OutstandingReport />}
          />

          {/* SALES INVOICES */}

          <Route
            path="/invoices"
            element={<InvoiceListScreen />}
          />

          <Route
            path="/invoices/new"
            element={<InvoiceCreateScreen />}
          />

          <Route
            path="/invoices/:id"
            element={<InvoiceDetailScreen />}
          />

          <Route
            path="/invoices/:id/edit"
            element={<InvoiceEditScreen />}
          />

          {/* PURCHASE INVOICES */}

          <Route
            path="/purchase-invoices"
            element={<PurchaseInvoiceListScreen />}
          />

          <Route
            path="/purchase-invoices/create"
            element={<PurchaseInvoiceCreateScreen />}
          />

          <Route
            path="/purchase-invoices/:id/edit"
            element={<PurchaseInvoiceEditScreen />}
          />

          <Route
            path="/purchase-invoices/:id"
            element={<PurchaseInvoiceDetailScreen />}
          />

          {/* UOM */}

          <Route
            path="/uom-master"
            element={<UomMasterPage />}
          />

          {/* MATERIALS */}

          <Route
            path="/materials"
            element={<MaterialsPage />}
          />

          <Route
            path="/materials/:id"
            element={<MaterialDetailsPage />}
          />

          {/* PIR */}

          <Route
            path="/pir"
            element={<PIRPage />}
          />

          <Route
            path="/pir/:id"
            element={<PIRDetailsPage />}
          />


          <Route
              path="/finance/customer-ledger"
              element={<CustomerLedgerPage />}
          />

          {/* REPORTS */}

          <Route
            path="/reports/sales-summary"
            element={<SalesSummaryReport />}
          />

          <Route
            path="/reports/top-products"
            element={<TopProductsReport />}
          />

          <Route
            path="/reports/beat-wise-sales"
            element={<BeatWiseSalesReport />}
          />

          <Route
            path="/reports/sales-detail"
            element={<SalesDetailReport />}
          />

          <Route
            path="/reports/stock-summary"
            element={<StockSummaryReport />}
          />

          <Route
            path="/reports/day-report"
            element={<DayReport />}
          />

          <Route
            path="/reports/daywise-report"
            element={<DayWiseSalesReport />}
          />

          <Route
            path="/reports/return-report"
            element={<ReturnReportPage />}
          />

          <Route
            path="/reports/outlet-performance"
            element={<OutletPerformanceReport />}
          />

          <Route
            path="/reports/sales-forecast"
            element={<SalesForecastReport />}
          />

          <Route
            path="/reports/invoice-register"
            element={<InvoiceRegisterReport />}
          />

          <Route
            path="/reports/gstr1-report"
            element={<GSTR1Report />}
          />

          <Route
            path="/reports/gstr2-report"
            element={<GSTR2Report />}
          />

          <Route
            path="/gst-compliance/gstr3b"
            element={<GSTR3BPage />}
          />

          <Route
            path="/gst-compliance/filing"
            element={<GSTFilingPage />}
          />

          <Route
            path="/gst-compliance/reconciliation"
            element={<GSTR2BReconciliationPage />}
          />

          <Route
            path="/gst-compliance/settings"
            element={<GstSettingsPage />}
          />

          <Route
            path="/gst-compliance/rate-changes"
            element={<GstRateChangesPage />}
          />

          <Route
            path="/reports/sales-purchases"
            element={<SalesPurchasesReport />}
          />

          <Route
            path="/reports/profit-loss-report"
            element={<ProfitLossReport />}
          />
          
          <Route
            path="/reports/gstr1-hsn-report"
            element={<GSTR1HSNReport />}
          />

          <Route
            path="/reports/outstanding-billwise-report"
            element={<OutstandingBillwiseReport />}
          />
          
          <Route
            path="/reports/customer-purchase-pattern-report"
            element={<CustomerPurchasePatternReport />}
          />
          <Route
            path="/reports/supply-gap"
            element={<SupplyGapReport />}
          />
          <Route
            path="/reports/invoice-collection-summary"
            element={<InvoiceCollectionSummaryReport />}
          />

          <Route
            path="/reports/account-statement"
            element={<AccountStatementReport />}
          />

          <Route
            path="/reports/account-summary"
            element={<AccountSummaryReport />}
          />

          <Route
            path="/reports/margin-difference"
            element={<MarginDifferenceReport />}
          />
          
          <Route
            path="/reports/purchase-invoice-detail"
            element={<PurchaseInvoiceDetailReport />}
          />

          <Route
            path="/reports/vendor-performance-report"
            element={<VendorPerformanceReport/>}
          />

          <Route
            path="/reports/vendor-dependency-risk-report"
            element={<VendorDependencyRiskReport/>}
          />

          <Route
            path="/reports/cross-sell-intelligence"
            element={<CrossSellIntelligenceReport />}
          />

          <Route

          path="/reports/revenue-leakage"

          element={
          <RevenueLeakageReport />
          }

          />

          <Route

          path="/reports/standard-rate-vs-actual-rate"

          element={
          <StandardRateVsActualRateReport />
          }

          />


          <Route
          path="/reports/vendor-price-variance"
          element={
          <VendorPriceVarianceReport />
          }
          />


          

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default App