'use client';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ToastProvider = (): React.ReactElement => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      style={{ zIndex: 9999 }}
    />
  );
};

export default ToastProvider;
