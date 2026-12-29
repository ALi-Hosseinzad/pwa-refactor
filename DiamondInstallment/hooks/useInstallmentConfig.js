import { createContext, useContext } from "react";
import { PRODUCT_CONFIG, PRODUCT_TYPE } from "../constants/productConfig";

export const InstallmentConfigContext = createContext({
  productType: PRODUCT_TYPE.preBuy,
  config: PRODUCT_CONFIG[PRODUCT_TYPE.preBuy],
});

// نوع محصول و متن‌های فارسی؛ از کامپوننت مشترک بالایی میاد
const useInstallmentConfig = () => useContext(InstallmentConfigContext);

export default useInstallmentConfig;
