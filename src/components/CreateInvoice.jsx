import React, { useState } from 'react'
import './CreateInvoice.css';

function CreateInvoice({ isInvoiceOpen }) {
  const [items, setItems] = useState([
    { id: 1, name: '', qty: '', price: '' },
    { id: 2, name: '', qty: '', price: '' }
  ]);

  const addNewItem = () => {
    setItems([...items, { id: Date.now(), name: '', qty: '', price: '' }]);
  };

  const handleChange = (id, field, value) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  return (
    <div className={`invoiceSchema ${isInvoiceOpen ? "open" : ""}`}>
      <h1 className="newInvoice">New Invoice</h1>
      <h3 className="billFrom">Bill From</h3>
      <input
        className="streetAddress"
        type="text"
        placeholder="Street Address"
      />
      <div className="row-1">
        <input className="city" type="text" placeholder="City" />
        <input className="postCode" type="text" placeholder="Post Code" />
        <input className="country" type="text" placeholder="Country" />
      </div>
      <h3 className="billTo">Bill To</h3>
      <div className="clientInfo">
        <input className="clientName" type="text" placeholder="Client Name" />
        <input
          className="clientEmail"
          type="email"
          placeholder="Client Email"
        />
      </div>
      <div className="clientAddress">
        <input
          className="streetAddress"
          type="text"
          placeholder="Street Address"
        />
      </div>
      <div className="row-2">
        <input className="city" type="text" placeholder="City" />
        <input className="postCode" type="text" placeholder="Post Code" />
        <input className="Country" type="text" placeholder="Country" />
      </div>
      <div className="date-terms">
        <input className="InvoiceDate" type="text" placeholder="Invoice Date" />
        <input
          className="paymentTerms"
          type="text"
          placeholder="Payment Terms"
        />
      </div>
      <input
        className="projectDescription"
        type="text"
        placeholder="Project Description"
      />

      <h2 className="itemList">Item List</h2>
      {items.map((item) => (
        <div key={item.id} className="itemRow">
          <input
            className="itemName"
            type="text"
            placeholder="Item Name"
            value={item.name}
            onChange={(e) => handleChange(item.id, "name", e.target.value)}
          />
          <input
            className="qty"
            type="text"
            placeholder="Qty"
            value={item.qty}
            onChange={(e) => handleChange(item.id, "qty", e.target.value)}
          />
          <input
            className="price"
            type="number"
            placeholder="Price"
            value={item.price}
            onChange={(e) => handleChange(item.id, "price", e.target.value)}
          />
        </div>
      ))}

      <button className="addItem" onClick={addNewItem}>
        + Add New Item
      </button>
      <div className="btn-act">
        <button className="discard" onClick={() => setIsInvoiceOpen(false)}>
          Discard
        </button>

        <div className="btn-right-act">
          <button className="draft">Save as Draft</button>
          <button className="save-send">Save & Send</button>
        </div>
      </div>
    </div>
  );
}

export default CreateInvoice