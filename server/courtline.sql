PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;
CREATE TABLE comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    , status TEXT NOT NULL DEFAULT 'pending');
INSERT INTO comments VALUES(1,'Test','Hello','2026-06-23 04:02:37','pending');
INSERT INTO comments VALUES(2,'test','test','2026-06-23 12:01:32','pending');
INSERT INTO comments VALUES(3,'test','test','2026-06-23 12:01:32','pending');
INSERT INTO comments VALUES(4,'test','test','2026-06-23 12:01:32','pending');
CREATE TABLE feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
CREATE TABLE venue_stats (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL,
      review_total INTEGER NOT NULL DEFAULT 0,
      cleanliness_rating REAL,
      court_condition_rating REAL,
      communication_rating REAL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
INSERT INTO venue_stats VALUES(1,5.0,199,30,4.98,4.96,4.96,'2026-06-23 12:01:31');
CREATE TABLE venue_stats_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL,
      review_total INTEGER NOT NULL,
      cleanliness_rating REAL,
      court_condition_rating REAL,
      communication_rating REAL,
      changed_by TEXT NOT NULL,
      change_reason TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
INSERT INTO venue_stats_history VALUES(1,5.0,197,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 04:02:37');
INSERT INTO venue_stats_history VALUES(2,5.0,197,30,NULL,NULL,NULL,'admin','manual_put','2026-06-23 04:02:37');
INSERT INTO venue_stats_history VALUES(3,5.0,197,30,NULL,NULL,NULL,'ayo_snapshot','startup_sync','2026-06-23 08:54:21');
INSERT INTO venue_stats_history VALUES(4,5.0,199,30,4.98,4.96,4.96,'ayo_snapshot','startup_sync','2026-06-23 08:54:21');
INSERT INTO venue_stats_history VALUES(5,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:30');
INSERT INTO venue_stats_history VALUES(6,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:30');
INSERT INTO venue_stats_history VALUES(7,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:30');
INSERT INTO venue_stats_history VALUES(8,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:30');
INSERT INTO venue_stats_history VALUES(9,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:31');
INSERT INTO venue_stats_history VALUES(10,5.0,199,30,4.98,4.96,4.96,'admin','manual_put','2026-06-23 12:01:31');
CREATE TABLE reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT NOT NULL DEFAULT 'curated',
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      court TEXT,
      rating INTEGER CHECK (rating IS NULL OR (rating BETWEEN 1 AND 5)),
      review_date DATE,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
INSERT INTO reviews VALUES(1,'ayo','Arasy','lapang terbaik di cimahi sejauh ini sih. cuman req kak buat promosi/diskon/dll juga biar ga kalah sama sebelah 😁','Vibora Court',5,'2026-05-12',1,'2026-06-23 04:02:35','2026-06-23 12:01:09');
INSERT INTO reviews VALUES(2,'ayo','Batin Permaisuri','venuenya keren bangett.. de best pkoknya','Vibora Court',5,'2026-01-21',1,'2026-06-23 04:02:35','2026-06-23 12:01:09');
INSERT INTO reviews VALUES(3,'ayo','Rilo Puji Adicondro','terbaik courtline','Bandeja Court',5,'2026-02-11',1,'2026-06-23 04:02:35','2026-06-23 12:01:09');
INSERT INTO reviews VALUES(4,'ayo','Armanda Chandra','keren','Bandeja Court',5,'2026-04-02',1,'2026-06-23 04:02:35','2026-06-23 12:01:09');
INSERT INTO reviews VALUES(8,'ayo','Valqy Putra','yaa','Vibora Court',5,'2026-02-05',1,'2026-06-23 08:54:21','2026-06-23 12:01:09');
INSERT INTO reviews VALUES(10,'ayo','Ivan Budiman','TOP 👍','Vibora Court',5,'2026-01-09',1,'2026-06-23 08:54:21','2026-06-23 12:01:09');
PRAGMA writable_schema=ON;
CREATE TABLE IF NOT EXISTS sqlite_sequence(name,seq);
DELETE FROM sqlite_sequence;
INSERT INTO sqlite_sequence VALUES('reviews',16);
INSERT INTO sqlite_sequence VALUES('venue_stats_history',10);
INSERT INTO sqlite_sequence VALUES('comments',4);
CREATE UNIQUE INDEX idx_reviews_name_date
    ON reviews(name, review_date)
  ;
PRAGMA writable_schema=OFF;
COMMIT;
