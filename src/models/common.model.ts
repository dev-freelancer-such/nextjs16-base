import { TypeOfListEnums } from "@/enums/common.enum";

export interface AuthService {
  refreshToken: () => Promise<{ access_token?: string }>;
  getAccessToken: () => string | null;
}

export interface RequestOptionsInterface {
  data?: object;
  params?: object;
  isFormData?: boolean;
  enableFlashMessageSuccess?: string;
  enableFlashMessageError?: string;
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
  userId?: string;
}

export interface TypeOfListInterface {
  key: TypeOfListEnums;
  value: TypeOfListEnums;
  label: string;
  icon: React.ReactNode;
}
