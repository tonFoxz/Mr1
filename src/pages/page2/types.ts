export interface Hotel {
  id: string;
  name: string;
  rating: number;
  location: string;
  description: string;
  distance?: string;
  amenities: string[];
  originalPrice: number;
  discountedPrice: number;
  image: string;
  isFlashDeal?: boolean;
  flashDiscount?: string;
  label?: string;
  reviewScore?: number;
  reviewLabel?: string;
  reviewCount?: number;
  statusText?: string;
  freeCancellation?: boolean;
}

export interface FilterOption {
  label: string;
  count?: number;
  checked?: boolean;
}
