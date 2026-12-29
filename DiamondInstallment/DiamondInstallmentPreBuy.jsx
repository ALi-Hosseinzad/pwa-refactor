import DiamondInstallment from "./DiamondInstallment";
import { PRODUCT_TYPE } from "./constants/productConfig";

// روت /installment-pre-buy
const DiamondInstallmentPreBuy = () => (
  <DiamondInstallment productType={PRODUCT_TYPE.preBuy} />
);

export default DiamondInstallmentPreBuy;
