INSERT IGNORE INTO recent_documents
  (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by)
VALUES
  (
    'inoni-school-management-system-guide',
    'INONI School Management System: Coming Soon',
    'An English-language launch overview of INONI by ILPHOTEX: school portals, academic and finance management, SDMS integration, bank fee payments, protected information handling, and free access through ILPHOTEX education support.',
    YEAR(CURRENT_DATE),
    '/recent-documents/inoni-school-management-system-guide.pdf',
    '/recent-documents/inoni-school-management-system-cover.svg',
    1,
    0,
    NULL
  );
