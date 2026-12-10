CREATE TABLE IF NOT EXISTS recent_documents (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(150) NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  published_year YEAR NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  cover_path VARCHAR(255) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  is_default TINYINT(1) NOT NULL DEFAULT 0,
  created_by INT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_recent_documents_slug (slug),
  KEY idx_recent_documents_published (is_published, created_at, id),
  CONSTRAINT fk_recent_documents_admin FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO recent_documents
  (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by)
VALUES
  (
    'internal-internship-program-curriculum',
    'ILPHOTEX Academy Internal Internship Program: Course Guide',
    'A practical guide to the internship learning tracks, course topics, hands-on activities, and project outcomes.',
    YEAR(CURRENT_DATE),
    '/recent-documents/internal-internship-program-curriculum.pdf',
    '/recent-documents/internal-internship-program-cover.svg',
    1,
    1,
    NULL
  );
