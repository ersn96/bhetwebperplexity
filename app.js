// Global State Management
const appState = {
    currentUser: null,
    cart: [],
    products: [],
    users: [],
    orders: [],
    reviews: [],
    categories: [
        'Power Tools',
        'Hand Tools',
        'Electrical Appliances',
        'Hardware & Fasteners',
        'Spare Parts',
        'Plumbing',
        'Painting Supplies',
        'Safety Equipment'
    ],
    filters: {
        category: null,
        minPrice: null,
        maxPrice: null,
        minRating: 0,
        searchQuery: ''
    },
    sortBy: 'default'
};

// Initialize Application
function initApp() {
    initializeData();
    renderCategories();
    renderProducts();
    updateCartCount();
    updateAccountMenu();
    
    // Show register type fields
    document.getElementById('registerType').addEventListener('change', function() {
        const sellerFields = document.getElementById('sellerFields');
        if (this.value === 'seller') {
            sellerFields.classList.remove('hidden');
        } else {
            sellerFields.classList.add('hidden');
        }
    });
}

// Initialize Demo Data
function initializeData() {
    // Create demo users
    appState.users = [
        {
            id: 1,
            username: 'admin',
            password: 'admin123',
            email: 'admin@bhet.com',
            name: 'Admin',
            role: 'admin'
        },
        {
            id: 2,
            username: 'customer1',
            password: 'pass123',
            email: 'customer1@gmail.com',
            name: 'Rajesh Kumar',
            role: 'customer'
        },
        {
            id: 3,
            username: 'customer2',
            password: 'pass123',
            email: 'customer2@gmail.com',
            name: 'Priya Sharma',
            role: 'customer'
        },
        {
            id: 4,
            username: 'seller1',
            password: 'seller123',
            email: 'seller1@gmail.com',
            name: 'Amit Patel',
            role: 'seller',
            shopName: 'Patel Tools',
            contact: '9876543210',
            approved: true
        },
        {
            id: 5,
            username: 'seller2',
            password: 'seller123',
            email: 'seller2@gmail.com',
            name: 'Suresh Reddy',
            role: 'seller',
            shopName: 'Reddy Hardware',
            contact: '9876543211',
            approved: true
        }
    ];

    // Create comprehensive product catalog
    const productData = [
        // Power Tools (20 products)
        { name: 'Bosch GSB 500 RE Drill Machine', brand: 'Bosch', price: 2499, category: 'Power Tools', icon: '🔧', sellerId: 4, stock: 15 },
        { name: 'Dewalt DWE4011 Angle Grinder', brand: 'Dewalt', price: 3899, category: 'Power Tools', icon: '⚙️', sellerId: 4, stock: 12 },
        { name: 'Makita M9400 Angle Grinder', brand: 'Makita', price: 3299, category: 'Power Tools', icon: '⚙️', sellerId: 5, stock: 10 },
        { name: 'Bosch GWS 600 Angle Grinder', brand: 'Bosch', price: 2799, category: 'Power Tools', icon: '⚙️', sellerId: 4, stock: 18 },
        { name: 'Black & Decker KR554RE Drill', brand: 'Black & Decker', price: 1899, category: 'Power Tools', icon: '🔧', sellerId: 5, stock: 20 },
        { name: 'Dewalt DW511 Hammer Drill', brand: 'Dewalt', price: 4299, category: 'Power Tools', icon: '🔧', sellerId: 4, stock: 8 },
        { name: 'Makita HP1631K Drill Machine', brand: 'Makita', price: 3599, category: 'Power Tools', icon: '🔧', sellerId: 5, stock: 14 },
        { name: 'Bosch GKS 190 Circular Saw', brand: 'Bosch', price: 5999, category: 'Power Tools', icon: '🪚', sellerId: 4, stock: 6 },
        { name: 'Dewalt DWE575 Circular Saw', brand: 'Dewalt', price: 6499, category: 'Power Tools', icon: '🪚', sellerId: 4, stock: 5 },
        { name: 'Makita 5007F Circular Saw', brand: 'Makita', price: 5799, category: 'Power Tools', icon: '🪚', sellerId: 5, stock: 7 },
        { name: 'Bosch GSS 140 Orbital Sander', brand: 'Bosch', price: 3299, category: 'Power Tools', icon: '🔨', sellerId: 4, stock: 11 },
        { name: 'Dewalt DWE6411 Palm Sander', brand: 'Dewalt', price: 3799, category: 'Power Tools', icon: '🔨', sellerId: 4, stock: 9 },
        { name: 'Makita BO4556 Palm Sander', brand: 'Makita', price: 3499, category: 'Power Tools', icon: '🔨', sellerId: 5, stock: 13 },
        { name: 'Bosch GDR 120 Impact Driver', brand: 'Bosch', price: 4599, category: 'Power Tools', icon: '🔧', sellerId: 4, stock: 8 },
        { name: 'Dewalt DCF680 Impact Driver', brand: 'Dewalt', price: 4999, category: 'Power Tools', icon: '🔧', sellerId: 4, stock: 6 },
        { name: 'Makita TD110D Impact Driver', brand: 'Makita', price: 4299, category: 'Power Tools', icon: '🔧', sellerId: 5, stock: 10 },
        { name: 'Bosch GBH 2-20 D Rotary Hammer', brand: 'Bosch', price: 7999, category: 'Power Tools', icon: '🔨', sellerId: 4, stock: 5 },
        { name: 'Dewalt D25033K Rotary Hammer', brand: 'Dewalt', price: 8499, category: 'Power Tools', icon: '🔨', sellerId: 4, stock: 4 },
        { name: 'Makita HR2470 Rotary Hammer', brand: 'Makita', price: 7799, category: 'Power Tools', icon: '🔨', sellerId: 5, stock: 6 },
        { name: 'Black & Decker KR704REK Drill Kit', brand: 'Black & Decker', price: 3299, category: 'Power Tools', icon: '🔧', sellerId: 5, stock: 12 },

        // Hand Tools (20 products)
        { name: 'Stanley 10-Piece Screwdriver Set', brand: 'Stanley', price: 899, category: 'Hand Tools', icon: '🔩', sellerId: 4, stock: 25 },
        { name: 'Taparia Combination Wrench Set', brand: 'Taparia', price: 1599, category: 'Hand Tools', icon: '🔧', sellerId: 5, stock: 20 },
        { name: 'Stanley 8-Piece Wrench Set', brand: 'Stanley', price: 1299, category: 'Hand Tools', icon: '🔧', sellerId: 4, stock: 18 },
        { name: 'Taparia Pliers Set of 3', brand: 'Taparia', price: 799, category: 'Hand Tools', icon: '🔨', sellerId: 5, stock: 22 },
        { name: 'Stanley Claw Hammer 500g', b: 'Stanley', price: 499, category: 'Hand Tools', icon: '🔨', sellerId: 4, stock: 30 },
        { name: 'Taparia Ball Pein Hammer', brand: 'Taparia', price: 399, category: 'Hand Tools', icon: '🔨', sellerId: 5, stock: 28 },
        { name: 'Stanley FatMax Tape Measure 5m', brand: 'Stanley', price: 599, category: 'Hand Tools', icon: '📏', sellerId: 4, stock: 35 },
        { name: 'Taparia Steel Tape 5m', brand: 'Taparia', price: 449, category: 'Hand Tools', icon: '📏', sellerId: 5, stock: 32 },
        { name: 'Stanley Tool Box 19 inch', brand: 'Stanley', price: 1199, category: 'Hand Tools', icon: '🧰', sellerId: 4, stock: 15 },
        { name: 'Taparia Tool Kit 46 Pieces', brand: 'Taparia', price: 2999, category: 'Hand Tools', icon: '🧰', sellerId: 5, stock: 10 },
        { name: 'Stanley Socket Set 40 Pieces', brand: 'Stanley', price: 2499, category: 'Hand Tools', icon: '🔧', sellerId: 4, stock: 12 },
        { name: 'Taparia Allen Key Set', brand: 'Taparia', price: 399, category: 'Hand Tools', icon: '🔧', sellerId: 5, stock: 25 },
        { name: 'Stanley Utility Knife', brand: 'Stanley', price: 299, category: 'Hand Tools', icon: '🔪', sellerId: 4, stock: 40 },
        { name: 'Taparia Wire Cutter', brand: 'Taparia', price: 349, category: 'Hand Tools', icon: '✂️', sellerId: 5, stock: 20 },
        { name: 'Stanley Handsaw 20 inch', brand: 'Stanley', price: 699, category: 'Hand Tools', icon: '🪚', sellerId: 4, stock: 18 },
        { name: 'Taparia Hacksaw Frame', brand: 'Taparia', price: 299, category: 'Hand Tools', icon: '🪚', sellerId: 5, stock: 22 },
        { name: 'Stanley Chisel Set 4 Pieces', brand: 'Stanley', price: 899, category: 'Hand Tools', icon: '🔨', sellerId: 4, stock: 15 },
        { name: 'Taparia File Set 6 Pieces', brand: 'Taparia', price: 599, category: 'Hand Tools', icon: '📐', sellerId: 5, stock: 18 },
        { name: 'Stanley Level 24 inch', brand: 'Stanley', price: 799, category: 'Hand Tools', icon: '📐', sellerId: 4, stock: 20 },
        { name: 'Taparia Spanner Set 12 Pieces', brand: 'Taparia', price: 1899, category: 'Hand Tools', icon: '🔧', sellerId: 5, stock: 14 },

        // Electrical Appliances (25 products)
        { name: 'Preethi Zodiac MG-218 Mixer Grinder', brand: 'Preethi', price: 6499, category: 'Electrical Appliances', icon: '🔌', sellerId: 4, stock: 10 },
        { name: 'Bajaj Rex Mixer Grinder', brand: 'Bajaj', price: 3999, category: 'Electrical Appliances', icon: '🔌', sellerId: 5, stock: 15 },
        { name: 'Philips HL7756 Mixer Grinder', brand: 'Philips', price: 5999, category: 'Electrical Appliances', icon: '🔌', sellerId: 4, stock: 12 },
        { name: 'Butterfly Jet Elite Mixer', brand: 'Butterfly', price: 3499, category: 'Electrical Appliances', icon: '🔌', sellerId: 5, stock: 18 },
        { name: 'Crompton Aura Prime 1200mm Ceiling Fan', brand: 'Crompton', price: 1899, category: 'Electrical Appliances', icon: '🌀', sellerId: 4, stock: 20 },
        { name: 'Havells Stealth 1200mm Ceiling Fan', brand: 'Havells', price: 2299, category: 'Electrical Appliances', icon: '🌀', sellerId: 5, stock: 18 },
        { name: 'Usha Technix 1200mm Ceiling Fan', brand: 'Usha', price: 1799, category: 'Electrical Appliances', icon: '🌀', sellerId: 4, stock: 22 },
        { name: 'Orient Electric Aeroquiet Fan', brand: 'Orient', price: 2099, category: 'Electrical Appliances', icon: '🌀', sellerId: 5, stock: 16 },
        { name: 'Bajaj Majesty 25L Water Heater', brand: 'Bajaj', price: 8999, category: 'Electrical Appliances', icon: '💧', sellerId: 4, stock: 8 },
        { name: 'Racold Eterno Pro 15L Geyser', brand: 'Racold', price: 9999, category: 'Electrical Appliances', icon: '💧', sellerId: 5, stock: 6 },
        { name: 'AO Smith HSE-SAS 15L Water Heater', brand: 'AO Smith', price: 11999, category: 'Electrical Appliances', icon: '💧', sellerId: 4, stock: 5 },
        { name: 'Havells Monza 15L Water Heater', brand: 'Havells', price: 8499, category: 'Electrical Appliances', icon: '💧', sellerId: 5, stock: 7 },
        { name: 'Symphony Diet 12T Air Cooler', brand: 'Symphony', price: 5999, category: 'Electrical Appliances', icon: '❄️', sellerId: 4, stock: 10 },
        { name: 'Bajaj Platini PX97 Air Cooler', brand: 'Bajaj', price: 6499, category: 'Electrical Appliances', icon: '❄️', sellerId: 5, stock: 12 },
        { name: 'Crompton Ozone 55L Desert Cooler', brand: 'Crompton', price: 7999, category: 'Electrical Appliances', icon: '❄️', sellerId: 4, stock: 8 },
        { name: 'Kenstar Snowcool 35L Cooler', brand: 'Kenstar', price: 5499, category: 'Electrical Appliances', icon: '❄️', sellerId: 5, stock: 14 },
        { name: 'Havells Instanio 3L Instant Geyser', brand: 'Havells', price: 4999, category: 'Electrical Appliances', icon: '💧', sellerId: 4, stock: 10 },
        { name: 'Bajaj Flora 3L Instant Geyser', brand: 'Bajaj', price: 4499, category: 'Electrical Appliances', icon: '💧', sellerId: 5, stock: 12 },
        { name: 'Philips Daily Collection Kettle', brand: 'Philips', price: 1299, category: 'Electrical Appliances', icon: '☕', sellerId: 4, stock: 25 },
        { name: 'Prestige Electric Kettle 1.5L', brand: 'Prestige', price: 999, category: 'Electrical Appliances', icon: '☕', sellerId: 5, stock: 30 },
        { name: 'Bajaj Majesty New RX11 1000W Iron', brand: 'Bajaj', price: 799, category: 'Electrical Appliances', icon: '🔥', sellerId: 4, stock: 20 },
        { name: 'Philips GC1905 Steam Iron', brand: 'Philips', price: 1499, category: 'Electrical Appliances', icon: '🔥', sellerId: 5, stock: 18 },
        { name: 'Crompton Insta Chef 2000W Induction', brand: 'Crompton', price: 2499, category: 'Electrical Appliances', icon: '🍳', sellerId: 4, stock: 12 },
        { name: 'Prestige PIC 20 Induction Cooktop', brand: 'Prestige', price: 2199, category: 'Electrical Appliances', icon: '🍳', sellerId: 5, stock: 15 },
        { name: 'Bajaj Majesty RCX5 Rice Cooker', brand: 'Bajaj', price: 1899, category: 'Electrical Appliances', icon: '🍚', sellerId: 4, stock: 16 },

        // Hardware & Fasteners (15 products)
        { name: 'Godrej Ultra XL+ 2000mm Door Lock', brand: 'Godrej', price: 1299, category: 'Hardware & Fasteners', icon: '🔒', sellerId: 4, stock: 20 },
        { name: 'Yale Door Lock V8121US15', brand: 'Yale', price: 1499, category: 'Hardware & Fasteners', icon: '🔒', sellerId: 5, stock: 18 },
        { name: 'Europa Galaxy Mortise Lock', brand: 'Europa', price: 899, category: 'Hardware & Fasteners', icon: '🔒', sellerId: 4, stock: 25 },
        { name: 'Godrej Locking Solutions Padlock', brand: 'Godrej', price: 399, category: 'Hardware & Fasteners', icon: '🔐', sellerId: 5, stock: 30 },
        { name: 'Ozone Door Stopper Heavy Duty', brand: 'Ozone', price: 199, category: 'Hardware & Fasteners', icon: '🚪', sellerId: 4, stock: 40 },
        { name: 'Ebco Tower Bolt 8 inch', brand: 'Ebco', price: 249, category: 'Hardware & Fasteners', icon: '🔩', sellerId: 5, stock: 35 },
        { name: 'SS Hinges 4 inch (Pack of 2)', brand: 'Generic', price: 299, category: 'Hardware & Fasteners', icon: '🔧', sellerId: 4, stock: 50 },
        { name: 'Brass Hinges 3 inch (Pack of 4)', brand: 'Generic', price: 399, category: 'Hardware & Fasteners', icon: '🔧', sellerId: 5, stock: 45 },
        { name: 'Wood Screws Assorted Pack 100pcs', brand: 'Generic', price: 199, category: 'Hardware & Fasteners', icon: '🔩', sellerId: 4, stock: 60 },
        { name: 'MS Bolts & Nuts Set 50pcs', brand: 'Generic', price: 299, category: 'Hardware & Fasteners', icon: '🔩', sellerId: 5, stock: 55 },
        { name: 'Wall Anchors Plastic 100pcs', brand: 'Generic', price: 149, category: 'Hardware & Fasteners', icon: '🔩', sellerId: 4, stock: 70 },
        { name: 'Steel Nails 2 inch (1kg)', brand: 'Generic', price: 180, category: 'Hardware & Fasteners', icon: '📌', sellerId: 5, stock: 50 },
        { name: 'Cabinet Handle Stainless Steel', brand: 'Ozone', price: 149, category: 'Hardware & Fasteners', icon: '🚪', sellerId: 4, stock: 40 },
        { name: 'Door Knob Brass Finish', brand: 'Europa', price: 599, category: 'Hardware & Fasteners', icon: '🚪', sellerId: 5, stock: 25 },
        { name: 'L Bracket Steel 6 inch (Pack of 4)', brand: 'Generic', price: 249, category: 'Hardware & Fasteners', icon: '📐', sellerId: 4, stock: 35 },

        // Spare Parts (10 products)
        { name: 'Preethi Mixer Jar 1.5L', brand: 'Preethi', price: 899, category: 'Spare Parts', icon: '🔧', sellerId: 4, stock: 15 },
        { name: 'Bajaj Mixer Blade Assembly', brand: 'Bajaj', price: 499, category: 'Spare Parts', icon: '🔧', sellerId: 5, stock: 20 },
        { name: 'Crompton Fan Capacitor 2.25uf', brand: 'Crompton', price: 199, category: 'Spare Parts', icon: '⚡', sellerId: 4, stock: 30 },
        { name: 'Havells Fan Blades Set of 3', brand: 'Havells', price: 599, category: 'Spare Parts', icon: '🌀', sellerId: 5, stock: 18 },
        { name: 'Usha Fan Motor', brand: 'Usha', price: 1299, category: 'Spare Parts', icon: '⚙️', sellerId: 4, stock: 10 },
        { name: 'Bajaj Geyser Heating Element', brand: 'Bajaj', price: 799, category: 'Spare Parts', icon: '🔥', sellerId: 5, stock: 12 },
        { name: 'Symphony Cooler Pump Motor', brand: 'Symphony', price: 899, category: 'Spare Parts', icon: '💧', sellerId: 4, stock: 14 },
        { name: 'Bajaj Cooler Honeycomb Pad', brand: 'Bajaj', price: 399, category: 'Spare Parts', icon: '❄️', sellerId: 5, stock: 25 },
        { name: 'Philips Mixer Coupler', brand: 'Philips', price: 299, category: 'Spare Parts', icon: '🔧', sellerId: 4, stock: 22 },
        { name: 'Prestige Cooker Gasket', brand: 'Prestige', price: 199, category: 'Spare Parts', icon: '🍳', sellerId: 5, stock: 28 },

        // Plumbing (10 products)
        { name: 'Supreme PVC Pipe 1/2 inch 3m', brand: 'Supreme', price: 299, category: 'Plumbing', icon: '🚰', sellerId: 4, stock: 40 },
        { name: 'Astral CPVC Pipe 3/4 inch 3m', brand: 'Astral', price: 399, category: 'Plumbing', icon: '🚰', sellerId: 5, stock: 35 },
        { name: 'Jaquar Basin Mixer Tap', brand: 'Jaquar', price: 2499, category: 'Plumbing', icon: '🚿', sellerId: 4, stock: 12 },
        { name: 'Hindware Health Faucet', brand: 'Hindware', price: 599, category: 'Plumbing', icon: '🚿', sellerId: 5, stock: 20 },
        { name: 'Cera Wall Mixer', brand: 'Cera', price: 1899, category: 'Plumbing', icon: '🚿', sellerId: 4, stock: 15 },
        { name: 'Parryware Shower Head', brand: 'Parryware', price: 899, category: 'Plumbing', icon: '🚿', sellerId: 5, stock: 18 },
        { name: 'Supreme Ball Valve 1/2 inch', brand: 'Supreme', price: 199, category: 'Plumbing', icon: '🔧', sellerId: 4, stock: 30 },
        { name: 'Astral Stop Cock 3/4 inch', brand: 'Astral', price: 249, category: 'Plumbing', icon: '🔧', sellerId: 5, stock: 28 },
        { name: 'Teflon Tape White (Pack of 5)', brand: 'Generic', price: 99, category: 'Plumbing', icon: '📼', sellerId: 4, stock: 50 },
        { name: 'PVC Elbow 1/2 inch (Pack of 10)', brand: 'Supreme', price: 149, category: 'Plumbing', icon: '🔧', sellerId: 5, stock: 45 },

        // Painting Supplies (5 products)
        { name: 'Asian Paints Tractor Emulsion 20L', brand: 'Asian Paints', price: 3999, category: 'Painting Supplies', icon: '🎨', sellerId: 4, stock: 8 },
        { name: 'Berger Easy Clean 20L White', brand: 'Berger', price: 3799, category: 'Painting Supplies', icon: '🎨', sellerId: 5, stock: 10 },
        { name: 'Nerolac Beauty Gold 20L', brand: 'Nerolac', price: 4299, category: 'Painting Supplies', icon: '🎨', sellerId: 4, stock: 6 },
        { name: 'Paint Brush Set 5 Pieces', brand: 'Generic', price: 299, category: 'Painting Supplies', icon: '🖌️', sellerId: 5, stock: 30 },
        { name: 'Paint Roller with Tray', brand: 'Generic', price: 399, category: 'Painting Supplies', icon: '🖌️', sellerId: 4, stock: 25 },

        // Safety Equipment (5 products)
        { name: '3M Safety Helmet White', brand: '3M', price: 399, category: 'Safety Equipment', icon: '⛑️', sellerId: 4, stock: 20 },
        { name: 'Karam Safety Goggles', brand: 'Karam', price: 199, category: 'Safety Equipment', icon: '🥽', sellerId: 5, stock: 25 },
        { name: '3M Dust Mask N95 (Pack of 10)', brand: '3M', price: 499, category: 'Safety Equipment', icon: '😷', sellerId: 4, stock: 30 },
        { name: 'Karam Safety Gloves Leather', brand: 'Karam', price: 299, category: 'Safety Equipment', icon: '🧤', sellerId: 5, stock: 28 },
        { name: 'Safety Vest High Visibility', brand: 'Generic', price: 249, category: 'Safety Equipment', icon: '🦺', sellerId: 4, stock: 35 }
    ];

    // Generate products with IDs and additional details
    appState.products = productData.map((p, index) => ({
        id: index + 1,
        ...p,
        description: `High-quality ${p.name} from ${p.brand}. Perfect for professional and home use. Durable construction with excellent performance.`,
        image: p.icon || '🔧',
        rating: (Math.random() * 2 + 3).toFixed(1),
        reviewCount: Math.floor(Math.random() * 500) + 10,
        addedDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28))
    }));

    // Create sample orders
    appState.orders = [
        {
            id: 'ORD001',
            customerId: 2,
            date: new Date('2024-11-10'),
            items: [
                { productId: 1, quantity: 1, price: 2499 },
                { productId: 21, quantity: 1, price: 899 }
            ],
            total: 3398,
            status: 'Delivered',
            shippingAddress: {
                name: 'Rajesh Kumar',
                phone: '9876543210',
                address1: 'Plot 123, Sector 5',
                address2: 'Near City Mall',
                city: 'Mumbai',
                state: 'Maharashtra',
                pincode: '400001'
            }
        },
        {
            id: 'ORD002',
            customerId: 3,
            date: new Date('2024-11-12'),
            items: [
                { productId: 45, quantity: 2, price: 1899 },
                { productId: 49, quantity: 1, price: 8999 }
            ],
            total: 12797,
            status: 'Shipped',
            shippingAddress: {
                name: 'Priya Sharma',
                phone: '9876543211',
                address1: 'A-101, Green Avenue',
                address2: '',
                city: 'Pune',
                state: 'Maharashtra',
                pincode: '411001'
            }
        },
        {
            id: 'ORD003',
            customerId: 2,
            date: new Date('2024-11-14'),
            items: [
                { productId: 61, quantity: 1, price: 6499 }
            ],
            total: 6499,
            status: 'Processing',
            shippingAddress: {
                name: 'Rajesh Kumar',
                phone: '9876543210',
                address1: 'Plot 123, Sector 5',
                address2: 'Near City Mall',
                city: 'Mumbai',
                state: 'Maharashtra',
                pincode: '400001'
            }
        },
        {
            id: 'ORD004',
            customerId: 3,
            date: new Date('2024-11-15'),
            items: [
                { productId: 71, quantity: 1, price: 1299 },
                { productId: 75, quantity: 2, price: 199 }
            ],
            total: 1697,
            status: 'Pending',
            shippingAddress: {
                name: 'Priya Sharma',
                phone: '9876543211',
                address1: 'A-101, Green Avenue',
                address2: '',
                city: 'Pune',
                state: 'Maharashtra',
                pincode: '411001'
            }
        }
    ];

    // Create sample reviews
    appState.reviews = [
        { id: 1, productId: 1, userId: 2, rating: 5, text: 'Excellent drill machine! Very powerful and durable.', date: new Date('2024-11-12'), verified: true },
        { id: 2, productId: 1, userId: 3, rating: 4, text: 'Good product for the price. Works well.', date: new Date('2024-11-13'), verified: false },
        { id: 3, productId: 45, userId: 2, rating: 5, text: 'Best ceiling fan! Very quiet and efficient.', date: new Date('2024-11-14'), verified: true },
        { id: 4, productId: 61, userId: 3, rating: 5, text: 'Amazing mixer grinder. Great quality from Preethi.', date: new Date('2024-11-11'), verified: false },
        { id: 5, productId: 21, userId: 2, rating: 4, text: 'Good screwdriver set. Value for money.', date: new Date('2024-11-12'), verified: true }
    ];
}

