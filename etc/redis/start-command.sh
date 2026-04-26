# file to add a redis configuration like bloom indexes

# add bloom filters
redis-cli -h redis -p 6379 --raw BF.RESERVE video-platform:auth:user:email 0.001 1000
redis-cli -h redis -p 6379 --raw BF.RESERVE video-platform:auth:user:username 0.001 1000