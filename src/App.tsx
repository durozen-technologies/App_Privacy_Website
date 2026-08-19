import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Policy from './pages/Policy';
import DuroTrackerPolicy from './pages/DuroTrackerPolicy';
import BroilerTraderPolicy from './pages/BroilerTraderPolicy';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="policy" element={<Policy />} />
          <Route path="durotracker/privacy" element={<DuroTrackerPolicy />} />
          <Route path="broliertrader/privacy" element={<BroilerTraderPolicy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
