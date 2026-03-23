import {BrowserRouter as Router, Routes, Route, useParams} from 'react-router';
import NavMenu from "./NavMenu.jsx"
import SCPDetails from './scpDetails.jsx';
import SCPList from './SCPList.jsx';


const ScpDetailsWrapper = () => {
  const params = useParams();
  const scp_id = params.scp_id;

  return <SCPDetails scp_id={scp_id} />;
}

export default function App() {
  return (
    <Router>
      <div>
        <NavMenu />
        <Routes>
          <Route path="/" element={<SCPList />} />
          <Route path="/scps/:scp_id" element={<ScpDetailsWrapper />} />
        </Routes>
      </div>
    </Router>
  );
}

