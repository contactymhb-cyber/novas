-- Run this AFTER the initial database.sql to update image fields to local filenames.
-- Each item's image becomes "{id}.jpg" stored in Backend/assets/items/

UPDATE items SET image = CONCAT(id, '.jpg') WHERE image LIKE 'https://images.unsplash.com/%';

-- Also update item 10's source URL since the original was removed
-- (already downloaded as 10.jpg from an alternative source)
