import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';   // ← أضف
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';
import "react-image-crop/dist/ReactCrop.css";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>              {/* ← أضف */}
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>             {/* ← أضف */}
  </React.StrictMode>
);