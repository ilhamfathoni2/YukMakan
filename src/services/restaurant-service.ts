import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  image: string;
  categories: string[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
}

// Mock Data
export const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: "Sate Khas Senayan",
    rating: 4.8,
    deliveryTime: "25-30 min",
    image: "https://images.unsplash.com/photo-1562607635-4608ff48a859?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    categories: ["Indonesian", "Satay"],
  },
  {
    id: '2',
    name: "Nasi Padang Garuda",
    rating: 4.9,
    deliveryTime: "15-20 min",
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    categories: ["Padang", "Rice"],
  },
  {
    id: '3',
    name: "Ayam Geprek Bensu",
    rating: 4.5,
    deliveryTime: "30-45 min",
    image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop",
    categories: ["Spicy", "Chicken"],
  }
];

export const mockMenu: MenuItem[] = [
  {
    id: 'm1',
    restaurantId: '1',
    name: "Sate Ayam Madura",
    description: "Tender chicken skewers with sweet peanut sauce",
    price: 35000,
    image: "https://images.unsplash.com/photo-1620088694138-0475bc8fef83?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    popular: true,
  },
  {
    id: 'm2',
    restaurantId: '1',
    name: "Lontong Sayur",
    description: "Rice cakes in coconut milk soup, boiled egg",
    price: 25000,
    image: "https://images.unsplash.com/photo-1707270686208-5d1fc168dd7b?q=80&w=922&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 'm3',
    restaurantId: '1',
    name: "Es Teh Manis",
    description: "Sweet iced tea",
    price: 8000,
    image: "https://images.unsplash.com/photo-1741241858511-13978ec7a067?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 'm21',
    restaurantId: '2',
    name: "Sate Ayam Madura",
    description: "Tender chicken skewers with sweet peanut sauce",
    price: 35000,
    image: "https://images.unsplash.com/photo-1620088694138-0475bc8fef83?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    popular: true,
  },
  {
    id: 'm22',
    restaurantId: '2',
    name: "Lontong Sayur",
    description: "Rice cakes in coconut milk soup, boiled egg",
    price: 25000,
    image: "https://images.unsplash.com/photo-1707270686208-5d1fc168dd7b?q=80&w=922&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 'm23',
    restaurantId: '2',
    name: "Es Teh Manis",
    description: "Sweet iced tea",
    price: 8000,
    image: "https://images.unsplash.com/photo-1741241858511-13978ec7a067?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 'm31',
    restaurantId: '3',
    name: "Sate Ayam Madura",
    description: "Tender chicken skewers with sweet peanut sauce",
    price: 35000,
    image: "https://images.unsplash.com/photo-1620088694138-0475bc8fef83?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    popular: true,
  },
  {
    id: 'm32',
    restaurantId: '3',
    name: "Lontong Sayur",
    description: "Rice cakes in coconut milk soup, boiled egg",
    price: 25000,
    image: "https://images.unsplash.com/photo-1707270686208-5d1fc168dd7b?q=80&w=922&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 'm33',
    restaurantId: '3',
    name: "Es Teh Manis",
    description: "Sweet iced tea",
    price: 8000,
    image: "https://images.unsplash.com/photo-1741241858511-13978ec7a067?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }
];

export const restaurantService = {
  getRestaurants: async (): Promise<Restaurant[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(mockRestaurants), 500));
  },
  getRestaurantById: async (id: string): Promise<Restaurant | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(mockRestaurants.find(r => r.id === id)), 500));
  },
  getMenuByRestaurantId: async (id: string): Promise<MenuItem[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(mockMenu.filter(m => m.restaurantId === id)), 500));
  }
};
