import DiamondInstallment from "./DiamondInstallment";
import { PRODUCT_TYPE } from "./constants/productConfig";

// روت /cash-loan
const DiamondInstallmentCashLoan = () => (
  <DiamondInstallment productType={PRODUCT_TYPE.cashLoan} />
);

export default DiamondInstallmentCashLoan;
