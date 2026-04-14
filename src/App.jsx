import './App.css'
import Header from './components/Header.jsx';
import Maincont from './components/Maincont.jsx';
import Sidebar from './components/Sidebar.jsx';
import CreateInvoice from './components/CreateInvoice.jsx';
import { useState } from 'react';

function App() {
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);


  const handleToggleTheme = () => {
    document.body.classList.toggle('dark')
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Header isInvoiceOpen={isInvoiceOpen} setIsInvoiceOpen={setIsInvoiceOpen} />
        {isInvoiceOpen && (
          <div style={{ display: "flex", justifyContent: "center", padding: "24px" }}>
            <CreateInvoice isInvoiceOpen={isInvoiceOpen} setIsInvoiceOpen={setIsInvoiceOpen} />
          </div>
        )}
        <Maincont />
      </div>
    </div>
  );
}

export default App
