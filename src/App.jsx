import Layout from "./components/layout/Layout";
import {Route,Routes} from "react-router-dom"
// import Dashboard from "./pages/Dashboard/Dashboard";
import VisitorsList from "./pages/Visitors/VisitorsList";
import AddVisitors from "./pages/Visitors/AddVisitors";
import Dashboard from "./pages/Dashboard/Dashboard";
import VisitorInfoView from "./pages/Visitors/visitorInfoView";
import EditVisitor from "./pages/Visitors/EditVisitor";

function App() {
  return (
    <Layout>
      <Routes>
     {/* <Route path="/" element={<Dashboard/>} /> */}
      <Route path="/" element={<Dashboard />} />
     <Route path="/visitors" element={<VisitorsList />} />
        <Route path="/add-visitor" element={<AddVisitors />} />
        <Route path="/visitors" element={<VisitorInfoView />} />
        <Route path="/edit-visitor/:id" element={<EditVisitor />} />
   </Routes>
    </Layout>
  );
}

export default App;