// Render Functions
function renderCategories() {
    const categoryList = document.getElementById('categoryList');
    categoryList.innerHTML = `
        <li class="category-item ${!appState.filters.category ? 'active' : ''}" onclick="selectCategory(null)">
            <i class="fas fa-th"></i> All Products
        </li>
    ` + appState.categories.map(cat => `
        <li class="category-item ${appState.filters.category === cat ? 'active' : ''}" onclick="selectCategory('${cat}')">
            ${getCategoryIcon(cat)} ${cat}
        </li>
    `).join('');
}

function getCategoryIcon(category) {
    const icons = {
        'Power Tools': '<i class="fas fa-tools"></i>',
        'Hand Tools': '<i class="fas fa-wrench"></i>',
        'Electrical Appliances': '<i class="fas fa-plug"></i>',
        'Hardware & Fasteners': '<i class="fas fa-hammer"></i>',
        'Spare Parts': '<i class="fas fa-cog"></i>',
        'Plumbing': '<i class="fas fa-faucet"></i>',
        'Painting Supplies': '<i class="fas fa-paint-roller"></i>',
        'Safety Equipment': '<i class="fas fa-hard-hat"></i>'
    };
    return icons[category] || '<i class="fas fa-box"></i>';
}

function renderProducts() {
    let products = [...appState.products];
    
    // Apply filters
    if (appState.filters.category) {
        products = products.filter(p => p.category === appState.filters.category);
    }
    
    if (appState.filters.minPrice !== null) {
        products = products.filter(p => p.price >= appState.filters.minPrice);
    }
    
    if (appState.filters.maxPrice !== null) {
        products = products.filter(p => p.price <= appState.filters.maxPrice);
    }
    
    if (appState.filters.minRating > 0) {
        products = products.filter(p => parseFloat(p.rating) >= appState.filters.minRating);
    }
    
    if (appState.filters.searchQuery) {
        const query = appState.filters.searchQuery.toLowerCase();
        products = products.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }
    
    // Apply sorting
    switch (appState.sortBy) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
            break;
        case 'newest':
            products.sort((a, b) => b.addedDate - a.addedDate);
            break;
    }
    
    const productGrid = document.getElementById('productGrid');
    
    if (products.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <i class="fas fa-box-open"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    <div class="stars">${getStarRating(product.rating)}</div>
                    <span class="rating-count">(${product.reviewCount})</span>
                </div>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="stock-status ${product.stock === 0 ? 'out-of-stock' : ''}">
                    ${product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </div>
            </div>
        </div>
    `).join('');
}

function getStarRating(rating) {
    const stars = parseFloat(rating);
    const fullStars = Math.floor(stars);
    const hasHalfStar = stars % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        html += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        html += '<i class="far fa-star"></i>';
    }
    
    return html;
}

// Product Detail
function showProductDetail(productId) {
    const product = appState.products.find(p => p.id === productId);
    if (!product) return;
    
    const reviews = appState.reviews.filter(r => r.productId === productId);
    const relatedProducts = appState.products
        .filter(p => p.category === product.category && p.id !== productId)
        .slice(0, 4);
    
    const modalBody = document.getElementById('productModalBody');
    modalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">${product.image}</div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <div class="product-detail-brand">Brand: ${product.brand}</div>
                <div class="product-detail-rating">
                    <div class="stars">${getStarRating(product.rating)}</div>
                    <span>${product.rating} (${product.reviewCount} reviews)</span>
                </div>
                <div class="product-detail-price">₹${product.price.toLocaleString()}</div>
                <div class="stock-status ${product.stock === 0 ? 'out-of-stock' : ''}">
                    ${product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </div>
                <div class="product-detail-description">
                    <h4>Description</h4>
                    <p>${product.description}</p>
                    <p><strong>Category:</strong> ${product.category}</p>
                </div>
                <div class="action-buttons">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    ${appState.currentUser && appState.currentUser.role === 'customer' ? `
                        <button class="btn btn-outline" onclick="showReviewForm(${product.id})">
                            <i class="fas fa-star"></i> Write a Review
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
        
        <div class="reviews-section">
            <h3>Customer Reviews</h3>
            ${reviews.length > 0 ? reviews.map(review => {
                const user = appState.users.find(u => u.id === review.userId);
                return `
                    <div class="review-item">
                        <div class="review-header">
                            <div>
                                <span class="review-author">${user ? user.name : 'Anonymous'}</span>
                                ${review.verified ? '<span class="verified-badge">Verified Purchase</span>' : ''}
                            </div>
                            <span class="review-date">${review.date.toLocaleDateString()}</span>
                        </div>
                        <div class="product-rating">
                            <div class="stars">${getStarRating(review.rating)}</div>
                        </div>
                        <div class="review-text">${review.text}</div>
                    </div>
                `;
            }).join('') : '<p>No reviews yet. Be the first to review this product!</p>'}
        </div>
        
        ${relatedProducts.length > 0 ? `
            <div class="reviews-section">
                <h3>Related Products</h3>
                <div class="product-grid">
                    ${relatedProducts.map(p => `
                        <div class="product-card" onclick="showProductDetail(${p.id})">
                            <div class="product-image">${p.image}</div>
                            <div class="product-info">
                                <div class="product-brand">${p.brand}</div>
                                <div class="product-name">${p.name}</div>
                                <div class="product-price">₹${p.price.toLocaleString()}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}
    `;
    
    openModal('productModal');
}

function showReviewForm(productId) {
    if (!appState.currentUser) {
        showNotification('Please login to write a review', 'error');
        return;
    }
    
    const modalBody = document.getElementById('productModalBody');
    const existingContent = modalBody.innerHTML;
    
    modalBody.innerHTML = `
        <h3>Write a Review</h3>
        <form onsubmit="submitReview(event, ${productId})">
            <div class="form-group">
                <label>Rating</label>
                <select id="reviewRating" required>
                    <option value="5">5 Stars - Excellent</option>
                    <option value="4">4 Stars - Good</option>
                    <option value="3">3 Stars - Average</option>
                    <option value="2">2 Stars - Poor</option>
                    <option value="1">1 Star - Terrible</option>
                </select>
            </div>
            <div class="form-group">
                <label>Your Review</label>
                <textarea id="reviewText" required minlength="20" placeholder="Share your experience with this product..."></textarea>
            </div>
            <div class="action-buttons">
                <button type="submit" class="btn btn-primary">Submit Review</button>
                <button type="button" class="btn btn-outline" onclick="showProductDetail(${productId})">Cancel</button>
            </div>
        </form>
    `;
}

function submitReview(event, productId) {
    event.preventDefault();
    
    const rating = parseInt(document.getElementById('reviewRating').value);
    const text = document.getElementById('reviewText').value;
    
    const newReview = {
        id: appState.reviews.length + 1,
        productId: productId,
        userId: appState.currentUser.id,
        rating: rating,
        text: text,
        date: new Date(),
        verified: appState.orders.some(order => 
            order.customerId === appState.currentUser.id &&
            order.items.some(item => item.productId === productId)
        )
    };
    
    appState.reviews.push(newReview);
    
    // Update product rating
    const product = appState.products.find(p => p.id === productId);
    if (product) {
        const productReviews = appState.reviews.filter(r => r.productId === productId);
        const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
        product.rating = avgRating.toFixed(1);
        product.reviewCount = productReviews.length;
    }
    
    showNotification('Review submitted successfully!', 'success');
    showProductDetail(productId);
}

// Cart Functions
function addToCart(productId) {
    const product = appState.products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;
    
    const existingItem = appState.cart.find(item => item.productId === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showNotification('Cannot add more items than available stock', 'error');
            return;
        }
    } else {
        appState.cart.push({
            productId: productId,
            quantity: 1,
            price: product.price
        });
    }
    
    updateCartCount();
    showNotification('Added to cart!', 'success');
}

function updateCartCount() {
    const count = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function toggleCart() {
    renderCart();
    openModal('cartModal');
}

function renderCart() {
    const modalBody = document.getElementById('cartModalBody');
    
    if (appState.cart.length === 0) {
        modalBody.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started</p>
            </div>
        `;
        return;
    }
    
    const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    modalBody.innerHTML = `
        <div class="cart-items">
            ${appState.cart.map(item => {
                const product = appState.products.find(p => p.id === item.productId);
                return `
                    <div class="cart-item">
                        <div class="cart-item-image">${product.image}</div>
                        <div class="cart-item-info">
                            <div class="cart-item-name">${product.name}</div>
                            <div class="cart-item-price">₹${item.price.toLocaleString()} each</div>
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, -1)">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateCartQuantity(${item.productId}, 1)">+</button>
                            </div>
                        </div>
                        <div style="margin-left: auto; text-align: right;">
                            <div class="cart-item-price" style="font-weight: bold;">₹${(item.price * item.quantity).toLocaleString()}</div>
                            <button class="remove-btn" onclick="removeFromCart(${item.productId})">Remove</button>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="cart-summary">
            <div class="cart-summary-row">
                <span>Subtotal</span>
                <span>₹${subtotal.toLocaleString()}</span>
            </div>
            <div class="cart-summary-row">
                <span>Shipping</span>
                <span>Free</span>
            </div>
            <div class="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>₹${subtotal.toLocaleString()}</span>
            </div>
            <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="proceedToCheckout()">
                Proceed to Checkout
            </button>
        </div>
    `;
}

function updateCartQuantity(productId, change) {
    const item = appState.cart.find(i => i.productId === productId);
    const product = appState.products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.stock) {
        showNotification('Cannot add more items than available stock', 'error');
        return;
    }
    
    item.quantity = newQuantity;
    updateCartCount();
    renderCart();
}

function removeFromCart(productId) {
    appState.cart = appState.cart.filter(item => item.productId !== productId);
    updateCartCount();
    renderCart();
    showNotification('Item removed from cart', 'success');
}

function proceedToCheckout() {
    if (!appState.currentUser) {
        showNotification('Please login to checkout', 'error');
        closeModal('cartModal');
        openModal('loginModal');
        return;
    }
    
    if (appState.currentUser.role !== 'customer') {
        showNotification('Only customers can place orders', 'error');
        return;
    }
    
    closeModal('cartModal');
    openModal('checkoutModal');
}

function handleCheckout(event) {
    event.preventDefault();
    
    const order = {
        id: 'ORD' + String(appState.orders.length + 1).padStart(3, '0'),
        customerId: appState.currentUser.id,
        date: new Date(),
        items: [...appState.cart],
        total: appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'Pending',
        shippingAddress: {
            name: document.getElementById('checkoutName').value,
            phone: document.getElementById('checkoutPhone').value,
            address1: document.getElementById('checkoutAddress1').value,
            address2: document.getElementById('checkoutAddress2').value,
            city: document.getElementById('checkoutCity').value,
            state: document.getElementById('checkoutState').value,
            pincode: document.getElementById('checkoutPincode').value
        }
    };
    
    appState.orders.push(order);
    
    // Update product stock
    appState.cart.forEach(item => {
        const product = appState.products.find(p => p.id === item.productId);
        if (product) {
            product.stock -= item.quantity;
        }
    });
    
    appState.cart = [];
    updateCartCount();
    
    closeModal('checkoutModal');
    showNotification(`Order placed successfully! Order ID: ${order.id}`, 'success');
    
    // Show order confirmation
    setTimeout(() => {
        showCustomerDashboard();
    }, 1500);
}

// Search Functions
function handleSearch() {
    const query = document.getElementById('searchInput').value;
    const suggestions = document.getElementById('searchSuggestions');
    
    if (query.length < 2) {
        suggestions.classList.remove('active');
        return;
    }
    
    const results = appState.products
        .filter(p => 
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 8);
    
    if (results.length > 0) {
        suggestions.innerHTML = results.map(p => `
            <div class="search-suggestion-item" onclick="showProductDetail(${p.id}); document.getElementById('searchSuggestions').classList.remove('active');">
                ${p.image} ${p.name} - ₹${p.price.toLocaleString()}
            </div>
        `).join('');
        suggestions.classList.add('active');
    } else {
        suggestions.classList.remove('active');
    }
}

function performSearch() {
    const query = document.getElementById('searchInput').value;
    appState.filters.searchQuery = query;
    document.getElementById('searchSuggestions').classList.remove('active');
    renderProducts();
    document.getElementById('pageTitle').textContent = `Search results for "${query}"`;
}

// Filter Functions
function selectCategory(category) {
    appState.filters.category = category;
    renderCategories();
    renderProducts();
    document.getElementById('pageTitle').textContent = category || 'All Products';
}

function applyFilters() {
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    const ratingInput = document.querySelector('input[name="rating"]:checked');
    
    appState.filters.minPrice = minPrice ? parseInt(minPrice) : null;
    appState.filters.maxPrice = maxPrice ? parseInt(maxPrice) : null;
    appState.filters.minRating = ratingInput ? parseInt(ratingInput.value) : 0;
    
    renderProducts();
}

function applySorting() {
    appState.sortBy = document.getElementById('sortSelect').value;
    renderProducts();
}

// Authentication
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = appState.users.find(u => 
        (u.username === username || u.email === username) && u.password === password
    );
    
    if (user) {
        if (user.role === 'seller' && !user.approved) {
            showNotification('Your seller account is pending approval', 'error');
            return;
        }
        
        appState.currentUser = user;
        closeModal('loginModal');
        updateAccountMenu();
        showNotification(`Welcome back, ${user.name}!`, 'success');
        
        if (user.role === 'seller') {
            showSellerDashboard();
        } else if (user.role === 'admin') {
            showAdminDashboard();
        }
    } else {
        showNotification('Invalid username or password', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const type = document.getElementById('registerType').value;
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    
    // Check if username or email already exists
    if (appState.users.some(u => u.username === username)) {
        showNotification('Username already exists', 'error');
        return;
    }
    
    if (appState.users.some(u => u.email === email)) {
        showNotification('Email already registered', 'error');
        return;
    }
    
    const newUser = {
        id: appState.users.length + 1,
        username,
        password,
        email,
        name,
        role: type
    };
    
    if (type === 'seller') {
        newUser.shopName = document.getElementById('registerShopName').value;
        newUser.contact = document.getElementById('registerContact').value;
        newUser.approved = false;
    }
    
    appState.users.push(newUser);
    
    closeModal('registerModal');
    
    if (type === 'seller') {
        showNotification('Seller account created! Please wait for admin approval.', 'success');
    } else {
        showNotification('Account created successfully! Please login.', 'success');
    }
}

function logout() {
    appState.currentUser = null;
    updateAccountMenu();
    showHomePage();
    showNotification('Logged out successfully', 'success');
}

function updateAccountMenu() {
    const accountName = document.getElementById('accountName');
    const accountMenu = document.getElementById('accountMenu');
    
    if (!appState.currentUser) {
        accountName.textContent = 'Account';
        accountMenu.innerHTML = `
            <div class="dropdown-item" onclick="openModal('loginModal'); toggleAccountMenu();">
                <i class="fas fa-sign-in-alt"></i> Login
            </div>
            <div class="dropdown-item" onclick="openModal('registerModal'); toggleAccountMenu();">
                <i class="fas fa-user-plus"></i> Register
            </div>
        `;
    } else {
        accountName.textContent = appState.currentUser.name;
        
        if (appState.currentUser.role === 'customer') {
            accountMenu.innerHTML = `
                <div class="dropdown-item" onclick="showCustomerDashboard(); toggleAccountMenu();">
                    <i class="fas fa-box"></i> My Orders
                </div>
                <div class="dropdown-item" onclick="logout(); toggleAccountMenu();">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </div>
            `;
        } else if (appState.currentUser.role === 'seller') {
            accountMenu.innerHTML = `
                <div class="dropdown-item" onclick="showSellerDashboard(); toggleAccountMenu();">
                    <i class="fas fa-store"></i> Seller Dashboard
                </div>
                <div class="dropdown-item" onclick="logout(); toggleAccountMenu();">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </div>
            `;
        } else if (appState.currentUser.role === 'admin') {
            accountMenu.innerHTML = `
                <div class="dropdown-item" onclick="showAdminDashboard(); toggleAccountMenu();">
                    <i class="fas fa-cog"></i> Admin Panel
                </div>
                <div class="dropdown-item" onclick="logout(); toggleAccountMenu();">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </div>
            `;
        }
    }
}

function toggleAccountMenu() {
    document.getElementById('accountMenu').classList.toggle('active');
}

// Customer Dashboard
function showCustomerDashboard() {
    if (!appState.currentUser || appState.currentUser.role !== 'customer') {
        showNotification('Please login as a customer', 'error');
        return;
    }
    
    document.getElementById('homePage').classList.add('hidden');
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.classList.remove('hidden');
    
    const orders = appState.orders.filter(o => o.customerId === appState.currentUser.id);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>My Account</h3>
            <div class="dashboard-nav-item active">
                <i class="fas fa-box"></i> My Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>My Orders</h2>
            ${orders.length > 0 ? orders.map(order => `
                <div class="order-item">
                    <div class="order-header">
                        <div>
                            <strong>Order ID: ${order.id}</strong><br>
                            <small>${order.date.toLocaleDateString()}</small>
                        </div>
                        <div>
                            <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span>
                        </div>
                    </div>
                    <div class="order-products">
                        ${order.items.map(item => {
                            const product = appState.products.find(p => p.id === item.productId);
                            return `
                                <div class="order-product">
                                    <div class="order-product-image">${product.image}</div>
                                    <div style="flex: 1;">
                                        <strong>${product.name}</strong><br>
                                        <small>Qty: ${item.quantity} × ₹${item.price.toLocaleString()}</small>
                                    </div>
                                    <div style="text-align: right;">
                                        <strong>₹${(item.quantity * item.price).toLocaleString()}</strong>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <strong>Shipping Address:</strong><br>
                            <small>${order.shippingAddress.name}, ${order.shippingAddress.address1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}</small>
                        </div>
                        <div style="text-align: right;">
                            <strong>Total: ₹${order.total.toLocaleString()}</strong>
                        </div>
                    </div>
                </div>
            `).join('') : '<div class="empty-state"><i class="fas fa-box-open"></i><h3>No orders yet</h3><p>Start shopping to see your orders here</p></div>'}
        </div>
    `;
}

// Seller Dashboard
function showSellerDashboard() {
    if (!appState.currentUser || appState.currentUser.role !== 'seller') {
        showNotification('Please login as a seller', 'error');
        return;
    }
    
    document.getElementById('homePage').classList.add('hidden');
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.classList.remove('hidden');
    
    const sellerProducts = appState.products.filter(p => p.sellerId === appState.currentUser.id);
    const sellerOrders = appState.orders.filter(o => 
        o.items.some(item => {
            const product = appState.products.find(p => p.id === item.productId);
            return product && product.sellerId === appState.currentUser.id;
        })
    );
    
    const totalSales = sellerOrders.reduce((sum, order) => {
        const sellerItems = order.items.filter(item => {
            const product = appState.products.find(p => p.id === item.productId);
            return product && product.sellerId === appState.currentUser.id;
        });
        return sum + sellerItems.reduce((s, item) => s + (item.price * item.quantity), 0);
    }, 0);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Seller Dashboard</h3>
            <div class="dashboard-nav-item active" onclick="showSellerDashboard()">
                <i class="fas fa-chart-line"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showSellerProducts()">
                <i class="fas fa-box"></i> My Products
            </div>
            <div class="dashboard-nav-item" onclick="showAddProduct()">
                <i class="fas fa-plus"></i> Add Product
            </div>
            <div class="dashboard-nav-item" onclick="showSellerOrders()">
                <i class="fas fa-shopping-bag"></i> Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Dashboard Overview</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">${sellerProducts.length}</div>
                    <div class="stat-label">Total Products</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${sellerOrders.length}</div>
                    <div class="stat-label">Total Orders</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">₹${totalSales.toLocaleString()}</div>
                    <div class="stat-label">Total Sales</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${sellerProducts.reduce((sum, p) => sum + p.stock, 0)}</div>
                    <div class="stat-label">Total Stock</div>
                </div>
            </div>
            
            <h3 style="margin-top: 30px;">Recent Products</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Rating</th>
                            <th>Reviews</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sellerProducts.slice(0, 10).map(p => `
                            <tr>
                                <td>${p.image} ${p.name}</td>
                                <td>₹${p.price.toLocaleString()}</td>
                                <td>${p.stock}</td>
                                <td>${p.rating} ★</td>
                                <td>${p.reviewCount}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showSellerProducts() {
    const sellerProducts = appState.products.filter(p => p.sellerId === appState.currentUser.id);
    
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Seller Dashboard</h3>
            <div class="dashboard-nav-item" onclick="showSellerDashboard()">
                <i class="fas fa-chart-line"></i> Dashboard
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-box"></i> My Products
            </div>
            <div class="dashboard-nav-item" onclick="showAddProduct()">
                <i class="fas fa-plus"></i> Add Product
            </div>
            <div class="dashboard-nav-item" onclick="showSellerOrders()">
                <i class="fas fa-shopping-bag"></i> Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>My Products</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Rating</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sellerProducts.map(p => `
                            <tr>
                                <td>${p.image} ${p.name}</td>
                                <td>${p.category}</td>
                                <td>₹${p.price.toLocaleString()}</td>
                                <td>${p.stock}</td>
                                <td>${p.rating} ★ (${p.reviewCount})</td>
                                <td>
                                    <button class="action-btn btn-edit" onclick="editProduct(${p.id})">Edit</button>
                                    <button class="action-btn btn-delete" onclick="deleteProduct(${p.id})">Delete</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showAddProduct() {
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Seller Dashboard</h3>
            <div class="dashboard-nav-item" onclick="showSellerDashboard()">
                <i class="fas fa-chart-line"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showSellerProducts()">
                <i class="fas fa-box"></i> My Products
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-plus"></i> Add Product
            </div>
            <div class="dashboard-nav-item" onclick="showSellerOrders()">
                <i class="fas fa-shopping-bag"></i> Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Add New Product</h2>
            <form onsubmit="handleAddProduct(event)">
                <div class="form-group">
                    <label>Product Name</label>
                    <input type="text" id="productName" required>
                </div>
                <div class="form-group">
                    <label>Brand</label>
                    <input type="text" id="productBrand" required>
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <select id="productCategory" required>
                        ${appState.categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Price (₹)</label>
                    <input type="number" id="productPrice" required min="1">
                </div>
                <div class="form-group">
                    <label>Stock Quantity</label>
                    <input type="number" id="productStock" required min="0">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="productDescription" required></textarea>
                </div>
                <div class="form-group">
                    <label>Product Icon (Emoji)</label>
                    <input type="text" id="productIcon" placeholder="🔧" maxlength="2" required>
                </div>
                <button type="submit" class="btn btn-primary">Add Product</button>
            </form>
        </div>
    `;
}

function handleAddProduct(event) {
    event.preventDefault();
    
    const newProduct = {
        id: appState.products.length + 1,
        name: document.getElementById('productName').value,
        brand: document.getElementById('productBrand').value,
        category: document.getElementById('productCategory').value,
        price: parseInt(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        description: document.getElementById('productDescription').value,
        image: document.getElementById('productIcon').value,
        sellerId: appState.currentUser.id,
        rating: '0.0',
        reviewCount: 0,
        addedDate: new Date()
    };
    
    appState.products.push(newProduct);
    showNotification('Product added successfully!', 'success');
    showSellerProducts();
}

function editProduct(productId) {
    const product = appState.products.find(p => p.id === productId);
    if (!product) return;
    
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Seller Dashboard</h3>
            <div class="dashboard-nav-item" onclick="showSellerDashboard()">
                <i class="fas fa-chart-line"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showSellerProducts()">
                <i class="fas fa-box"></i> My Products
            </div>
            <div class="dashboard-nav-item" onclick="showAddProduct()">
                <i class="fas fa-plus"></i> Add Product
            </div>
            <div class="dashboard-nav-item" onclick="showSellerOrders()">
                <i class="fas fa-shopping-bag"></i> Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Edit Product</h2>
            <form onsubmit="handleEditProduct(event, ${productId})">
                <div class="form-group">
                    <label>Product Name</label>
                    <input type="text" id="productName" value="${product.name}" required>
                </div>
                <div class="form-group">
                    <label>Brand</label>
                    <input type="text" id="productBrand" value="${product.brand}" required>
                </div>
                <div class="form-group">
                    <label>Category</label>
                    <select id="productCategory" required>
                        ${appState.categories.map(cat => `<option value="${cat}" ${cat === product.category ? 'selected' : ''}>${cat}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Price (₹)</label>
                    <input type="number" id="productPrice" value="${product.price}" required min="1">
                </div>
                <div class="form-group">
                    <label>Stock Quantity</label>
                    <input type="number" id="productStock" value="${product.stock}" required min="0">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="productDescription" required>${product.description}</textarea>
                </div>
                <div class="form-group">
                    <label>Product Icon (Emoji)</label>
                    <input type="text" id="productIcon" value="${product.image}" maxlength="2" required>
                </div>
                <button type="submit" class="btn btn-primary">Update Product</button>
                <button type="button" class="btn btn-outline" onclick="showSellerProducts()">Cancel</button>
            </form>
        </div>
    `;
}

function handleEditProduct(event, productId) {
    event.preventDefault();
    
    const product = appState.products.find(p => p.id === productId);
    if (!product) return;
    
    product.name = document.getElementById('productName').value;
    product.brand = document.getElementById('productBrand').value;
    product.category = document.getElementById('productCategory').value;
    product.price = parseInt(document.getElementById('productPrice').value);
    product.stock = parseInt(document.getElementById('productStock').value);
    product.description = document.getElementById('productDescription').value;
    product.image = document.getElementById('productIcon').value;
    
    showNotification('Product updated successfully!', 'success');
    showSellerProducts();
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        appState.products = appState.products.filter(p => p.id !== productId);
        showNotification('Product deleted successfully!', 'success');
        showSellerProducts();
    }
}

function showSellerOrders() {
    const sellerOrders = appState.orders.filter(o => 
        o.items.some(item => {
            const product = appState.products.find(p => p.id === item.productId);
            return product && product.sellerId === appState.currentUser.id;
        })
    );
    
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Seller Dashboard</h3>
            <div class="dashboard-nav-item" onclick="showSellerDashboard()">
                <i class="fas fa-chart-line"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showSellerProducts()">
                <i class="fas fa-box"></i> My Products
            </div>
            <div class="dashboard-nav-item" onclick="showAddProduct()">
                <i class="fas fa-plus"></i> Add Product
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-shopping-bag"></i> Orders
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Orders</h2>
            ${sellerOrders.length > 0 ? sellerOrders.map(order => {
                const customer = appState.users.find(u => u.id === order.customerId);
                const sellerItems = order.items.filter(item => {
                    const product = appState.products.find(p => p.id === item.productId);
                    return product && product.sellerId === appState.currentUser.id;
                });
                
                return `
                    <div class="order-item">
                        <div class="order-header">
                            <div>
                                <strong>Order ID: ${order.id}</strong><br>
                                <small>Customer: ${customer ? customer.name : 'Unknown'}</small><br>
                                <small>${order.date.toLocaleDateString()}</small>
                            </div>
                            <div>
                                <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span><br>
                                <select onchange="updateOrderStatus('${order.id}', this.value)" style="margin-top: 10px; padding: 5px;">
                                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                                    <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
                                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                                    <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                                </select>
                            </div>
                        </div>
                        <div class="order-products">
                            ${sellerItems.map(item => {
                                const product = appState.products.find(p => p.id === item.productId);
                                return `
                                    <div class="order-product">
                                        <div class="order-product-image">${product.image}</div>
                                        <div style="flex: 1;">
                                            <strong>${product.name}</strong><br>
                                            <small>Qty: ${item.quantity} × ₹${item.price.toLocaleString()}</small>
                                        </div>
                                        <div style="text-align: right;">
                                            <strong>₹${(item.quantity * item.price).toLocaleString()}</strong>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }).join('') : '<div class="empty-state"><i class="fas fa-shopping-bag"></i><h3>No orders yet</h3></div>'}
        </div>
    `;
}

// Admin Dashboard
function showAdminDashboard() {
    if (!appState.currentUser || appState.currentUser.role !== 'admin') {
        showNotification('Access denied', 'error');
        return;
    }
    
    document.getElementById('homePage').classList.add('hidden');
    const dashboardPage = document.getElementById('dashboardPage');
    dashboardPage.classList.remove('hidden');
    
    const totalSales = appState.orders.reduce((sum, o) => sum + o.total, 0);
    const pendingSellers = appState.users.filter(u => u.role === 'seller' && !u.approved);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Admin Panel</h3>
            <div class="dashboard-nav-item active" onclick="showAdminDashboard()">
                <i class="fas fa-chart-bar"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showAdminOrders()">
                <i class="fas fa-shopping-bag"></i> All Orders
            </div>
            <div class="dashboard-nav-item" onclick="showAdminProducts()">
                <i class="fas fa-box"></i> All Products
            </div>
            <div class="dashboard-nav-item" onclick="showAdminUsers()">
                <i class="fas fa-users"></i> Users
            </div>
            <div class="dashboard-nav-item" onclick="showAdminSellers()">
                <i class="fas fa-store"></i> Sellers ${pendingSellers.length > 0 ? `<span style="background: var(--danger); color: white; padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-size: 11px;">${pendingSellers.length}</span>` : ''}
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Admin Dashboard</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">${appState.products.length}</div>
                    <div class="stat-label">Total Products</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${appState.orders.length}</div>
                    <div class="stat-label">Total Orders</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">₹${totalSales.toLocaleString()}</div>
                    <div class="stat-label">Total Sales</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${appState.users.filter(u => u.role === 'customer').length}</div>
                    <div class="stat-label">Customers</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${appState.users.filter(u => u.role === 'seller' && u.approved).length}</div>
                    <div class="stat-label">Active Sellers</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${appState.reviews.length}</div>
                    <div class="stat-label">Total Reviews</div>
                </div>
            </div>
            
            <h3 style="margin-top: 30px;">Recent Orders</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Total</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${appState.orders.slice(-10).reverse().map(o => {
                            const customer = appState.users.find(u => u.id === o.customerId);
                            return `
                                <tr>
                                    <td>${o.id}</td>
                                    <td>${customer ? customer.name : 'Unknown'}</td>
                                    <td>${o.date.toLocaleDateString()}</td>
                                    <td>₹${o.total.toLocaleString()}</td>
                                    <td><span class="status-badge status-${o.status.toLowerCase()}">${o.status}</span></td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showAdminOrders() {
    const dashboardPage = document.getElementById('dashboardPage');
    const pendingSellers = appState.users.filter(u => u.role === 'seller' && !u.approved);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Admin Panel</h3>
            <div class="dashboard-nav-item" onclick="showAdminDashboard()">
                <i class="fas fa-chart-bar"></i> Dashboard
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-shopping-bag"></i> All Orders
            </div>
            <div class="dashboard-nav-item" onclick="showAdminProducts()">
                <i class="fas fa-box"></i> All Products
            </div>
            <div class="dashboard-nav-item" onclick="showAdminUsers()">
                <i class="fas fa-users"></i> Users
            </div>
            <div class="dashboard-nav-item" onclick="showAdminSellers()">
                <i class="fas fa-store"></i> Sellers ${pendingSellers.length > 0 ? `<span style="background: var(--danger); color: white; padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-size: 11px;">${pendingSellers.length}</span>` : ''}
            </div>
        </div>
        <div class="dashboard-content">
            <h2>All Orders</h2>
            ${appState.orders.map(order => {
                const customer = appState.users.find(u => u.id === order.customerId);
                return `
                    <div class="order-item">
                        <div class="order-header">
                            <div>
                                <strong>Order ID: ${order.id}</strong><br>
                                <small>Customer: ${customer ? customer.name : 'Unknown'}</small><br>
                                <small>${order.date.toLocaleDateString()}</small>
                            </div>
                            <div>
                                <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span><br>
                                <select onchange="updateOrderStatus('${order.id}', this.value)" style="margin-top: 10px; padding: 5px;">
                                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                                    <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
                                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                                    <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                                </select>
                            </div>
                        </div>
                        <div class="order-products">
                            ${order.items.map(item => {
                                const product = appState.products.find(p => p.id === item.productId);
                                return `
                                    <div class="order-product">
                                        <div class="order-product-image">${product.image}</div>
                                        <div style="flex: 1;">
                                            <strong>${product.name}</strong><br>
                                            <small>Brand: ${product.brand} | Category: ${product.category}</small><br>
                                            <small>Qty: ${item.quantity} × ₹${item.price.toLocaleString()}</small>
                                        </div>
                                        <div style="text-align: right;">
                                            <strong>₹${(item.quantity * item.price).toLocaleString()}</strong>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                        <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <strong>Shipping Address:</strong><br>
                                <small>${order.shippingAddress.name}, ${order.shippingAddress.phone}<br>
                                ${order.shippingAddress.address1}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}</small>
                            </div>
                            <div style="text-align: right;">
                                <strong>Total: ₹${order.total.toLocaleString()}</strong>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function showAdminProducts() {
    const dashboardPage = document.getElementById('dashboardPage');
    const pendingSellers = appState.users.filter(u => u.role === 'seller' && !u.approved);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Admin Panel</h3>
            <div class="dashboard-nav-item" onclick="showAdminDashboard()">
                <i class="fas fa-chart-bar"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showAdminOrders()">
                <i class="fas fa-shopping-bag"></i> All Orders
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-box"></i> All Products
            </div>
            <div class="dashboard-nav-item" onclick="showAdminUsers()">
                <i class="fas fa-users"></i> Users
            </div>
            <div class="dashboard-nav-item" onclick="showAdminSellers()">
                <i class="fas fa-store"></i> Sellers ${pendingSellers.length > 0 ? `<span style="background: var(--danger); color: white; padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-size: 11px;">${pendingSellers.length}</span>` : ''}
            </div>
        </div>
        <div class="dashboard-content">
            <h2>All Products</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Seller</th>
                            <th>Rating</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${appState.products.map(p => {
                            const seller = appState.users.find(u => u.id === p.sellerId);
                            return `
                                <tr>
                                    <td>${p.id}</td>
                                    <td>${p.image} ${p.name}</td>
                                    <td>${p.category}</td>
                                    <td>₹${p.price.toLocaleString()}</td>
                                    <td>${p.stock}</td>
                                    <td>${seller ? seller.name : 'Unknown'}</td>
                                    <td>${p.rating} ★ (${p.reviewCount})</td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showAdminUsers() {
    const dashboardPage = document.getElementById('dashboardPage');
    const pendingSellers = appState.users.filter(u => u.role === 'seller' && !u.approved);
    const customers = appState.users.filter(u => u.role === 'customer');
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Admin Panel</h3>
            <div class="dashboard-nav-item" onclick="showAdminDashboard()">
                <i class="fas fa-chart-bar"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showAdminOrders()">
                <i class="fas fa-shopping-bag"></i> All Orders
            </div>
            <div class="dashboard-nav-item" onclick="showAdminProducts()">
                <i class="fas fa-box"></i> All Products
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-users"></i> Users
            </div>
            <div class="dashboard-nav-item" onclick="showAdminSellers()">
                <i class="fas fa-store"></i> Sellers ${pendingSellers.length > 0 ? `<span style="background: var(--danger); color: white; padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-size: 11px;">${pendingSellers.length}</span>` : ''}
            </div>
        </div>
        <div class="dashboard-content">
            <h2>All Users</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${customers.map(u => `
                            <tr>
                                <td>${u.id}</td>
                                <td>${u.name}</td>
                                <td>${u.username}</td>
                                <td>${u.email}</td>
                                <td><span class="status-badge status-delivered">${u.role}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function showAdminSellers() {
    const dashboardPage = document.getElementById('dashboardPage');
    const sellers = appState.users.filter(u => u.role === 'seller');
    const pendingSellers = sellers.filter(s => !s.approved);
    
    dashboardPage.innerHTML = `
        <div class="dashboard-nav">
            <h3>Admin Panel</h3>
            <div class="dashboard-nav-item" onclick="showAdminDashboard()">
                <i class="fas fa-chart-bar"></i> Dashboard
            </div>
            <div class="dashboard-nav-item" onclick="showAdminOrders()">
                <i class="fas fa-shopping-bag"></i> All Orders
            </div>
            <div class="dashboard-nav-item" onclick="showAdminProducts()">
                <i class="fas fa-box"></i> All Products
            </div>
            <div class="dashboard-nav-item" onclick="showAdminUsers()">
                <i class="fas fa-users"></i> Users
            </div>
            <div class="dashboard-nav-item active">
                <i class="fas fa-store"></i> Sellers ${pendingSellers.length > 0 ? `<span style="background: var(--danger); color: white; padding: 2px 6px; border-radius: 10px; margin-left: 5px; font-size: 11px;">${pendingSellers.length}</span>` : ''}
            </div>
        </div>
        <div class="dashboard-content">
            <h2>Sellers Management</h2>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Shop Name</th>
                            <th>Contact</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${sellers.map(s => `
                            <tr>
                                <td>${s.id}</td>
                                <td>${s.name}</td>
                                <td>${s.shopName || 'N/A'}</td>
                                <td>${s.contact || 'N/A'}</td>
                                <td>${s.email}</td>
                                <td><span class="status-badge status-${s.approved ? 'delivered' : 'pending'}">${s.approved ? 'Approved' : 'Pending'}</span></td>
                                <td>
                                    ${!s.approved ? `<button class="action-btn btn-approve" onclick="approveSeller(${s.id})">Approve</button>` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function approveSeller(sellerId) {
    const seller = appState.users.find(u => u.id === sellerId);
    if (seller) {
        seller.approved = true;
        showNotification('Seller approved successfully!', 'success');
        showAdminSellers();
    }
}

function updateOrderStatus(orderId, newStatus) {
    const order = appState.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        showNotification('Order status updated!', 'success');
        
        // Refresh the current view
        if (appState.currentUser.role === 'admin') {
            showAdminOrders();
        } else if (appState.currentUser.role === 'seller') {
            showSellerOrders();
        }
    }
}

// Utility Functions
function showHomePage() {
    document.getElementById('homePage').classList.remove('hidden');
    document.getElementById('dashboardPage').classList.add('hidden');
    appState.filters = {
        category: null,
        minPrice: null,
        maxPrice: null,
        minRating: 0,
        searchQuery: ''
    };
    document.getElementById('searchInput').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    renderCategories();
    renderProducts();
    document.getElementById('pageTitle').textContent = 'All Products';
}

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notification.className = `notification ${type} active`;
    notificationText.textContent = message;
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('active');
        });
    }
    
    if (!event.target.closest('.search-bar')) {
        document.getElementById('searchSuggestions').classList.remove('active');
    }
});

// Initialize app on load
initApp();