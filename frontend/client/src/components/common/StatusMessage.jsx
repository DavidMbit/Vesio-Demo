import React from "react";
import { Icon } from "./Icon.jsx";

export function StatusMessage({ message, type = "" }) {
  if (!message) return null;
  return <div className={`status-message ${type}`} role={type === "error" ? "alert" : "status"}><Icon name={type === "error" ? "close" : "check"} size={16} /><span>{message}</span></div>;
}
