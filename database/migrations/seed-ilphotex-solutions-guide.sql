INSERT IGNORE INTO recent_documents
  (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by)
VALUES
  (
    'ilphotex-company-solutions-guide',
    'ILPHOTEX LTD: Company Solutions Guide',
    'An illustrated overview of custom school and business systems, payment workflows, mobile apps, online commerce, logistics, and other digital solutions ILPHOTEX can plan with organizations.',
    YEAR(CURRENT_DATE),
    '/recent-documents/ilphotex-company-solutions-guide.pdf',
    '/recent-documents/ilphotex-company-solutions-guide-cover.svg',
    1,
    0,
    NULL
  );
