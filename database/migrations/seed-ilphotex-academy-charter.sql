INSERT IGNORE INTO recent_documents
  (slug,title,description,published_year,file_path,cover_path,is_published,is_default,created_by)
VALUES
  (
    'ilphotex-academy-academic-services-charter',
    'ILPHOTEX Academy Academic Services Charter',
    'A practical guide to ILPHOTEX Academy learning programs, admissions, assessment, learner rights and responsibilities, support, and internship pathways.',
    YEAR(CURRENT_DATE),
    '/recent-documents/ilphotex-academy-academic-services-charter.pdf',
    '/recent-documents/ilphotex-academy-academic-services-charter-cover.svg',
    1,
    0,
    NULL
  );
