import { RequestOptionsInterface } from "@/models/common.model";
import axiosInstance from "@/services/base/axiosInstance";
import { handleError, handleSuccess } from "./common";

export const deleteRequest = async (
  url: string,
  options?: RequestOptionsInterface
): Promise<object> => {
  const {
    setIsLoading,
    data,
    params: optionParams,
    enableFlashMessageSuccess = "",
    enableFlashMessageError = "",
  } = options || {};

  try {
    // Prepare request config
    const params = { ...optionParams };

    // Authorization header sẽ được tự động thêm bởi axios interceptor
    // Make request
    const response = await axiosInstance.delete(url, { data, params });

    // Handle success
    handleSuccess(enableFlashMessageSuccess);

    return response;
  } catch (err: any) {
    // Handle error
    handleError(err, enableFlashMessageError);
    throw err;
  } finally {
    // Cleanup
    setIsLoading?.(false);
  }
};
