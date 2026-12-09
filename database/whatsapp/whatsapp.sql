-- Struktur tabel whatsapp_settings
CREATE TABLE IF NOT EXISTS whatsapp_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    	oken VARCHAR(255) NULL COMMENT 'Token API Fonnte',
    usiness_number VARCHAR(30) NULL COMMENT 'Nomor WhatsApp bisnis (dari Fonnte)',
    usiness_name VARCHAR(100) NULL COMMENT 'Nama akun WhatsApp bisnis (dari Fonnte)',
    device_status VARCHAR(50) DEFAULT 'disconnect' COMMENT 'Status koneksi: connect / disconnect',
    destination_number VARCHAR(30) NULL COMMENT 'Nomor tujuan untuk simulasi pengiriman',
    special_info TEXT NULL COMMENT 'Informasi khusus yang diikutkan saat dikirim (default kosong)',
    default_template TEXT NULL COMMENT 'Template pesan default sistem',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default row jika belum ada
INSERT INTO whatsapp_settings (id, 	oken, usiness_number, usiness_name, device_status, destination_number, special_info, default_template)
SELECT 1, '', '', '', 'disconnect', '', '', 'Halo {nama}, pesanan laundry Anda dengan kode {kode_pesanan} saat ini berstatus {status}. Total tagihan: {total}.'
WHERE NOT EXISTS (SELECT 1 FROM whatsapp_settings WHERE id = 1);
