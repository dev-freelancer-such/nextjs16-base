import { RequestOptionsInterface } from "@/models/common.model";
import axiosInstance from "@/services/base/axiosInstance";
import { handleError, handleSuccess } from "./common";

export const getRequest = async (
  url: string,
  options?: RequestOptionsInterface
): Promise<object> => {
  const {
    setIsLoading,
    params: optionParams,
    enableFlashMessageSuccess = "",
    enableFlashMessageError = "",
  } = options || {};

  try {
    const params = { ...optionParams };

    const response = await axiosInstance.get(url, { params });

    handleSuccess(enableFlashMessageSuccess);

    return response;
  } catch (err: any) {
    handleError(err, enableFlashMessageError);
    throw err;
  } finally {
    setIsLoading && setIsLoading(false);
  }
};
