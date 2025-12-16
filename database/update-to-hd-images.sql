-- Update existing movies to use HD images (1920px width, quality 90)
USE movixflix;

UPDATE movies SET cover_image = REPLACE(cover_image, 'w=800', 'w=1920&q=90') WHERE cover_image LIKE '%w=800%';

-- Verify update
SELECT id, title, cover_image FROM movies LIMIT 5;

