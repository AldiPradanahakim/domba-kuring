-- SQL ini aman dijalankan berulang di Supabase SQL Editor.
-- Tujuan: menyelaraskan data fasilitas dengan kebijakan harga terbaru.

update public.facilities
set
  price = 700000,
  price_label = '/ malam',
  description = 'Villa nyaman dengan fasilitas king size bed, AC, TV, bathtub, alat gym, dan sofa.',
  is_calculator_item = false,
  updated_at = now()
where name = 'Villa';
