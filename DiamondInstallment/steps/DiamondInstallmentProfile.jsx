import { useMutation } from "@tanstack/react-query";
import HeaderBar from "components/headerBar/HeaderBar";
import useDiamondInstallmentStore from "stores/diamondInstallment.store";
import { postDiamondInstallmentProfileApi } from "../constants/mockServices";
import useInstallmentConfig from "../hooks/useInstallmentConfig";
import ProfileForm from "../../UserProfile/components/ProfileForm";
import { getStepByStage } from "../utils/helperFunctions";

const DiamondInstallmentProfile = () => {
  const { setData } = useDiamondInstallmentStore();
  const { config } = useInstallmentConfig();

  const { mutate: saveProfile, isPending } = useMutation({
    mutationFn: postDiamondInstallmentProfileApi,
    onSuccess: (res) => {
      setData({
        prevStep: 2,
        step: getStepByStage(res?.data?.data?.nextStage),
      });
    },
  });

  const handleBack = () => {
    setData({ step: 1 });
  };

  return (
    <>
      <HeaderBar title={config.profileHeader} onClickRightIcon={handleBack} />
      <ProfileForm loading={isPending} onSubmit={saveProfile} />
    </>
  );
};

export default DiamondInstallmentProfile;
