
INSERT INTO products
(name, description, brand, price, category,
 release_date, available, quantity)
SELECT
'Tata Nexon',
'A compact SUV with excellent safety features and performance.',
'Tata Motors',
750000,
'Cars',
'2024-01-14',
TRUE,
50
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Tata Nexon'
);

INSERT INTO products
(name, description, brand, price, category,
 release_date, available, quantity)
SELECT
'Maruti Suzuki Swift',
'A popular hatchback known for its fuel efficiency.',
'Maruti Suzuki',
550000,
'Cars',
'2024-01-31',
TRUE,
100
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Maruti Suzuki Swift'
);

INSERT INTO products
(name, description, brand, price, category,
 release_date, available, quantity)
SELECT
'Hyundai Creta',
'A stylish SUV with modern features.',
'Hyundai',
950000,
'Cars',
'2024-02-15',
TRUE,
40
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Hyundai Creta'
);

INSERT INTO products
(name, description, brand, price, category,
 release_date, available, quantity)
SELECT
'Mahindra Thar',
'An off-road SUV designed for adventure.',
'Mahindra',
1200000,
'Cars',
'2024-03-10',
TRUE,
30
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Mahindra Thar'
);
