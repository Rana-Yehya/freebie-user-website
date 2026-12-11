export type OrderStatus = "Draft" | "New" | "In production" | "Ready to ship" | "Delivered" | "Awaiting approval" | "Partially cancelled" | "Cancelled";
export type Order = { id: string; customer: string; initials: string; date: string; items: string; total: number; payment: "Paid" | "Partial" | "Pending" | "COD"; status: OrderStatus; channel: string; city: string };
export type Customer = { id: string; name: string; initials: string; email: string; phone: string; city: string; orders: number; spent: number; segment: string };

export const initialOrders: Order[] = [
  {id:"FB-1048",customer:"Mariam Adel",initials:"MA",date:"Jun 24, 2025",items:"Personalized wooden name sign",total:1450,payment:"Paid",status:"In production",channel:"Instagram",city:"Cairo"},
  {id:"FB-1047",customer:"Ahmed Hassan",initials:"AH",date:"Jun 24, 2025",items:"Custom gift box",total:2380,payment:"COD",status:"New",channel:"Website",city:"Giza"},
  {id:"FB-1046",customer:"Salma Ibrahim",initials:"SI",date:"Jun 23, 2025",items:"Little artists coloring set",total:680,payment:"Paid",status:"Ready to ship",channel:"Website",city:"Alexandria"},
  {id:"FB-1045",customer:"Nour Mostafa",initials:"NM",date:"Jun 23, 2025",items:"Engraved keepsake box",total:1250,payment:"Pending",status:"Awaiting approval",channel:"WhatsApp",city:"Cairo"},
  {id:"FB-1044",customer:"Omar Khaled",initials:"OK",date:"Jun 22, 2025",items:"Corporate welcome bundle",total:8750,payment:"Paid",status:"Delivered",channel:"Direct",city:"Giza"},
  {id:"FB-1043",customer:"Farah Samir",initials:"FS",date:"Jun 22, 2025",items:"Personalized photo frame",total:890,payment:"COD",status:"In production",channel:"Instagram",city:"Cairo"},
  {id:"FB-1042",customer:"Hana Mahmoud",initials:"HM",date:"Jun 21, 2025",items:"Birthday gift bundle",total:1780,payment:"Paid",status:"Delivered",channel:"Website",city:"Mansoura"},
];
export const initialCustomers: Customer[] = [
  {id:"C-001",name:"Mariam Adel",initials:"MA",email:"mariam.adel@example.com",phone:"+20 100 234 5678",city:"Cairo",orders:8,spent:12450,segment:"Loyal customer"},
  {id:"C-002",name:"Ahmed Hassan",initials:"AH",email:"ahmed.hassan@example.com",phone:"+20 122 456 7890",city:"Giza",orders:3,spent:5820,segment:"Returning"},
  {id:"C-003",name:"Salma Ibrahim",initials:"SI",email:"salma.ibrahim@example.com",phone:"+20 111 876 5432",city:"Alexandria",orders:5,spent:7650,segment:"Returning"},
  {id:"C-004",name:"Nour Mostafa",initials:"NM",email:"nour.mostafa@example.com",phone:"+20 109 345 6789",city:"Cairo",orders:1,spent:1250,segment:"New customer"},
  {id:"C-005",name:"Omar Khaled",initials:"OK",email:"omar.khaled@example.com",phone:"+20 120 654 3210",city:"Giza",orders:12,spent:32800,segment:"Loyal customer"},
  {id:"C-006",name:"Farah Samir",initials:"FS",email:"farah.samir@example.com",phone:"+20 115 234 5678",city:"Cairo",orders:2,spent:2340,segment:"Returning"},
];
export const money = (amount: number) => `EGP ${amount.toLocaleString("en-EG")}`;
export const revenue = [
  {day:"Jun 1",sales:24,profit:12},{day:"Jun 3",sales:32,profit:16},{day:"Jun 5",sales:27,profit:14},{day:"Jun 7",sales:41,profit:22},{day:"Jun 9",sales:36,profit:18},{day:"Jun 11",sales:48,profit:24},{day:"Jun 13",sales:40,profit:21},{day:"Jun 15",sales:53,profit:28},{day:"Jun 17",sales:47,profit:25},{day:"Jun 19",sales:58,profit:31},{day:"Jun 21",sales:52,profit:27},{day:"Jun 23",sales:68,profit:36},{day:"Jun 24",sales:62,profit:33}
];
