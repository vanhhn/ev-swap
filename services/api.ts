import AsyncStorage from "@react-native-async-storage/async-storage";

// API Base Configuration
// Choose the appropriate URL based on your setup:

// For physical device on same network:
const API_BASE_URL = "http://192.168.1.9:3000";

// For Android emulator:
// const API_BASE_URL = "http://10.0.2.2:3000";

// For iOS simulator or web:
// const API_BASE_URL = "http://localhost:3000";

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface LoginResponse {
  token: string;
  customer: {
    id: number;
    username: string;
    fullName: string;
    phone: string;
    email: string;
    currentBatteryUid: string | null;
    totalSwaps: number;
    balance?: number;
  };
}

export interface Station {
  id: number;
  name: string;
  location: string;
  status: string;
  totalSlots: number;
  availableSlots: number;
  latitude?: number;
  longitude?: number;
  distance?: number;
}

export interface Transaction {
  id: number;
  stationName: string;
  oldBatteryUid: string | null;
  newBatteryUid: string | null;
  status: string;
  transactionTime: string;
  completedTime: string | null;
  cost?: number;
}

export interface SlotInfo {
  id: number;
  slotNumber: number;
  status: string;
  isBatteryPresent: boolean;
  isLocked: boolean;
  batteryUid: string | null;
  chargeLevel: number | null;
}

export interface StationDetails extends Station {
  slots: SlotInfo[];
}

// API Client Class
class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.loadToken();
  }

  // Load token from storage
  private async loadToken() {
    try {
      const token = await AsyncStorage.getItem("authToken");
      this.token = token;
    } catch (error) {
      console.error("Error loading token:", error);
    }
  }

  // Save token to storage
  private async saveToken(token: string) {
    try {
      await AsyncStorage.setItem("authToken", token);
      this.token = token;
    } catch (error) {
      console.error("Error saving token:", error);
    }
  }

  // Remove token from storage
  private async removeToken() {
    try {
      await AsyncStorage.removeItem("authToken");
      this.token = null;
    } catch (error) {
      console.error("Error removing token:", error);
    }
  }

  // Generic HTTP request method
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      console.log("🚀 API Request:", url, options.method || "GET");

      const headers: any = {
        "Content-Type": "application/json",
        ...options.headers,
      };

      // Add authorization header if token exists
      if (this.token) {
        headers.Authorization = `Bearer ${this.token}`;
      }

      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log("📡 Response status:", response.status);

      const data = await response.json();
      console.log("📦 Response data:", data);

      if (!response.ok) {
        console.error("❌ API Error:", data);
        throw new Error(
          data.message || `HTTP error! status: ${response.status}`
        );
      }

      return data;
    } catch (error) {
      console.error("💥 API Request Error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.error("🔍 Error details:", errorMessage);

      return {
        success: false,
        message: errorMessage,
        error: errorMessage,
      };
    }
  }

  // Authentication APIs
  async register(userData: {
    username: string;
    password: string;
    fullName: string;
    phone?: string;
    email?: string;
  }): Promise<ApiResponse> {
    return this.request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: {
    username: string;
    password: string;
  }): Promise<ApiResponse<LoginResponse>> {
    const response = await this.request<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });

    if (response.success && response.data?.token) {
      await this.saveToken(response.data.token);
    }

    return response;
  }

  async logout(): Promise<void> {
    await this.removeToken();
  }

  // Customer Profile APIs
  async getProfile(): Promise<ApiResponse> {
    return this.request("/api/me/profile");
  }

  async getHistory(): Promise<ApiResponse<Transaction[]>> {
    return this.request("/api/me/history");
  }

  async updateProfile(profileData: {
    fullName?: string;
    phone?: string;
    email?: string;
  }): Promise<ApiResponse> {
    return this.request("/api/me/profile", {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  }

  async topUpBalance(amount: number): Promise<ApiResponse> {
    return this.request("/api/me/topup", {
      method: "POST",
      body: JSON.stringify({ amount }),
    });
  }

  // Station APIs
  async getStations(): Promise<ApiResponse<Station[]>> {
    return this.request("/api/stations");
  }

  async getStationDetails(
    stationId: number
  ): Promise<ApiResponse<StationDetails>> {
    return this.request(`/api/stations/${stationId}`);
  }

  async getNearbyStations(
    latitude: number,
    longitude: number,
    radius: number = 10
  ): Promise<ApiResponse<Station[]>> {
    return this.request(
      `/api/stations/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`
    );
  }

  // Transaction APIs
  async startBatterySwap(stationId: number): Promise<
    ApiResponse<{
      transactionId: number;
      assignedSlot: number;
      newBatteryUid: string;
      status: string;
    }>
  > {
    return this.request("/api/transactions/start-swap", {
      method: "POST",
      body: JSON.stringify({ stationId }),
    });
  }

  async confirmBatterySwap(
    transactionId: number,
    oldBatteryUid: string
  ): Promise<ApiResponse> {
    return this.request("/api/transactions/confirm-swap", {
      method: "POST",
      body: JSON.stringify({ transactionId, oldBatteryUid }),
    });
  }

  async cancelBatterySwap(transactionId: number): Promise<ApiResponse> {
    return this.request("/api/transactions/cancel-swap", {
      method: "POST",
      body: JSON.stringify({ transactionId }),
    });
  }

  async getTransactionStatus(transactionId: number): Promise<ApiResponse> {
    return this.request(`/api/transactions/${transactionId}/status`);
  }

  // Feedback APIs
  async sendFeedback(feedbackData: {
    content: string;
    rating: number;
  }): Promise<ApiResponse> {
    return this.request("/api/feedback", {
      method: "POST",
      body: JSON.stringify(feedbackData),
    });
  }

  // Utility Methods
  isAuthenticated(): boolean {
    return this.token !== null;
  }

  getToken(): string | null {
    return this.token;
  }
}

// Create singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export individual API functions for easier use
export const authAPI = {
  register: (userData: Parameters<typeof apiClient.register>[0]) =>
    apiClient.register(userData),
  login: (credentials: Parameters<typeof apiClient.login>[0]) =>
    apiClient.login(credentials),
  logout: () => apiClient.logout(),
};

export const customerAPI = {
  getProfile: () => apiClient.getProfile(),
  getHistory: () => apiClient.getHistory(),
  updateProfile: (data: Parameters<typeof apiClient.updateProfile>[0]) =>
    apiClient.updateProfile(data),
  topUpBalance: (amount: number) => apiClient.topUpBalance(amount),
};

export const stationAPI = {
  getStations: () => apiClient.getStations(),
  getStationDetails: (id: number) => apiClient.getStationDetails(id),
  getNearbyStations: (lat: number, lng: number, radius?: number) =>
    apiClient.getNearbyStations(lat, lng, radius),
};

export const transactionAPI = {
  startBatterySwap: (stationId: number) =>
    apiClient.startBatterySwap(stationId),
  confirmBatterySwap: (transactionId: number, oldBatteryUid: string) =>
    apiClient.confirmBatterySwap(transactionId, oldBatteryUid),
  cancelBatterySwap: (transactionId: number) =>
    apiClient.cancelBatterySwap(transactionId),
  getTransactionStatus: (transactionId: number) =>
    apiClient.getTransactionStatus(transactionId),
};

export const feedbackAPI = {
  sendFeedback: (data: Parameters<typeof apiClient.sendFeedback>[0]) =>
    apiClient.sendFeedback(data),
};

export default apiClient;
