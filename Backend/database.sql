-- ============================================================
-- NovaX Database Schema
-- ============================================================

-- ---- USERS ----
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    adresse VARCHAR(255) DEFAULT NULL,
    ville VARCHAR(100) DEFAULT NULL,
    code_postal VARCHAR(20) DEFAULT NULL,
    telephone VARCHAR(20) DEFAULT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---- ITEMS ----
CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255) DEFAULT NULL,
    price DECIMAL(10, 2) NOT NULL,
    old_price DECIMAL(10, 2) DEFAULT NULL,
    badge VARCHAR(20) DEFAULT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT DEFAULT NULL,
    image VARCHAR(255) DEFAULT NULL,
    sizes TEXT DEFAULT NULL,         -- JSON array: ["XS","S","M","L","XL"]
    colors TEXT DEFAULT NULL,        -- JSON array: ["#1a1a1a","#e8d9b8"]
    stock INT DEFAULT 0,
    featured TINYINT(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---- ORDERS ----
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reference VARCHAR(20) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---- ORDER ITEMS (junction) ----
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    size VARCHAR(20) DEFAULT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ---- STATS (single row, updated via triggers) ----
CREATE TABLE IF NOT EXISTS stats (
    id INT PRIMARY KEY DEFAULT 1,
    total_revenue DECIMAL(12, 2) DEFAULT 0,
    total_items_sold INT DEFAULT 0,
    total_deliveries INT DEFAULT 0,
    total_orders INT DEFAULT 0,
    total_users INT DEFAULT 0,
    best_selling_category VARCHAR(50) DEFAULT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Initialize stats row
INSERT INTO stats (id) VALUES (1);

-- ---- HOMEPAGE SECTIONS (nouveautés / bestsellers) ----
CREATE TABLE IF NOT EXISTS homepage_sections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    section ENUM('nouveautes', 'bestsellers') NOT NULL,
    item_id INT NOT NULL,
    position INT NOT NULL DEFAULT 0,
    role ENUM('main', 'secondary') DEFAULT 'secondary',
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
    UNIQUE KEY unique_section_item (section, item_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ============================================================
-- TRIGGERS
-- ============================================================

DELIMITER //

-- After a new order is inserted
CREATE TRIGGER after_order_insert
AFTER INSERT ON orders
FOR EACH ROW
BEGIN
    UPDATE stats SET
        total_orders = total_orders + 1,
        total_revenue = total_revenue + NEW.total
    WHERE id = 1;
END //

-- After an order status is updated
CREATE TRIGGER after_order_update
AFTER UPDATE ON orders
FOR EACH ROW
BEGIN
    -- Delivered
    IF NEW.status = 'delivered' AND OLD.status != 'delivered' THEN
        UPDATE stats SET total_deliveries = total_deliveries + 1 WHERE id = 1;
    END IF;
    -- Cancelled: subtract revenue
    IF NEW.status = 'cancelled' AND OLD.status != 'cancelled' THEN
        UPDATE stats SET total_revenue = total_revenue - OLD.total WHERE id = 1;
    END IF;
    -- Un-cancelled (edge case): re-add revenue
    IF OLD.status = 'cancelled' AND NEW.status != 'cancelled' THEN
        UPDATE stats SET total_revenue = total_revenue + NEW.total WHERE id = 1;
    END IF;
END //

-- After order items are inserted
CREATE TRIGGER after_order_item_insert
AFTER INSERT ON order_items
FOR EACH ROW
BEGIN
    UPDATE stats SET total_items_sold = total_items_sold + NEW.quantity WHERE id = 1;

    -- Update best selling category
    UPDATE stats SET best_selling_category = (
        SELECT i.category
        FROM order_items oi
        JOIN items i ON i.id = oi.item_id
        GROUP BY i.category
        ORDER BY SUM(oi.quantity) DESC
        LIMIT 1
    ) WHERE id = 1;
END //

-- After a new user is created
CREATE TRIGGER after_user_insert
AFTER INSERT ON users
FOR EACH ROW
BEGIN
    UPDATE stats SET total_users = total_users + 1 WHERE id = 1;
END //

DELIMITER ;


-- ============================================================
-- SEED DATA — Items (matching existing frontend products)
-- ============================================================

INSERT INTO items (reference, name, subtitle, price, old_price, badge, category, description, image, sizes, colors, stock, featured) VALUES
('NX-TEE-001', 'Nova Oversized Tee', 'Essential — Coton Bio', 89.00, NULL, 'new', 'tops', 'T-shirt oversize en coton biologique. Coupe décontractée, finitions premium. Fabriqué au Portugal.', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', '["XS","S","M","L","XL"]', '["#1a1a1a","#e8d9b8","#5c5c5c"]', 35, 0),
('NX-CRG-002', 'Shadow Cargo Pants', 'Streetwear — Ripstop', 145.00, NULL, 'new', 'bottoms', 'Pantalon cargo en tissu ripstop résistant. Poches latérales fonctionnelles, coupe ajustée.', 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', '["S","M","L","XL"]', '["#1a1a1a","#3d3d2e"]', 28, 0),
('NX-HOD-003', 'Phantom Hoodie', 'Premium — 420gsm', 165.00, 195.00, 'sold', 'tops', 'Hoodie épais 420gsm en coton premium. Capuche doublée, poche kangourou.', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80', '["S","M","L","XL"]', '["#1a1a1a","#2d2d3d"]', 15, 0),
('NX-JKT-004', 'Minimal Jacket', 'Outerwear — Nylon', 245.00, NULL, NULL, 'outerwear', 'Veste légère en nylon technique. Design minimaliste, imperméable.', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80', '["S","M","L","XL"]', '["#1a1a1a"]', 20, 0),
('NX-LSL-005', 'Void Long Sleeve', 'Édition Limitée', 110.00, NULL, 'new', 'tops', 'T-shirt manches longues édition limitée. Graphique exclusif, coton biologique.', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80', '["XS","S","M","L"]', '["#1a1a1a","#e8d9b8"]', 12, 0),
('NX-JOG-006', 'Essential Jogger', 'Comfort — French Terry', 125.00, NULL, NULL, 'bottoms', 'Jogger en French Terry 350gsm. Coupe slim, taille élastique avec cordon.', 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80', '["S","M","L","XL"]', '["#1a1a1a","#5c5c5c","#3d3d2e"]', 40, 0),
('NX-BMB-007', 'Eclipse Bomber', 'Outerwear — Satin', 285.00, 320.00, 'sold', 'outerwear', 'Bomber jacket en satin premium. Doublure matelassée, finitions métalliques.', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', '["S","M","L"]', '["#1a1a1a"]', 8, 0),
('NX-DNM-008', 'Raw Denim Slim', 'Selvedge — 14oz', 195.00, NULL, NULL, 'bottoms', 'Jean selvedge brut 14oz. Coupe slim, non lavé pour un vieillissement unique.', 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80', '["28","30","32","34","36"]', '["#1a1a2e","#1a1a1a"]', 22, 0),
('NX-SET-009', 'Archive Collection Set', 'Collection — SS26', 395.00, NULL, NULL, 'sets', 'Ensemble complet de la collection Archive. Includes veste et pantalon assortis.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80', '["S","M","L"]', '["#1a1a1a"]', 10, 1),
('NX-CAP-010', 'Stealth Cap', 'Accessoire — 6-Panel', 55.00, NULL, 'new', 'accessories', 'Casquette 6-panel en coton lavé. Logo brodé discret.', 'https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=600&q=80', '["ONE SIZE"]', '["#1a1a1a","#e8d9b8"]', 50, 0),
('NX-TOT-011', 'Onyx Tote Bag', 'Accessoire — Canvas', 75.00, 95.00, 'sold', 'accessories', 'Tote bag en canvas épais. Poches intérieures, anses renforcées.', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', '["ONE SIZE"]', '["#1a1a1a"]', 30, 0);
