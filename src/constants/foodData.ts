export interface FoodItem {
  id: string;
  name: string;
  category: 'Makanan Utama' | 'Minuman' | 'Snack';
  price: number;
  description: string;
  image: string;
  isRecommended?: boolean;
}

export const FOOD_DATA: FoodItem[] = [
  {
    id: '1',
    name: 'Nasi Goreng Spesial',
    category: 'Makanan Utama',
    price: 25000,
    description: 'Nasi goreng bumbu rempah khas dengan telur mata sapi, ayam suwir, dan kerupuk udang.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500',
    isRecommended: true,
  },
  {
    id: '2',
    name: 'Ayam Bakar Madu',
    category: 'Makanan Utama',
    price: 30000,
    description: 'Potongan ayam paha atas yang dibakar dengan olesan madu murni dan sambal terasi.',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500',
    isRecommended: true,
  },
  {
    id: '3',
    name: 'Mie Ayam Bakso',
    category: 'Makanan Utama',
    price: 20000,
    description: 'Mie kenyal dengan topping ayam kecap manis, sawi hijau, dan 2 butir bakso sapi.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500',
  },
  {
    id: '4',
    name: 'Sate Ayam Madura',
    category: 'Makanan Utama',
    price: 28000,
    description: '10 tusuk sate daging ayam empuk dengan siraman bumbu kacang kental dan lontong.',
    image: 'https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=500',
    isRecommended: true,
  },
  {
    id: '5',
    name: 'Es Teh Leci',
    category: 'Minuman',
    price: 12000,
    description: 'Teh melati dingin yang menyegarkan dengan tambahan buah leci asli.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
    isRecommended: true,
  },
  {
    id: '6',
    name: 'Es Kopi Susu Gula Aren',
    category: 'Minuman',
    price: 18000,
    description: 'Perpaduan espresso robusta, susu segar, dan manisnya gula aren asli.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500',
  },
  {
    id: '7',
    name: 'Jus Alpukat Cokelat',
    category: 'Minuman',
    price: 16000,
    description: 'Alpukat mentega yang diblender lembut dengan susu kental manis cokelat.',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500',
  },
  {
    id: '8',
    name: 'Kentang Goreng Crispy',
    category: 'Snack',
    price: 15000,
    description: 'Kentang goreng renyah disajikan hangat dengan saus sambal dan mayones.',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500',
    isRecommended: true,
  },
  {
    id: '9',
    name: 'Pisang Bakar Cokelat Keju',
    category: 'Snack',
    price: 17000,
    description: 'Pisang raja manis yang dibakar dengan mentega, ditaburi meses cokelat dan keju parut.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500',
  },
  {
    id: '10',
    name: 'Tahu Crispy Cabai Garam',
    category: 'Snack',
    price: 14000,
    description: 'Potongan tahu putih goreng tepung yang renyah dengan tumisan bawang putih dan cabai.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
  },
];