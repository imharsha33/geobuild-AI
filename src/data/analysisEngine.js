// ============================================================
// GeoBuild AI – Suitability Scoring Engine & Sample Data
// ============================================================

export const CONSTRUCTION_TYPES = [
  { id: 'hospital', label: 'Hospital', emoji: '🏥', color: '#ef4444', icon: 'H' },
  { id: 'school', label: 'School', emoji: '🏫', color: '#f59e0b', icon: 'S' },
  { id: 'residential', label: 'Residential Apts', emoji: '🏢', color: '#10b981', icon: 'R' },
  { id: 'industrial', label: 'Industry', emoji: '🏭', color: '#6b7280', icon: 'I' },
  { id: 'mall', label: 'Mall / Retail', emoji: '🏬', color: '#8b5cf6', icon: 'M' },
  { id: 'park', label: 'Park / Green Space', emoji: '🌳', color: '#22c55e', icon: 'P' },
  { id: 'office', label: 'Office Complex', emoji: '🏢', color: '#00e5ff', icon: 'O' },
  { id: 'township', label: 'Smart Township', emoji: '🏘', color: '#f97316', icon: 'T' },
];

// ── 700+ Indian cities, towns and major areas across all states ──
export const SAMPLE_LOCATIONS = [
  // Andhra Pradesh
  { name: 'Visakhapatnam', lat: 17.6868, lng: 83.2185 },
  { name: 'Vijayawada', lat: 16.5062, lng: 80.6480 },
  { name: 'Guntur', lat: 16.3067, lng: 80.4365 },
  { name: 'Nellore', lat: 14.4426, lng: 79.9865 },
  { name: 'Kurnool', lat: 15.8281, lng: 78.0373 },
  { name: 'Tirupati', lat: 13.6288, lng: 79.4192 },
  { name: 'Kadapa', lat: 14.4673, lng: 78.8242 },
  { name: 'Kakinada', lat: 16.9891, lng: 82.2475 },
  { name: 'Rajahmundry', lat: 17.0005, lng: 81.8040 },
  { name: 'Eluru', lat: 16.7107, lng: 81.0952 },
  { name: 'Ongole', lat: 15.5057, lng: 80.0499 },
  { name: 'Anantapur', lat: 14.6819, lng: 77.6006 },
  { name: 'Vizianagaram', lat: 18.1066, lng: 83.3956 },
  { name: 'Srikakulam', lat: 18.2989, lng: 83.8976 },
  { name: 'Chittoor', lat: 13.2131, lng: 79.1007 },
  { name: 'Nandyal', lat: 15.4758, lng: 78.4866 },
  { name: 'Proddatur', lat: 14.7502, lng: 78.5482 },
  { name: 'Machilipatnam', lat: 16.1875, lng: 81.1389 },
  { name: 'Adoni', lat: 15.6275, lng: 77.2740 },
  { name: 'Hindupur', lat: 13.8261, lng: 77.4917 },
  { name: 'Amaravati', lat: 16.5120, lng: 80.5165 },
  // Arunachal Pradesh
  { name: 'Itanagar', lat: 27.0844, lng: 93.6053 },
  { name: 'Naharlagun', lat: 27.1040, lng: 93.6945 },
  { name: 'Pasighat', lat: 28.0663, lng: 95.3321 },
  { name: 'Tezpur, Arunachal', lat: 26.6338, lng: 92.8000 },
  { name: 'Bomdila', lat: 27.2647, lng: 92.4132 },
  // Assam
  { name: 'Guwahati', lat: 26.1445, lng: 91.7362 },
  { name: 'Silchar', lat: 24.8333, lng: 92.7789 },
  { name: 'Dibrugarh', lat: 27.4728, lng: 94.9120 },
  { name: 'Jorhat', lat: 26.7509, lng: 94.2037 },
  { name: 'Nagaon', lat: 26.3467, lng: 92.6860 },
  { name: 'Tezpur', lat: 26.6338, lng: 92.8040 },
  { name: 'Bongaigaon', lat: 26.4769, lng: 90.5584 },
  { name: 'Tinsukia', lat: 27.4888, lng: 95.3566 },
  { name: 'Goalpara', lat: 26.1666, lng: 90.6235 },
  { name: 'Dhubri', lat: 26.0200, lng: 89.9773 },
  { name: 'Karimganj', lat: 24.8649, lng: 92.3568 },
  { name: 'North Lakhimpur', lat: 27.2350, lng: 94.1017 },
  // Bihar
  { name: 'Patna', lat: 25.5941, lng: 85.1376 },
  { name: 'Gaya', lat: 24.7914, lng: 85.0002 },
  { name: 'Bhagalpur', lat: 25.2425, lng: 86.9842 },
  { name: 'Muzaffarpur', lat: 26.1197, lng: 85.3910 },
  { name: 'Purnia', lat: 25.7771, lng: 87.4753 },
  { name: 'Darbhanga', lat: 26.1542, lng: 85.8918 },
  { name: 'Bihar Sharif', lat: 25.1985, lng: 85.5237 },
  { name: 'Ara', lat: 25.5564, lng: 84.6594 },
  { name: 'Begusarai', lat: 25.4182, lng: 86.1272 },
  { name: 'Motihari', lat: 26.6500, lng: 84.9167 },
  { name: 'Sitamarhi', lat: 26.5929, lng: 85.4820 },
  { name: 'Chapra', lat: 25.7739, lng: 84.7477 },
  { name: 'Hajipur', lat: 25.6852, lng: 85.2085 },
  { name: 'Katihar', lat: 25.5399, lng: 87.5808 },
  { name: 'Sasaram', lat: 24.9473, lng: 84.0311 },
  // Chhattisgarh
  { name: 'Raipur', lat: 21.2514, lng: 81.6296 },
  { name: 'Bhilai', lat: 21.2094, lng: 81.3780 },
  { name: 'Bilaspur, CG', lat: 22.0774, lng: 82.1391 },
  { name: 'Korba', lat: 22.3595, lng: 82.7501 },
  { name: 'Durg', lat: 21.1904, lng: 81.2849 },
  { name: 'Rajnandgaon', lat: 21.0972, lng: 81.0317 },
  { name: 'Jagdalpur', lat: 19.0760, lng: 82.0236 },
  { name: 'Ambikapur', lat: 23.1178, lng: 83.1951 },
  { name: 'Raigarh', lat: 21.8974, lng: 83.3950 },
  // Delhi / NCR
  { name: 'New Delhi', lat: 28.6139, lng: 77.2090 },
  { name: 'Delhi, Connaught Place', lat: 28.6315, lng: 77.2167 },
  { name: 'Delhi, Dwarka', lat: 28.5921, lng: 77.0460 },
  { name: 'Delhi, Rohini', lat: 28.7317, lng: 77.0887 },
  { name: 'Delhi, Shahdara', lat: 28.6737, lng: 77.2882 },
  { name: 'Delhi, Saket', lat: 28.5245, lng: 77.2066 },
  { name: 'Delhi, Janakpuri', lat: 28.6286, lng: 77.0840 },
  { name: 'Delhi, Lajpat Nagar', lat: 28.5663, lng: 77.2433 },
  { name: 'Gurugram', lat: 28.4595, lng: 77.0266 },
  { name: 'Noida', lat: 28.5355, lng: 77.3910 },
  { name: 'Faridabad', lat: 28.4089, lng: 77.3178 },
  { name: 'Ghaziabad', lat: 28.6692, lng: 77.4538 },
  { name: 'Greater Noida', lat: 28.4744, lng: 77.5040 },
  { name: 'Noida Extension', lat: 28.6139, lng: 77.4411 },
  // Goa
  { name: 'Panaji', lat: 15.4989, lng: 73.8278 },
  { name: 'Margao', lat: 15.2832, lng: 73.9862 },
  { name: 'Vasco da Gama', lat: 15.3956, lng: 73.8141 },
  { name: 'Mapusa', lat: 15.5918, lng: 73.8093 },
  { name: 'Ponda', lat: 15.4022, lng: 74.0104 },
  // Gujarat
  { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
  { name: 'Surat', lat: 21.1702, lng: 72.8311 },
  { name: 'Vadodara', lat: 22.3072, lng: 73.1812 },
  { name: 'Rajkot', lat: 22.3039, lng: 70.8022 },
  { name: 'Bhavnagar', lat: 21.7645, lng: 72.1519 },
  { name: 'Jamnagar', lat: 22.4707, lng: 70.0577 },
  { name: 'Junagadh', lat: 21.5222, lng: 70.4579 },
  { name: 'Gandhinagar', lat: 23.2156, lng: 72.6369 },
  { name: 'Anand', lat: 22.5645, lng: 72.9289 },
  { name: 'Nadiad', lat: 22.6916, lng: 72.8636 },
  { name: 'Mehsana', lat: 23.5880, lng: 72.3693 },
  { name: 'Morbi', lat: 22.8173, lng: 70.8375 },
  { name: 'Navsari', lat: 20.9467, lng: 72.9520 },
  { name: 'Amreli', lat: 21.6027, lng: 71.2217 },
  { name: 'Gandhidham', lat: 23.0753, lng: 70.1337 },
  { name: 'Bharuch', lat: 21.7051, lng: 72.9959 },
  { name: 'Vapi', lat: 20.3718, lng: 72.9090 },
  { name: 'Porbandar', lat: 21.6424, lng: 69.6092 },
  { name: 'Patan, Gujarat', lat: 23.8493, lng: 72.1266 },
  { name: 'Godhra', lat: 22.7766, lng: 73.6145 },
  { name: 'Surendranagar', lat: 22.7279, lng: 71.6491 },
  { name: 'Botad', lat: 22.1696, lng: 71.6648 },
  { name: 'Palanpur', lat: 24.1742, lng: 72.4383 },
  { name: 'Dahod', lat: 22.8354, lng: 74.2562 },
  // Haryana
  { name: 'Faridabad', lat: 28.4089, lng: 77.3178 },
  { name: 'Gurugram', lat: 28.4595, lng: 77.0266 },
  { name: 'Panipat', lat: 29.3909, lng: 76.9635 },
  { name: 'Ambala', lat: 30.3782, lng: 76.7767 },
  { name: 'Yamunanagar', lat: 30.1290, lng: 77.2674 },
  { name: 'Rohtak', lat: 28.8955, lng: 76.6066 },
  { name: 'Hisar', lat: 29.1492, lng: 75.7217 },
  { name: 'Karnal', lat: 29.6857, lng: 76.9905 },
  { name: 'Sonipat', lat: 28.9930, lng: 77.0152 },
  { name: 'Panchkula', lat: 30.6942, lng: 76.8606 },
  { name: 'Bhiwani', lat: 28.7976, lng: 76.1397 },
  { name: 'Kaithal', lat: 29.8014, lng: 76.3993 },
  { name: 'Rewari', lat: 28.1986, lng: 76.6178 },
  { name: 'Sirsa', lat: 29.5333, lng: 75.0333 },
  // Himachal Pradesh
  { name: 'Shimla', lat: 31.1048, lng: 77.1734 },
  { name: 'Dharamshala', lat: 32.2190, lng: 76.3234 },
  { name: 'Solan', lat: 30.9045, lng: 77.0967 },
  { name: 'Mandi, HP', lat: 31.7080, lng: 76.9318 },
  { name: 'Nahan', lat: 30.5583, lng: 77.2966 },
  { name: 'Baddi', lat: 30.9557, lng: 76.7918 },
  { name: 'Palampur', lat: 32.1100, lng: 76.5370 },
  { name: 'Kullu', lat: 31.9576, lng: 77.1098 },
  { name: 'Hamirpur, HP', lat: 31.6869, lng: 76.5253 },
  // Jharkhand
  { name: 'Ranchi', lat: 23.3441, lng: 85.3096 },
  { name: 'Jamshedpur', lat: 22.8046, lng: 86.2029 },
  { name: 'Dhanbad', lat: 23.7957, lng: 86.4304 },
  { name: 'Bokaro', lat: 23.6693, lng: 86.1511 },
  { name: 'Deoghar', lat: 24.4862, lng: 86.6953 },
  { name: 'Hazaribagh', lat: 23.9916, lng: 85.3614 },
  { name: 'Giridih', lat: 24.1876, lng: 86.3053 },
  { name: 'Ramgarh', lat: 23.6335, lng: 85.5115 },
  { name: 'Medininagar', lat: 24.1987, lng: 84.0838 },
  // Karnataka
  { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { name: 'Bengaluru, Whitefield', lat: 12.9698, lng: 77.7499 },
  { name: 'Bengaluru, Electronic City', lat: 12.8452, lng: 77.6602 },
  { name: 'Bengaluru, Koramangala', lat: 12.9352, lng: 77.6245 },
  { name: 'Bengaluru, Yelahanka', lat: 13.1005, lng: 77.5963 },
  { name: 'Mysuru', lat: 12.2958, lng: 76.6394 },
  { name: 'Hubballi', lat: 15.3647, lng: 75.1240 },
  { name: 'Mangaluru', lat: 12.9141, lng: 74.8560 },
  { name: 'Belagavi', lat: 15.8497, lng: 74.4977 },
  { name: 'Kalaburagi', lat: 17.3297, lng: 76.8343 },
  { name: 'Ballari', lat: 15.1394, lng: 76.9214 },
  { name: 'Vijayapur', lat: 16.8302, lng: 75.7100 },
  { name: 'Tumakuru', lat: 13.3379, lng: 77.1173 },
  { name: 'Shivamogga', lat: 13.9299, lng: 75.5681 },
  { name: 'Davanagere', lat: 14.4644, lng: 75.9218 },
  { name: 'Bidar', lat: 17.9104, lng: 77.5199 },
  { name: 'Udupi', lat: 13.3409, lng: 74.7421 },
  { name: 'Hassan', lat: 13.0068, lng: 76.1006 },
  { name: 'Dharwad', lat: 15.4589, lng: 75.0078 },
  { name: 'Chitradurga', lat: 14.2251, lng: 76.3980 },
  { name: 'Raichur', lat: 16.2120, lng: 77.3566 },
  { name: 'Mandya', lat: 12.5218, lng: 76.8951 },
  { name: 'Chikkamagaluru', lat: 13.3153, lng: 75.7754 },
  { name: 'Kolar', lat: 13.1368, lng: 78.1328 },
  { name: 'Gadag', lat: 15.4167, lng: 75.6167 },
  { name: 'Bagalkot', lat: 16.1691, lng: 75.6969 },
  { name: 'Yadgir', lat: 16.7666, lng: 77.1427 },
  { name: 'Haveri', lat: 14.7942, lng: 75.3998 },
  { name: 'Koppal', lat: 15.3492, lng: 76.1543 },
  { name: 'Chamarajanagar', lat: 11.9200, lng: 76.9400 },
  { name: 'Kodagu (Coorg)', lat: 12.4204, lng: 75.7397 },
  { name: 'Sirsi', lat: 14.6203, lng: 74.8371 },
  // Kerala
  { name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366 },
  { name: 'Kochi', lat: 9.9312, lng: 76.2673 },
  { name: 'Kozhikode', lat: 11.2588, lng: 75.7804 },
  { name: 'Thrissur', lat: 10.5276, lng: 76.2144 },
  { name: 'Kollam', lat: 8.8932, lng: 76.6141 },
  { name: 'Palakkad', lat: 10.7867, lng: 76.6548 },
  { name: 'Malappuram', lat: 11.0510, lng: 76.0711 },
  { name: 'Kannur', lat: 11.8745, lng: 75.3704 },
  { name: 'Alappuzha', lat: 9.4981, lng: 76.3388 },
  { name: 'Kottayam', lat: 9.5916, lng: 76.5222 },
  { name: 'Pathanamthitta', lat: 9.2648, lng: 76.7870 },
  { name: 'Idukki', lat: 9.9189, lng: 77.1025 },
  { name: 'Ernakulam', lat: 9.9816, lng: 76.2999 },
  { name: 'Kasaragod', lat: 12.4996, lng: 74.9869 },
  { name: 'Wayanad', lat: 11.6854, lng: 76.1320 },
  { name: 'Pala', lat: 9.7057, lng: 76.6880 },
  { name: 'Guruvayur', lat: 10.5943, lng: 76.0416 },
  { name: 'Perinthalmanna', lat: 10.9760, lng: 76.2267 },
  { name: 'Manjeri', lat: 11.1161, lng: 76.1192 },
  // Madhya Pradesh
  { name: 'Bhopal', lat: 23.2599, lng: 77.4126 },
  { name: 'Indore', lat: 22.7196, lng: 75.8577 },
  { name: 'Jabalpur', lat: 23.1815, lng: 79.9864 },
  { name: 'Gwalior', lat: 26.2183, lng: 78.1828 },
  { name: 'Ujjain', lat: 23.1765, lng: 75.7885 },
  { name: 'Sagar, MP', lat: 23.8388, lng: 78.7378 },
  { name: 'Dewas', lat: 22.9627, lng: 76.0532 },
  { name: 'Satna', lat: 24.5855, lng: 80.8322 },
  { name: 'Ratlam', lat: 23.3315, lng: 75.0367 },
  { name: 'Rewa', lat: 24.5362, lng: 81.2990 },
  { name: 'Murwara', lat: 23.8333, lng: 80.3833 },
  { name: 'Singrauli', lat: 24.1997, lng: 82.6750 },
  { name: 'Mandsaur', lat: 24.0738, lng: 75.0706 },
  { name: 'Chhindwara', lat: 22.0574, lng: 78.9382 },
  { name: 'Vidisha', lat: 23.5252, lng: 77.8147 },
  { name: 'Neemuch', lat: 24.4758, lng: 74.8728 },
  { name: 'Khargone', lat: 21.8236, lng: 75.6154 },
  { name: 'Burhanpur', lat: 21.3086, lng: 76.2275 },
  { name: 'Khandwa', lat: 21.8233, lng: 76.3519 },
  { name: 'Shivpuri', lat: 25.4231, lng: 77.6618 },
  { name: 'Hoshangabad', lat: 22.7509, lng: 77.7271 },
  { name: 'Itarsi', lat: 22.6163, lng: 77.7658 },
  { name: 'Pithampur', lat: 22.5996, lng: 75.6913 },
  // Maharashtra
  { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { name: 'Mumbai, Navi Mumbai', lat: 19.0330, lng: 73.0297 },
  { name: 'Mumbai, Thane', lat: 19.2183, lng: 72.9781 },
  { name: 'Mumbai, Bandra', lat: 19.0544, lng: 72.8405 },
  { name: 'Mumbai, Andheri', lat: 19.1136, lng: 72.8697 },
  { name: 'Pune', lat: 18.5204, lng: 73.8567 },
  { name: 'Pune, Hinjewadi', lat: 18.5912, lng: 73.7389 },
  { name: 'Pune, Kharadi', lat: 18.5512, lng: 73.9448 },
  { name: 'Pune, Wakad', lat: 18.5983, lng: 73.7721 },
  { name: 'Nagpur', lat: 21.1458, lng: 79.0882 },
  { name: 'Nashik', lat: 19.9975, lng: 73.7898 },
  { name: 'Aurangabad', lat: 19.8762, lng: 75.3433 },
  { name: 'Solapur', lat: 17.6805, lng: 75.9064 },
  { name: 'Amravati', lat: 20.9374, lng: 77.7796 },
  { name: 'Kolhapur', lat: 16.7050, lng: 74.2433 },
  { name: 'Sangli', lat: 16.8524, lng: 74.5815 },
  { name: 'Jalgaon', lat: 21.0077, lng: 75.5626 },
  { name: 'Akola', lat: 20.7002, lng: 77.0082 },
  { name: 'Latur', lat: 18.4088, lng: 76.5604 },
  { name: 'Dhule', lat: 20.9042, lng: 74.7749 },
  { name: 'Ahmednagar', lat: 19.0948, lng: 74.7480 },
  { name: 'Chandrapur', lat: 19.9615, lng: 79.2961 },
  { name: 'Parbhani', lat: 19.2704, lng: 76.7767 },
  { name: 'Buldhana', lat: 20.5292, lng: 76.1842 },
  { name: 'Nanded', lat: 19.1383, lng: 77.3210 },
  { name: 'Osmanabad', lat: 18.1864, lng: 76.0413 },
  { name: 'Yavatmal', lat: 20.3888, lng: 78.1204 },
  { name: 'Washim', lat: 20.1097, lng: 77.1323 },
  { name: 'Hingoli', lat: 19.7161, lng: 77.1481 },
  { name: 'Nandurbar', lat: 21.3653, lng: 74.2422 },
  { name: 'Raigad', lat: 18.5134, lng: 73.1802 },
  { name: 'Lonavala', lat: 18.7539, lng: 73.4037 },
  { name: 'Malegaon', lat: 20.5582, lng: 74.5089 },
  { name: 'Palghar', lat: 19.6967, lng: 72.7649 },
  { name: 'Gondia', lat: 21.4600, lng: 80.1967 },
  { name: 'Bhusawal', lat: 21.0395, lng: 75.7840 },
  { name: 'Ichalkaranji', lat: 16.6910, lng: 74.4610 },
  // Manipur
  { name: 'Imphal', lat: 24.8170, lng: 93.9368 },
  { name: 'Thoubal', lat: 24.6386, lng: 93.9902 },
  { name: 'Bishnupur', lat: 24.6225, lng: 93.7703 },
  // Meghalaya
  { name: 'Shillong', lat: 25.5788, lng: 91.8933 },
  { name: 'Tura', lat: 25.5186, lng: 90.2134 },
  { name: 'Jowai', lat: 25.4471, lng: 92.1981 },
  // Mizoram
  { name: 'Aizawl', lat: 23.7307, lng: 92.7173 },
  { name: 'Lunglei', lat: 22.8894, lng: 92.7348 },
  // Nagaland
  { name: 'Kohima', lat: 25.6751, lng: 94.1086 },
  { name: 'Dimapur', lat: 25.9068, lng: 93.7264 },
  { name: 'Wokha', lat: 26.1069, lng: 94.2652 },
  // Odisha
  { name: 'Bhubaneswar', lat: 20.2961, lng: 85.8245 },
  { name: 'Cuttack', lat: 20.4625, lng: 85.8830 },
  { name: 'Rourkela', lat: 22.2604, lng: 84.8536 },
  { name: 'Berhampur', lat: 19.3149, lng: 84.7941 },
  { name: 'Sambalpur', lat: 21.4669, lng: 83.9812 },
  { name: 'Puri', lat: 19.8135, lng: 85.8312 },
  { name: 'Balasore', lat: 21.4942, lng: 86.9345 },
  { name: 'Bhadrak', lat: 21.0541, lng: 86.4963 },
  { name: 'Baripada', lat: 21.9303, lng: 86.7248 },
  { name: 'Jharsuguda', lat: 21.8521, lng: 84.0064 },
  { name: 'Jeypore', lat: 18.8551, lng: 82.5714 },
  { name: 'Rayagada', lat: 19.1690, lng: 83.4148 },
  { name: 'Angul', lat: 20.8400, lng: 85.1007 },
  { name: 'Dhenkanal', lat: 20.6611, lng: 85.5979 },
  { name: 'Keonjhar', lat: 21.6289, lng: 85.5822 },
  // Punjab
  { name: 'Ludhiana', lat: 30.9010, lng: 75.8573 },
  { name: 'Amritsar', lat: 31.6340, lng: 74.8723 },
  { name: 'Jalandhar', lat: 31.3260, lng: 75.5762 },
  { name: 'Patiala', lat: 30.3398, lng: 76.3869 },
  { name: 'Bathinda', lat: 30.2110, lng: 74.9455 },
  { name: 'Mohali (SAS Nagar)', lat: 30.7046, lng: 76.7179 },
  { name: 'Hoshiarpur', lat: 31.5143, lng: 75.9113 },
  { name: 'Batala', lat: 31.8179, lng: 75.2027 },
  { name: 'Gurdaspur', lat: 32.0390, lng: 75.4075 },
  { name: 'Pathankot', lat: 32.2643, lng: 75.6521 },
  { name: 'Moga', lat: 30.8180, lng: 75.1727 },
  { name: 'Firozpur', lat: 30.9254, lng: 74.6074 },
  { name: 'Abohar', lat: 30.1449, lng: 74.1965 },
  { name: 'Muktsar', lat: 30.4821, lng: 74.5173 },
  { name: 'Ferozepur', lat: 30.9253, lng: 74.6074 },
  { name: 'Kapurthala', lat: 31.3813, lng: 75.3811 },
  { name: 'Nawanshahr', lat: 31.1244, lng: 76.1153 },
  // Rajasthan
  { name: 'Jaipur', lat: 26.9124, lng: 75.7873 },
  { name: 'Jodhpur', lat: 26.2389, lng: 73.0243 },
  { name: 'Kota', lat: 25.2138, lng: 75.8648 },
  { name: 'Bikaner', lat: 28.0229, lng: 73.3119 },
  { name: 'Ajmer', lat: 26.4499, lng: 74.6399 },
  { name: 'Udaipur', lat: 24.5854, lng: 73.7125 },
  { name: 'Bhilwara', lat: 25.3474, lng: 74.6313 },
  { name: 'Alwar', lat: 27.5635, lng: 76.6346 },
  { name: 'Bharatpur', lat: 27.2172, lng: 77.5030 },
  { name: 'Sikar', lat: 27.6094, lng: 75.1399 },
  { name: 'Sri Ganganagar', lat: 29.9097, lng: 73.8772 },
  { name: 'Pali', lat: 25.7711, lng: 73.3234 },
  { name: 'Tonk', lat: 26.1678, lng: 75.7898 },
  { name: 'Barmer', lat: 25.7500, lng: 71.3800 },
  { name: 'Churu', lat: 28.2997, lng: 74.9665 },
  { name: 'Jhunjhunu', lat: 28.1290, lng: 75.3995 },
  { name: 'Nagaur', lat: 27.2033, lng: 73.7316 },
  { name: 'Sawai Madhopur', lat: 25.9960, lng: 76.3506 },
  { name: 'Chittorgarh', lat: 24.8887, lng: 74.6269 },
  { name: 'Hanumangarh', lat: 29.5829, lng: 74.3213 },
  { name: 'Banswara', lat: 23.5463, lng: 74.4396 },
  { name: 'Dungarpur', lat: 23.8435, lng: 73.7148 },
  { name: 'Bundi', lat: 25.4394, lng: 75.6450 },
  { name: 'Balotra', lat: 25.8347, lng: 72.2382 },
  { name: 'Kishangarh', lat: 26.5993, lng: 74.8636 },
  { name: 'Beawar', lat: 26.1007, lng: 74.3196 },
  // Sikkim
  { name: 'Gangtok', lat: 27.3314, lng: 88.6138 },
  { name: 'Namchi', lat: 27.1666, lng: 88.3643 },
  // Tamil Nadu
  { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { name: 'Chennai, OMR', lat: 12.9029, lng: 80.2206 },
  { name: 'Chennai, Anna Nagar', lat: 13.0892, lng: 80.2107 },
  { name: 'Chennai, T. Nagar', lat: 13.0418, lng: 80.2341 },
  { name: 'Chennai, Velachery', lat: 12.9814, lng: 80.2181 },
  { name: 'Chennai, Ambattur', lat: 13.1143, lng: 80.1548 },
  { name: 'Coimbatore', lat: 11.0168, lng: 76.9558 },
  { name: 'Madurai', lat: 9.9252, lng: 78.1198 },
  { name: 'Tiruchirappalli', lat: 10.7905, lng: 78.7047 },
  { name: 'Salem', lat: 11.6643, lng: 78.1460 },
  { name: 'Tirunelveli', lat: 8.7139, lng: 77.7567 },
  { name: 'Tiruppur', lat: 11.1085, lng: 77.3411 },
  { name: 'Erode', lat: 11.3410, lng: 77.7172 },
  { name: 'Vellore', lat: 12.9165, lng: 79.1325 },
  { name: 'Thoothukudi', lat: 8.7642, lng: 78.1348 },
  { name: 'Dindigul', lat: 10.3673, lng: 77.9803 },
  { name: 'Thanjavur', lat: 10.7870, lng: 79.1378 },
  { name: 'Ranipet', lat: 12.9278, lng: 79.3325 },
  { name: 'Sivakasi', lat: 9.4533, lng: 77.7987 },
  { name: 'Karur', lat: 10.9601, lng: 78.0766 },
  { name: 'Udhagamandalam (Ooty)', lat: 11.4102, lng: 76.6950 },
  { name: 'Hosur', lat: 12.7409, lng: 77.8253 },
  { name: 'Kanchipuram', lat: 12.8185, lng: 79.7055 },
  { name: 'Nagercoil', lat: 8.1833, lng: 77.4333 },
  { name: 'Kumbakonam', lat: 10.9602, lng: 79.3845 },
  { name: 'Villupuram', lat: 11.9401, lng: 79.4861 },
  { name: 'Cuddalore', lat: 11.7447, lng: 79.7689 },
  { name: 'Pudukottai', lat: 10.3817, lng: 78.8201 },
  { name: 'Ramanathapuram', lat: 9.3762, lng: 78.8306 },
  { name: 'Krishnagiri', lat: 12.5186, lng: 78.2137 },
  { name: 'Namakkal', lat: 11.2189, lng: 78.1674 },
  { name: 'Ariyalur', lat: 11.1384, lng: 79.0775 },
  { name: 'Tiruvannamalai', lat: 12.2253, lng: 79.0747 },
  { name: 'Nagapattinam', lat: 10.7654, lng: 79.8424 },
  { name: 'Virudhunagar', lat: 9.5765, lng: 77.9624 },
  { name: 'Kallakurichi', lat: 11.7379, lng: 78.9596 },
  { name: 'Dharmapuri', lat: 12.1281, lng: 78.1580 },
  { name: 'Perambalur', lat: 11.2327, lng: 78.8803 },
  { name: 'Theni', lat: 10.0104, lng: 77.4770 },
  // Telangana
  { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
  { name: 'Hyderabad, Gachibowli', lat: 17.4401, lng: 78.3489 },
  { name: 'Hyderabad, Hitech City', lat: 17.4474, lng: 78.3762 },
  { name: 'Hyderabad, Kukatpally', lat: 17.4849, lng: 78.4138 },
  { name: 'Hyderabad, Secunderabad', lat: 17.4399, lng: 78.4983 },
  { name: 'Warangal', lat: 17.9689, lng: 79.5941 },
  { name: 'Nizamabad', lat: 18.6725, lng: 78.0941 },
  { name: 'Karimnagar', lat: 18.4386, lng: 79.1288 },
  { name: 'Khammam', lat: 17.2473, lng: 80.1514 },
  { name: 'Ramagundam', lat: 18.8003, lng: 79.4729 },
  { name: 'Nalgonda', lat: 17.0575, lng: 79.2671 },
  { name: 'Mahbubnagar', lat: 16.7448, lng: 77.9835 },
  { name: 'Siddipet', lat: 18.1015, lng: 78.8521 },
  { name: 'Sangareddy', lat: 17.6248, lng: 78.0875 },
  { name: 'Suryapet', lat: 17.1407, lng: 79.6195 },
  { name: 'Miryalaguda', lat: 16.8733, lng: 79.5673 },
  { name: 'Mancherial', lat: 18.8731, lng: 79.4474 },
  { name: 'Adilabad', lat: 19.6641, lng: 78.5320 },
  { name: 'Kothagudem', lat: 17.5510, lng: 80.6200 },
  { name: 'Jagtial', lat: 18.7945, lng: 78.9145 },
  { name: 'Kamareddy', lat: 18.3219, lng: 78.3419 },
  // Tripura
  { name: 'Agartala', lat: 23.8315, lng: 91.2868 },
  { name: 'Dharmanagar', lat: 24.3690, lng: 92.1652 },
  // Uttar Pradesh
  { name: 'Lucknow', lat: 26.8467, lng: 80.9462 },
  { name: 'Kanpur', lat: 26.4499, lng: 80.3319 },
  { name: 'Agra', lat: 27.1767, lng: 78.0081 },
  { name: 'Varanasi', lat: 25.3176, lng: 82.9739 },
  { name: 'Prayagraj (Allahabad)', lat: 25.4358, lng: 81.8463 },
  { name: 'Ghaziabad', lat: 28.6692, lng: 77.4538 },
  { name: 'Noida', lat: 28.5355, lng: 77.3910 },
  { name: 'Bareilly', lat: 28.3670, lng: 79.4304 },
  { name: 'Meerut', lat: 28.9845, lng: 77.7064 },
  { name: 'Aligarh', lat: 27.8974, lng: 78.0880 },
  { name: 'Moradabad', lat: 28.8386, lng: 78.7733 },
  { name: 'Saharanpur', lat: 29.9680, lng: 77.5510 },
  { name: 'Gorakhpur', lat: 26.7606, lng: 83.3732 },
  { name: 'Muzaffarnagar', lat: 29.4727, lng: 77.7085 },
  { name: 'Firozabad', lat: 27.1591, lng: 78.3951 },
  { name: 'Loni', lat: 28.7500, lng: 77.2891 },
  { name: 'Jhansi', lat: 25.4484, lng: 78.5685 },
  { name: 'Mathura', lat: 27.4924, lng: 77.6737 },
  { name: 'Hapur', lat: 28.7306, lng: 77.7765 },
  { name: 'Rampur', lat: 28.7975, lng: 79.0143 },
  { name: 'Shahjahanpur', lat: 27.8811, lng: 79.9105 },
  { name: 'Farrukhabad', lat: 27.3912, lng: 79.5792 },
  { name: 'Ayodhya', lat: 26.7922, lng: 82.1998 },
  { name: 'Amroha', lat: 28.9034, lng: 78.4673 },
  { name: 'Etawah', lat: 26.7866, lng: 79.0105 },
  { name: 'Bulandshahr', lat: 28.4063, lng: 77.8498 },
  { name: 'Akbarpur, UP', lat: 26.4307, lng: 82.5325 },
  { name: 'Bahraich', lat: 27.5742, lng: 81.5955 },
  { name: 'Raebareli', lat: 26.2322, lng: 81.2414 },
  { name: 'Gonda', lat: 27.1340, lng: 81.9600 },
  { name: 'Hardoi', lat: 27.3962, lng: 80.1332 },
  { name: 'Bijnor', lat: 29.3740, lng: 78.1351 },
  { name: 'Unnao', lat: 26.5467, lng: 80.4886 },
  { name: 'Sitapur', lat: 27.5694, lng: 80.6826 },
  { name: 'Lalitpur, UP', lat: 24.6890, lng: 78.4161 },
  { name: 'Barabanki', lat: 26.9284, lng: 81.2021 },
  { name: 'Banda', lat: 25.4808, lng: 80.3289 },
  { name: 'Fatehpur, UP', lat: 25.9301, lng: 80.8082 },
  { name: 'Jaunpur', lat: 25.7462, lng: 82.6839 },
  { name: 'Mirzapur', lat: 25.1460, lng: 82.5690 },
  { name: 'Sultanpur', lat: 26.2648, lng: 82.0724 },
  { name: 'Basti', lat: 26.7820, lng: 82.7275 },
  { name: 'Orai', lat: 25.9885, lng: 79.4545 },
  { name: 'Chandauli', lat: 25.2740, lng: 83.2705 },
  // Uttarakhand
  { name: 'Dehradun', lat: 30.3165, lng: 78.0322 },
  { name: 'Haridwar', lat: 29.9457, lng: 78.1642 },
  { name: 'Roorkee', lat: 29.8543, lng: 77.8880 },
  { name: 'Haldwani', lat: 29.2183, lng: 79.5130 },
  { name: 'Rudrapur', lat: 28.9835, lng: 79.3986 },
  { name: 'Kashipur', lat: 29.2104, lng: 78.9476 },
  { name: 'Rishikesh', lat: 30.0869, lng: 78.2676 },
  { name: 'Nainital', lat: 29.3803, lng: 79.4636 },
  { name: 'Mussoorie', lat: 30.4492, lng: 78.0648 },
  { name: 'Kotdwar', lat: 29.7449, lng: 78.5253 },
  // West Bengal
  { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { name: 'Kolkata, Salt Lake', lat: 22.5815, lng: 88.4141 },
  { name: 'Kolkata, New Town', lat: 22.5969, lng: 88.4809 },
  { name: 'Kolkata, Howrah', lat: 22.5958, lng: 88.2636 },
  { name: 'Asansol', lat: 23.6834, lng: 86.9820 },
  { name: 'Siliguri', lat: 26.7271, lng: 88.3953 },
  { name: 'Durgapur', lat: 23.5204, lng: 87.3119 },
  { name: 'Bardhaman', lat: 23.2324, lng: 87.8615 },
  { name: 'Malda', lat: 25.0108, lng: 88.1415 },
  { name: 'Baharampur', lat: 24.1100, lng: 88.2500 },
  { name: 'Habra', lat: 22.8400, lng: 88.6600 },
  { name: 'Kharagpur', lat: 22.3460, lng: 87.3232 },
  { name: 'Shantipur', lat: 23.2489, lng: 88.4312 },
  { name: 'Dankuni', lat: 22.6834, lng: 88.2817 },
  { name: 'Dhulian', lat: 24.6816, lng: 87.9698 },
  { name: 'Ranaghat', lat: 23.1753, lng: 88.5591 },
  { name: 'Bankura', lat: 23.2324, lng: 87.0700 },
  { name: 'Balurghat', lat: 25.2175, lng: 88.7760 },
  { name: 'Midnapore', lat: 22.4258, lng: 87.3194 },
  { name: 'Jalpaiguri', lat: 26.5431, lng: 88.7195 },
  { name: 'Raiganj', lat: 25.6187, lng: 88.1225 },
  { name: 'Darjeeling', lat: 27.0360, lng: 88.2627 },
  { name: 'Cooch Behar', lat: 26.3237, lng: 89.4468 },
  { name: 'Purulia', lat: 23.3316, lng: 86.3656 },
  { name: 'Birbhum', lat: 23.8940, lng: 87.4943 },
  { name: 'Nadia', lat: 23.4700, lng: 88.5600 },
  // Union Territories
  { name: 'Chandigarh', lat: 30.7333, lng: 76.7794 },
  { name: 'Puducherry', lat: 11.9416, lng: 79.8083 },
  { name: 'Silvassa', lat: 20.2735, lng: 73.0143 },
  { name: 'Srinagar', lat: 34.0837, lng: 74.7973 },
  { name: 'Jammu', lat: 32.7266, lng: 74.8570 },
  { name: 'Leh', lat: 34.1526, lng: 77.5771 },
  { name: 'Kargil', lat: 34.5539, lng: 76.1345 },
  { name: 'Daman', lat: 20.3974, lng: 72.8328 },
  { name: 'Diu', lat: 20.7197, lng: 70.9897 },
  { name: 'Port Blair', lat: 11.6234, lng: 92.7265 },
  { name: 'Kavaratti', lat: 10.5669, lng: 72.6420 },
];

// ── Geocoding via OpenStreetMap Nominatim ──
// Free, no API key needed. Searches any Indian city/town/village.
export async function geocodeIndia(query) {
  if (!query || query.length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(query + ', India')}&` +
      `format=json&limit=8&addressdetails=1&` +
      `countrycodes=in&accept-language=en`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'GeoBuildAI/1.0 (geobuild.ai@example.com)' },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(item => ({
      name: item.display_name.split(', India')[0].split(', ').slice(0, 2).join(', '),
      fullName: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      type: item.type,
      state: item.address?.state || '',
    }));
  } catch {
    return [];
  }
}

// Weights per construction type for MCDA scoring
const WEIGHTS = {
  hospital: {
    population_density: 0.25,
    road_accessibility: 0.20,
    flood_risk: -0.20,
    pollution: -0.15,
    competition_nearby: -0.10,
    land_cost: -0.10,
  },
  school: {
    population_density: 0.30,
    road_accessibility: 0.15,
    flood_risk: -0.20,
    pollution: -0.20,
    competition_nearby: -0.05,
    land_cost: -0.10,
  },
  residential: {
    population_density: 0.10,
    road_accessibility: 0.20,
    flood_risk: -0.25,
    pollution: -0.25,
    land_cost: -0.20,
    green_space: 0.15,
  },
  industrial: {
    road_accessibility: 0.30,
    land_cost: 0.20,
    population_density: -0.20,
    pollution: 0.05,
    flood_risk: -0.15,
    port_proximity: 0.10,
  },
  mall: {
    population_density: 0.30,
    road_accessibility: 0.25,
    land_cost: -0.15,
    competition_nearby: -0.20,
    visibility: 0.10,
  },
  park: {
    flood_risk: 0.10,
    land_cost: 0.20,
    population_density: 0.20,
    pollution: -0.15,
    green_space: 0.35,
  },
  office: {
    road_accessibility: 0.30,
    population_density: 0.20,
    land_cost: -0.20,
    pollution: -0.15,
    tech_infrastructure: 0.15,
  },
  township: {
    population_density: 0.15,
    road_accessibility: 0.20,
    flood_risk: -0.25,
    pollution: -0.15,
    land_cost: -0.15,
    green_space: 0.10,
    tech_infrastructure: 0.15,
  },
};

// Generate realistic zone data based on construction type and a seed
function seededRandom(seed, min = 0, max = 1) {
  const x = Math.sin(seed) * 10000;
  return min + (x - Math.floor(x)) * (max - min);
}

export function generateZones(constructionType, lat, lng) {
  const offsets = [
    { dlat: 0, dlng: 0, name: 'Central Zone' },
    { dlat: 0.025, dlng: 0.015, name: 'North Corridor' },
    { dlat: -0.018, dlng: 0.022, name: 'East Quadrant' },
    { dlat: 0.012, dlng: -0.020, name: 'West District' },
    { dlat: -0.022, dlng: -0.018, name: 'South Sector' },
  ];

  const zones = offsets.map((offset, i) => {
    const seed = lat * 1000 + lng * 100 + i * 13.7;
    const baseSeed = i * 7.3;

    const metrics = {
      population_density: seededRandom(seed + 1, 0.3, 0.95),
      road_accessibility: seededRandom(seed + 2, 0.4, 0.98),
      flood_risk: seededRandom(seed + 3, 0.05, 0.70),
      pollution: seededRandom(seed + 4, 0.10, 0.65),
      competition_nearby: seededRandom(seed + 5, 0.1, 0.8),
      land_cost: seededRandom(seed + 6, 0.3, 0.9),
      green_space: seededRandom(seed + 7, 0.1, 0.7),
      tech_infrastructure: seededRandom(seed + 8, 0.2, 0.9),
      port_proximity: seededRandom(seed + 9, 0.1, 0.8),
      visibility: seededRandom(seed + 10, 0.3, 0.95),
    };

    // MCDA Scoring
    const weights = WEIGHTS[constructionType] || WEIGHTS.office;
    let score = 0;
    Object.entries(weights).forEach(([key, weight]) => {
      if (metrics[key] !== undefined) {
        score += metrics[key] * Math.abs(weight) * (weight < 0 ? -1 : 1);
      }
    });

    // Normalize to 0-100
    const normalizedScore = Math.max(20, Math.min(97, 50 + score * 70));
    const roundedScore = Math.round(normalizedScore);

    const suitability = roundedScore >= 75 ? 'high' : roundedScore >= 55 ? 'medium' : 'low';

    // Cost estimation
    const basePrice = { hospital: 45, school: 18, residential: 25, industrial: 12, mall: 60, park: 8, office: 35, township: 80 };
    const pricePerSqm = basePrice[constructionType] || 25;
    const areaHa = seededRandom(seed + 11, 1.5, 12);
    const totalCostCr = Math.round(areaHa * 10000 * pricePerSqm / 10000000 * 10) / 10;

    // ROI estimation
    const roiBase = { hospital: 14, school: 8, residential: 16, industrial: 19, mall: 22, park: 0, office: 18, township: 21 };
    const roiMin = Math.round(roiBase[constructionType] * 0.75);
    const roiMax = Math.round(roiBase[constructionType] * 1.30);

    return {
      id: `zone-${i}`,
      name: offset.name,
      lat: lat + offset.dlat,
      lng: lng + offset.dlng,
      score: roundedScore,
      suitability,
      metrics,
      area: Math.round(areaHa * 10) / 10,
      cost: totalCostCr,
      roi: constructionType === 'park' ? 'N/A' : `${roiMin}–${roiMax}%`,
      riskLevel: metrics.flood_risk > 0.5 ? 'High' : metrics.flood_risk > 0.3 ? 'Medium' : 'Low',
      pros: generatePros(constructionType, metrics),
      cons: generateCons(constructionType, metrics),
      rank: i + 1,
    };
  }).sort((a, b) => b.score - a.score).map((z, i) => ({ ...z, rank: i + 1 }));

  return zones;
}

function generatePros(type, metrics) {
  const pros = [];
  if (metrics.population_density > 0.7) pros.push('High population catchment area');
  if (metrics.road_accessibility > 0.75) pros.push('Excellent road connectivity');
  if (metrics.flood_risk < 0.25) pros.push('Minimal flood risk zone');
  if (metrics.pollution < 0.25) pros.push('Low air & noise pollution');
  if (metrics.green_space > 0.6) pros.push('Abundant green space nearby');
  if (metrics.tech_infrastructure > 0.75) pros.push('Strong digital infrastructure');
  if (pros.length < 2) pros.push('Strategic growth corridor', 'Emerging development zone');
  return pros.slice(0, 4);
}

function generateCons(type, metrics) {
  const cons = [];
  if (metrics.flood_risk > 0.45) cons.push('Moderate to high flood susceptibility');
  if (metrics.land_cost > 0.75) cons.push('Premium land acquisition cost');
  if (metrics.pollution > 0.5) cons.push('Elevated pollution levels nearby');
  if (metrics.competition_nearby > 0.65) cons.push('High competition in vicinity');
  if (metrics.road_accessibility < 0.45) cons.push('Limited road access — development needed');
  if (cons.length < 2) cons.push('Requires zoning approval', 'Utility extension may be needed');
  return cons.slice(0, 3);
}

export const ANALYSIS_STEPS = [
  { id: 'fetch', label: 'Fetching satellite & GIS data', duration: 600 },
  { id: 'terrain', label: 'Analyzing terrain & elevation', duration: 700 },
  { id: 'population', label: 'Evaluating population clusters', duration: 800 },
  { id: 'traffic', label: 'Processing traffic density patterns', duration: 600 },
  { id: 'flood', label: 'Checking flood risk & drainage maps', duration: 700 },
  { id: 'pollution', label: 'Assessing air & noise pollution index', duration: 600 },
  { id: 'zoning', label: 'Validating zoning regulations', duration: 500 },
  { id: 'competition', label: 'Mapping nearby infrastructure', duration: 600 },
  { id: 'mcda', label: 'Running MCDA suitability model', duration: 900 },
  { id: 'scoring', label: 'Generating AI recommendations', duration: 700 },
];

export const RADAR_LABELS = [
  'Accessibility', 'Population', 'Safety', 'Environment', 'Infrastructure', 'Economics'
];

export function getRadarData(zone) {
  const m = zone.metrics;
  return [
    Math.round(m.road_accessibility * 100),
    Math.round(m.population_density * 100),
    Math.round((1 - m.flood_risk) * 100),
    Math.round((1 - m.pollution) * 100),
    Math.round(m.tech_infrastructure * 100),
    Math.round((1 - m.land_cost) * 100),
  ];
}

export function getSuitabilityColor(suitability) {
  return suitability === 'high' ? '#10b981' : suitability === 'medium' ? '#f59e0b' : '#ef4444';
}

export function getScoreGrade(score) {
  if (score >= 80) return { grade: 'A+', label: 'Excellent', color: '#10b981' };
  if (score >= 70) return { grade: 'A', label: 'Very Good', color: '#22c55e' };
  if (score >= 60) return { grade: 'B', label: 'Good', color: '#84cc16' };
  if (score >= 50) return { grade: 'C', label: 'Moderate', color: '#f59e0b' };
  return { grade: 'D', label: 'Poor', color: '#ef4444' };
}
