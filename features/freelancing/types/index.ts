export interface FreelancerOrder {
  id: string;
  customerName: string;
  serviceName: string;
  date: string;
  time: string;
  price: string;
  status: "PENDING" | "ACCEPTED" | "COMPLETED" | "CANCELLED";
  address?: string;
  customerPhone?: string;
}

export interface FreelancerProfile {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  totalEarnings: string;
  completedOrders: number;
}
