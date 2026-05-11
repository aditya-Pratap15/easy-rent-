const DEFAULT_EQUIPMENT = [
  {
    id: "eq1",
    name: "JCB 3DX Backhoe Loader",
    category: "Construction",
    price_per_day: 4500,
    location: "Mumbai, Maharashtra",
    image_url: "https://images.unsplash.com/photo-1579412623023-ec91602dd942?auto=format&fit=crop&q=80&w=400",
    description: "Reliable JCB for heavy duty construction and excavation works.",
    status: "available",
    contact_name: "Rajesh Kumar",
    contact_phone: "+91 98765 43210"
  },
  {
    id: "eq2",
    name: "Caterpillar 320 Excavator",
    category: "Construction",
    price_per_day: 8500,
    location: "Pune, Maharashtra",
    image_url: "https://images.unsplash.com/photo-1589132208151-50e508892f39?auto=format&fit=crop&q=80&w=400",
    description: "High performance excavator for large scale projects.",
    status: "available",
    contact_name: "Suresh Patil",
    contact_phone: "+91 87654 32109"
  },
  {
    id: "eq3",
    name: "Silent Diesel Generator 125kVA",
    category: "Industrial",
    price_per_day: 3500,
    location: "Delhi, NCR",
    image_url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400",
    description: "Powerful and silent generator for events and industrial use.",
    status: "available",
    contact_name: "Amit Sharma",
    contact_phone: "+91 76543 21098"
  },
  {
    id: "eq4",
    name: "Wedding Stage Lighting Rig",
    category: "Events",
    price_per_day: 2500,
    location: "Jaipur, Rajasthan",
    image_url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=400",
    description: "Professional lighting setup for grand weddings and events.",
    status: "available",
    contact_name: "Vikram Singh",
    contact_phone: "+91 65432 10987"
  },
  {
    id: "eq5",
    name: "Forklift 3 Ton - Electric",
    category: "Industrial",
    price_per_day: 1800,
    location: "Bangalore, Karnataka",
    image_url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400",
    description: "Eco-friendly electric forklift for warehouse operations.",
    status: "available",
    contact_name: "Karthik Reddy",
    contact_phone: "+91 54321 09876"
  }
];

export const initLocalData = () => {
  if (typeof window === 'undefined') return;
  
  if (!localStorage.getItem('equipment_list')) {
    localStorage.setItem('equipment_list', JSON.stringify(DEFAULT_EQUIPMENT));
  }
  
  if (!localStorage.getItem('rentals')) {
    localStorage.setItem('rentals', JSON.stringify([]));
  }
};

export const getEquipment = () => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('equipment_list');
  return data ? JSON.parse(data) : DEFAULT_EQUIPMENT;
};

export const getRentals = () => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem('rentals');
  return data ? JSON.parse(data) : [];
};

export const rentEquipment = (item, user) => {
  if (typeof window === 'undefined') return;
  const rentals = getRentals();
  const newRental = {
    ...item,
    rental_id: 'rent_' + Date.now(),
    user_email: user.email,
    rented_at: new Date().toISOString()
  };
  rentals.push(newRental);
  localStorage.setItem('rentals', JSON.stringify(rentals));
};

export const getCurrentUser = () => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const loginUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const logoutUser = () => {
  localStorage.removeItem('currentUser');
};

export const addEquipment = (item) => {
  if (typeof window === 'undefined') return;
  const equipment = getEquipment();
  const newItem = {
    ...item,
    id: 'eq_' + Date.now(),
    status: 'available'
  };
  equipment.push(newItem);
  localStorage.setItem('equipment_list', JSON.stringify(equipment));
  return newItem;
};
