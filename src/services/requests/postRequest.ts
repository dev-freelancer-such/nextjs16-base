import { RequestOptionsInterface } from "@/models/common.model";
import axiosInstance from "@/services/base/axiosInstance";
import { handleError, handleSuccess } from "./common";

export const postRequest = async (
  url: string,
  options?: RequestOptionsInterface
): Promise<object> => {
  const {
    setIsLoading,
    data,
    params: optionParams,
    isFormData = false,
    enableFlashMessageSuccess = "",
    enableFlashMessageError = "",
  } = options || {};

  try {
    // Prepare request config
    const params = { ...optionParams };
    const headers: Record<string, string> = {};

    // Set Content-Type cho form data, JSON sẽ được axios tự động set
    if (isFormData) {
      headers["Content-Type"] = "multipart/form-data";
    }

    // Authorization header sẽ được tự động thêm bởi axios interceptor
    // Make request
    const response = await axiosInstance.post(url, data, { params, headers });
    // Handle success
    handleSuccess(enableFlashMessageSuccess);

    return response;
  } catch (err: any) {
    //handle error toast
    handleError(err, enableFlashMessageError);
    throw err;
  } finally {
    // Cleanup
    setIsLoading?.(false);
  }
};
