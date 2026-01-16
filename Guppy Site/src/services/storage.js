// Encrypted localStorage wrapper for secure data persistence
import { encryptData, decryptData, hashPassword } from '../utils/security';

const STORAGE_KEYS = {
    USERS: 'guppy_users',
    PRODUCTS: 'guppy_products',
    ORDERS: 'guppy_orders',
    CART: 'guppy_cart',
    SESSION: 'guppy_session',
    CSRF_TOKEN: 'guppy_csrf',
};

/**
 * Secure storage service
 */
class StorageService {
    setItem(key, value) {
        try {
            const encrypted = encryptData(value);
            localStorage.setItem(key, encrypted);

            // Dispatch custom event for real-time updates within the same window
            window.dispatchEvent(new CustomEvent('guppy-storage-change', {
                detail: { key, value }
            }));

            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    }

    getItem(key) {
        try {
            const encrypted = localStorage.getItem(key);
            if (!encrypted) return null;
            return decryptData(encrypted);
        } catch (error) {
            console.error('Storage get error:', error);
            return null;
        }
    }

    removeItem(key) {
        localStorage.removeItem(key);
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('guppy-storage-change', {
            detail: { key, value: null }
        }));
    }

    clear() {
        Object.values(STORAGE_KEYS).forEach(key => {
            this.removeItem(key);
        });
    }
}

const storage = new StorageService();

