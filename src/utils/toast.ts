"use client";

import toast from "react-hot-toast";

// ==========================================
// SUCCESS NOTIFICATION
// ==========================================

export const successMsg = (
  message: string = "Operation completed successfully!"
) => {
  return toast.success(message);
};

// ==========================================
// ERROR NOTIFICATION
// ==========================================

export const errorMsg = (
  message: string = "Something went wrong!"
) => {
  return toast.error(message);
};

// ==========================================
// WARNING NOTIFICATION
// ==========================================

export const warningMsg = (message: string) => {
  return toast(message, {
    icon: "⚠️",
    duration: 4000,
    style: {
      background: "#FFFBEB",
      color: "#92400E",
      border: "1px solid #FDE68A",
    },
  });
};

// ==========================================
// INFORMATION NOTIFICATION
// ==========================================

export const infoMsg = (message: string) => {
  return toast(message, {
    icon: "ℹ️",
    duration: 4000,
    style: {
      background: "#EFF6FF",
      color: "#1E40AF",
      border: "1px solid #BFDBFE",
    },
  });
};

// ==========================================
// LOADING NOTIFICATION
// ==========================================

export const loadingMsg = (
  message: string = "Please wait..."
) => {
  return toast.loading(message);
};

// ==========================================
// DISMISS NOTIFICATION
// ==========================================

export const dismissMsg = (toastId?: string) => {
  toast.dismiss(toastId);
};

// ==========================================
// UPDATE LOADING TO SUCCESS OR ERROR
// ==========================================

export const updateSuccessMsg = (
  toastId: string,
  message: string
) => {
  return toast.success(message, {
    id: toastId,
  });
};

export const updateErrorMsg = (
  toastId: string,
  message: string
) => {
  return toast.error(message, {
    id: toastId,
  });
};

// ==========================================
// PROMISE NOTIFICATION
// ==========================================

interface PromiseMessages {
  loading: string;
  success: string;
  error: string;
}

export const promiseMsg = <T>(
  promise: Promise<T>,
  messages: PromiseMessages
): Promise<T> => {
  return toast.promise(promise, messages);
};