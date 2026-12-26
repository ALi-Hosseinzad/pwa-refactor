import html2canvas from "html2canvas";
import { useState } from "react";

const useReceiptShare = (receiptRef, transactionId) => {
  const [open, setOpen] = useState(false);
  const [shareType, setShareType] = useState("image");
  const [error, setError] = useState("");
  const filename = `transaction-result-${transactionId}.png`;

  const generateReceiptBlob = async () => {
    if (!receiptRef.current) throw new Error("Transaction receipt element not found");
    const canvas = await html2canvas(receiptRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    });
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to generate receipt image"));
      }, "image/png");
    });
  };

  const saveAsImage = async () => {
    try {
      const url = URL.createObjectURL(await generateReceiptBlob());
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      setError("خطا در ذخیره تصویر رسید");
    }
  };

  const shareImage = async () => {
    const unsupported = "مرورگر شما از اشتراک گذاری تصویر پشتیبانی نمی‌کند";
    try {
      if (typeof navigator.share !== "function") {
        setError(unsupported);
        return;
      }
      const blob = await generateReceiptBlob();
      const files = [new File([blob], filename, { type: "image/png" })];
      if (!navigator.canShare?.({ files })) {
        setError(unsupported);
        return;
      }
      await navigator.share({ files });
    } catch (exception) {
      if (exception.name !== "AbortError") setError("خطا در اشتراک گذاری تصویر رسید");
    }
  };

  return {
    error,
    clearError: () => setError(""),
    modal: { open, setOpen, shareType, setShareType, shareImage, saveAsImage },
  };
};

export default useReceiptShare;