// Initialize default admin user and sample products
export const initializeData = () => {
    let users = storage.getItem(STORAGE_KEYS.USERS);
    if (!users) {
        const defaultUsers = [
            {
                id: '1',
                email: 'admin@guppystore.com',
                username: 'admin',
                password: hashPassword('Gowtham637#'), // Generate hash dynamically
                role: 'admin',
                name: 'Admin User',
                createdAt: new Date().toISOString(),
            }
        ];
        storage.setItem(STORAGE_KEYS.USERS, defaultUsers);
    } else {
        // Enforce correct admin credentials (fix for existing users)
        const adminIndex = users.findIndex(u => u.username === 'admin');
        if (adminIndex !== -1) {
            const freshHash = hashPassword('Gowtham637#');
            if (users[adminIndex].password !== freshHash) {
                users[adminIndex].password = freshHash;
                storage.setItem(STORAGE_KEYS.USERS, users);
                console.log('Admin password hash updated to correct value');
            }
        }
    }

    const products = storage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!products) {
        const defaultProducts = [
            {
                id: '1',
                name: 'Blue Moscow Guppy',
                description: 'Stunning blue coloration with elegant finnage. Hardy and perfect for beginners.',
                price: 499,
                stock: 25,
                category: 'Moscow',
                imageUrl: '/guppy1.jpg',
                color: 'Blue',
                featured: true,
            },
            {
                id: '2',
                name: 'Red Dragon Guppy',
                description: 'Vibrant red body with flowing tail. Excellent breeding quality.',
                price: 599,
                stock: 18,
                category: 'Dragon',
                imageUrl: '/guppy2.jpg',
                color: 'Red',
                featured: true,
            },
            {
                id: '3',
                name: 'Platinum Cobra Guppy',
                description: 'Unique platinum coloration with snake skin pattern. Rare variety.',
                price: 799,
                stock: 12,
                category: 'Cobra',
                imageUrl: '/guppy3.jpg',
                color: 'White',
                featured: true,
            },
            {
                id: '4',
                name: 'Yellow Tuxedo Guppy',
                description: 'Bright yellow with black tuxedo pattern. Active and colorful.',
                price: 399,
                stock: 30,
                category: 'Tuxedo',
                imageUrl: '/guppy4.jpg',
                color: 'Yellow',
                featured: false,
            },
            {
                id: '5',
                name: 'Neon Blue Guppy',
                description: 'Electric blue coloration that glows under light. Beautiful fins.',
                price: 549,
                stock: 20,
                category: 'Neon',
                imageUrl: '/guppy5.jpg',
                color: 'Blue',
                featured: false,
            },
            {
                id: '6',
                name: 'Rainbow Guppy',
                description: 'Multi-colored beauty with vibrant rainbow pattern throughout body.',
                price: 649,
                stock: 15,
                category: 'Rainbow',
                imageUrl: '/guppy6.jpg',
                color: 'Multi',
                featured: true,
            },
            {
                id: '7',
                name: 'Black Moscow Guppy',
                description: 'Deep black coloration. Stunning contrast with other varieties.',
                price: 599,
                stock: 22,
                category: 'Moscow',
                imageUrl: '/guppy7.jpg',
                color: 'Black',
                featured: false,
            },
            {
                id: '8',
                name: 'Pink Flamingo Guppy',
                description: 'Delicate pink hues with flowing tails. Peaceful and elegant.',
                price: 699,
                stock: 14,
                category: 'Flamingo',
                imageUrl: '/guppy8.jpg',
                color: 'Pink',
                featured: false,
            },
        ];
        storage.setItem(STORAGE_KEYS.PRODUCTS, defaultProducts);
    }

    const orders = storage.getItem(STORAGE_KEYS.ORDERS);
    if (!orders) {
        storage.setItem(STORAGE_KEYS.ORDERS, []);
    }

    // Initialize Block Lists
    if (!storage.getItem('guppy_blocked_users')) {
        storage.setItem('guppy_blocked_users', []);
    }
    if (!storage.getItem('guppy_blocked_devices')) {
        storage.setItem('guppy_blocked_devices', []);
    }

    // Initialize content
    if (!storage.getItem('guppy_content')) {
        storage.setItem('guppy_content', {
            siteTitle: 'Guppy Paradise',
            aboutText: `Welcome to Guppy Paradise, your premier destination for high-quality guppies and aquarium supplies.
            
We are passionate hobbyists dedicated to providing the healthiest, most vibrant fish to enthusiasts across India. Our journey began with a single tank and has grown into a full-fledged breeding operation and store.

We pride ourselves on:
- High-quality genetics
- Disease-free fish
- Sustainable breeding practices
- Expert advice and support`,
            contactEmail: 'support@guppyparadise.in',
            contactPhone: '+91 63740 25998',
            contactAddress: '123 Aqua Lane, Chennai, Tamil Nadu, 600001',
            returnPolicy: `**Live Arrival Guarantee**
We guarantee that your fish will arrive alive and healthy. In the rare case of DOA (Dead on Arrival), please send us a clear photo of the fish in the unopened bag within 1 hour of delivery.

**Returns**
Due to the nature of live animals, we do not accept returns on fish once the bag has been opened.
Hard goods (tanks, filters, etc.) can be returned within 7 days if unused and in original packaging.`,
            careGuide: `**Guppy Care 101**
- **Tank Size:** Minimum 5 gallons for a trio.
- **pH:** 6.8 - 7.8
- **Temperature:** 72°F - 82°F (22°C - 28°C)
- **Diet:** High-quality flake food, frozen daphnia, brine shrimp.
- **Maintenance:** 25% water change weekly.

**Betta Care**
- **Tank Size:** Minimum 5 gallons.
- **Flow:** Low flow filter.
- **Tank Mates:** Solitary (males).`,
            faq: [
                { q: "Do you ship to all of India?", a: "Yes, we ship to all serviceable pincodes across India via express courier." },
                { q: "How are fish packed?", a: "Fish are packed in breathable bags with oxygen and insulation to ensure safety during transit." },
                { q: "When will my order ship?", a: "We ship orders on Mondays and Tuesdays to avoid weekend delays." }
            ]
        });
    }

    // Initialize Sections and Categories
    if (!storage.getItem('guppy_sections')) {
        const defaultSections = [
            { id: 'sec_live_fish', name: 'Live Fish' },
            { id: 'sec_accessories', name: 'Accessories' }
        ];
        storage.setItem('guppy_sections', defaultSections);
    }

    if (!storage.getItem('guppy_categories')) {
        // Migrate existing categories if possible, or seed defaults
        const defaultCategories = [
            { id: 'cat_guppy', sectionId: 'sec_live_fish', name: 'Guppy', description: 'Colorful and hardy freshwater fish.' },
            { id: 'cat_betta', sectionId: 'sec_live_fish', name: 'Betta', description: 'Siamese fighting fish.' },
            { id: 'cat_tanks', sectionId: 'sec_accessories', name: 'Tanks', description: 'Aquariums and bowls.' },
            { id: 'cat_food', sectionId: 'sec_accessories', name: 'Food', description: 'Nutritious food for your fish.' },
            { id: 'cat_equipment', sectionId: 'sec_accessories', name: 'Equipment', description: 'Heaters, filters, and more.' }
        ];
        storage.setItem('guppy_categories', defaultCategories);
    }

    // Expand product catalog if needed & Migrate Products to use Category IDs
    const allProducts = storage.getItem(STORAGE_KEYS.PRODUCTS) || [];
    let productsUpdated = false;

    // 1. Ensure new products exist (from previous step, but safe to keep)
    if (!allProducts.some(p => p.name.includes('Betta'))) {
        const newProducts = [
            {
                id: '101',
                name: 'Red Veil Tail Betta',
                description: 'Classic red Betta with long, flowing fins.',
                price: 299,
                stock: 10,
                category: 'Betta', // Temporary string, will be migrated below
                imageUrl: 'https://placehold.co/400x300/800000/FFF?text=Red+Betta',
                color: 'Red',
                featured: true,
            },
            {
                id: '102',
                name: 'Blue Crowntail Betta',
                description: 'Stunning blue Betta with unique spiky tail rays.',
                price: 349,
                stock: 8,
                category: 'Betta',
                imageUrl: 'https://placehold.co/400x300/000080/FFF?text=Blue+Crowntail',
                color: 'Blue',
                featured: false,
            },
            {
                id: '201',
                name: '5 Gallon Rimless Tank',
                description: 'High-clarity low-iron glass aquarium.',
                price: 1499,
                stock: 5,
                category: 'Accessories',
                imageUrl: 'https://placehold.co/400x300/CCCCCC/000?text=5G+Tank',
                color: 'Clear',
                featured: false,
            },
            {
                id: '202',
                name: 'Premium Flake Food (50g)',
                description: 'Color-enhancing diet.',
                price: 199,
                stock: 50,
                category: 'Accessories',
                imageUrl: 'https://placehold.co/400x300/FFD700/000?text=Flake+Food',
                color: 'N/A',
                featured: false,
            },
            {
                id: '203',
                name: 'Mini Aquarium Heater (25W)',
                description: 'Submersible heater.',
                price: 599,
                stock: 15,
                category: 'Accessories',
                imageUrl: 'https://placehold.co/400x300/333333/FFF?text=Heater',
                color: 'Black',
                featured: false,
            }
        ];
        allProducts.push(...newProducts);
        productsUpdated = true;
    }

    // 2. Migration: Map string categories to IDs
    // We'll create dynamic categories for any "Guppy" subtypes we find (Moscow, Dragon, etc)
    const sections = storage.getItem('guppy_sections');
    const categories = storage.getItem('guppy_categories');
    let categoriesUpdated = false;

    allProducts.forEach(p => {
        // If product already has a categoryId, skip
        if (p.categoryId) return;

        let categoryName = p.category; // Old string

        // Map common "Accessories" to specific subsections if possible
        if (categoryName === 'Accessories') {
            if (p.name.includes('Tank')) categoryName = 'Tanks';
            else if (p.name.includes('Food')) categoryName = 'Food';
            else categoryName = 'Equipment';
        }

        // Find existing category
        let category = categories.find(c => c.name === categoryName);

        // If not found, assume it's a specific Guppy type (e.g., Moscow, Dragon) and add it under "Live Fish" -> "Guppy"?? 
        // OR make them their own categories under Live Fish? User asked for "Guppy Section contains variety". 
        // Let's make "Guppy" a Category, and use 'color' or 'variety' for subtypes? 
        // NO, the user said: "Live Fish section contains Guppy, Betta... Guppy section contains variety". 
        // This implies Guppy is a SECTION? No, "Live Fish section contains Guppy". So Guppy is a Category.
        // But then "Guppy section contains variety". 
        // Let's treat "Moscow", "Dragon" as *Products* under the "Guppy" Category. 
        // Wait, current data has category='Moscow'. 
        // So we should map 'Moscow' -> Category: 'Guppy'. 

        // MAPPING STRATEGY:
        // Moscow, Dragon, Cobra, Tuxedo, Neon, Rainbow, Flamingo -> 'Guppy' Category.
        // Betta -> 'Betta' Category.
        // Accessories -> Mapped above.

        const guppyVarieties = ['Moscow', 'Dragon', 'Cobra', 'Tuxedo', 'Neon', 'Rainbow', 'Flamingo'];

        if (guppyVarieties.includes(categoryName)) {
            category = categories.find(c => c.name === 'Guppy');
        } else if (categoryName === 'Betta') {
            category = categories.find(c => c.name === 'Betta');
        }

        if (category) {
            p.categoryId = category.id;
            p.sectionId = category.sectionId;
            // Keep original variety name in description or a new 'variety' field if needed, 
            // but for now relying on Product Name is enough.
        } else {
            // Fallback: Create a new Miscellaneous category if really unknown
            // For now, default to Guppy if it looks like a fish
            p.categoryId = 'cat_guppy';
            p.sectionId = 'sec_live_fish';
        }
        productsUpdated = true;
    });

    if (categoriesUpdated) {
        storage.setItem('guppy_categories', categories);
    }
    if (productsUpdated) {
        storage.setItem(STORAGE_KEYS.PRODUCTS, allProducts);
    }
};

export { storage, STORAGE_KEYS };
