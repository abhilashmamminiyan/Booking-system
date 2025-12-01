"use client";

import { useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ToastMessage({ message }: { message: string }) {
  const toastRef = useRef<any>(null);

  const toastClass = message.toLowerCase().includes("success")
  ? "text-bg-success"
  : "text-bg-danger";

  useEffect(() => {
    // @ts-ignore
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then(({ Toast }) => {
      const toast = new Toast(toastRef.current);
      toast.show();
    });
  }, [message]);

  return (
    <div 
      className={`toast position-fixed bottom-0 end-0 m-3 ${toastClass}`}
      role="alert"
      ref={toastRef}
    >
      <div className="d-flex">
        <div className="toast-body">{message}</div>
        <button 
          type="button" 
          className="btn-close btn-close-white me-2 m-auto" 
          data-bs-dismiss="toast"
        ></button>
      </div>
    </div>
  );
}
