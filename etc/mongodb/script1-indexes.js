db.Video.createIndex(
  { "titles.$**": "text" }  // text index on all fields in titles
)

// Unique index for video hash
db.Video.createIndex({ hash: 1 }, { unique: true })

// Index for author_id to get all videos by a user
db.Video.createIndex({ author_id: 1 })

// sorting options indexes
db.Video.createIndex({ timestamp: -1, views_count: 1, like_count: 1  })