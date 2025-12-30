CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    grade VARCHAR(50),
    description TEXT,
    price DECIMAL(10, 2),
    stock INT,
    image_url VARCHAR(255)
);


TRUNCATE TABLE products;

INSERT INTO products (name, grade, description, price, stock, image_url) VALUES 
('Ceylon Alba Cinnamon', 'Alba', 'The finest and rarest grade. Slender quills with sweet aroma.', 5500.00, 50, 'image/alba.jpg'),
('Continental 5 Special', 'C5-Sp', 'Highly sought after premium grade. Smooth, golden brown quills.', 4200.00, 100, 'image/alba.jpg'),
('Continental 4 Grade', 'C4', 'Popular export grade. Good quality quills with excellent flavor.', 3800.00, 150, 'image/alba.jpg'),
('Continental 3 Grade', 'C3', 'Standard commercial grade. Slightly coarser than C4.', 3400.00, 200, 'image/alba.jpg'),
('Continental 2 Grade', 'C2', 'Common grade for general use. Good value for money.', 3000.00, 250, 'image/alba.jpg'),
('Continental 1 Grade', 'C1', 'Entry-level quill grade. Ideal for grinding and industrial use.', 2600.00, 300, 'image/alba.jpg'),
('Hamburg 1 Grade', 'H1', 'Thicker quills, often used in European markets.', 2400.00, 200, 'image/chips.jpg'),
('Hamburg 2 Grade', 'H2', 'Coarse quills with strong flavor.', 2100.00, 250, 'image/chips.jpg'),
('Cinnamon Powder (Premium)', 'Powder', 'Finely ground premium quills. 100% pure.', 1800.00, 500, 'image/powder.jpg'),
('Cinnamon Chips/Quillings', 'Chips', 'Broken pieces, perfect for distillation and oil extraction.', 1200.00, 1000, 'image/chips.jpg');


CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    message TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_amount DECIMAL(10, 2),
    order_details JSON,
    ordered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);