import React from 'react'
import "./Header.css"

function Header({ isInvoiceOpen, setIsInvoiceOpen }) {
  return (
    <>
      <div className="header-container">
        <h1 className="name">Invoices</h1>
        <span className="filter">
          Filter by status <p className="v">v</p>
        </span>
        <button onClick={() => setIsInvoiceOpen(true)} className="new-inv">
          New Invoice
        </button>
      </div>
    </>
  );
}

export default Header