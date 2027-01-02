import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Redis`,tags:[`Web`,`Redis`]};function i(e){return t()?'## Redis Commands [#redis-commands]\n\n### Basic Commands [#basic-commands]\n\n- `SET key value`.\n- `SET key value EX seconds`: set key with expire time.\n- `SET key value NX`: only set key not exists.\n- `DEL key`.\n- `GET key`.\n- `EXISTS key`.\n- `KEYS pattern`: `KEYS *message*`.\n- `EXPIRE key seconds`.\n- `TTL key`: `-1` for no expire time.\n- `FLUSHALL`.\n- `FLUSHDB`.\n\n### List Commands [#list-commands]\n\n- `LPUSH key element`: add head value.\n- `RPUSH key element`: add tail value.\n- `LPOP key [count]`: remove and return head value.\n- `RPOP key [count]`: remove and return tail value.\n- `LRANGE key start stop`: get elements.\n- `LRANGE key 0 -1`: get all elements.\n- `LTRIM key start stop`: trim list to range.\n- `LLEN key`: get length.\n\n### Set Commands [#set-commands]\n\n- `SADD key member`: add value.\n- `SREM key member`: remove value.\n- `SPOP key [count]`: remove and return random value.\n- `SMEMBERS key`: get all values.\n- `SRANDMEMBER key [count]`: get random value.\n- `SISMEMBER key member`: check value.\n- `SCARD key`: get length.\n\n### SortedSet Commands [#sortedset-commands]\n\n- `ZADD key score member`: add value with score.\n- `ZREM key member`: remove value.\n- `ZSCORE key member`: get score.\n- `ZRANK key member`: get rank.\n- `ZREVRANK key member`: get reverse rank.\n- `ZRANGE key start stop`: get values.\n- `ZRANGE key start stop WITHSCORES`: get values with scores.\n- `ZCARD key`: get length.\n\n### Hash Commands [#hash-commands]\n\n- `HSET key field value`: set field and value.\n- `HDEL key field`: delete field.\n- `HGET key field`: get field value.\n- `HKEYS key`: get all fields.\n- `HVALS key`: get all values.\n- `HGETALL key`: get all fields and values.\n- `HEXISTS key field`: check field.\n- `HLEN key`: get length.\n\n### Pub/Sub Commands [#pubsub-commands]\n\n- `SUBSCRIBE channel`: subscribe channel.\n- `PUBLISH channel message`: publish message to channel.\n- `UNSUBSCRIBE channel`: unsubscribe channel.\n\n### Stream Commands [#stream-commands]\n\n- `XADD key id field value`: add value.\n- `XDEL key id`: delete value.\n- `XRANGE key start end`: get values.\n- `XRANGE key - +`: get all values.\n- `XREAD COUNT count BLOCK milliseconds STREAMS key id`: read values.\n- `XLEN key`: get length.\n\nStream group:\n\n- `XGROUP CREATE key group id`: create group.\n- `XGROUP CREATECONSUMER key group consumer`: create consumer.\n- `XREADGROUP GROUP group consumer COUNT count BLOCK milliseconds STREAMS key id`: read values.\n- `XINFO GROUPS key`: get groups info.\n\n### Geospatial Commands [#geospatial-commands]\n\n- `GEOADD key longitude latitude member`: add value.\n- `GEOPOS key member`: get value.\n- `GEODIST key member1 member2`: get distance.\n- `GEOSEARCH key FROMMEMBER member BYRADIUS radius`: search by radius.\n- `GEORADIUS key longitude latitude radius`: search by radius.\n- `GEORADIUSBYMEMBER key member radius`: search by radius.\n\n### HyperLogLog Commands [#hyperloglog-commands]\n\n使用随机数来统计数量 (基数), 牺牲精度换取性能:\n\n- `PFADD key element`: add value.\n- `PFCOUNT key`: get count.\n- `PFMERGE destkey [sourcekey [sourcekey ...]]`: merge.\n\n### Bitmap Commands [#bitmap-commands]\n\n- `SETBIT key offset value`: set value.\n- `GETBIT key offset`: get value.\n- `BITCOUNT key`: get count.\n- `BITPOS key bit`: get first position.\n\n```bash\n> SET mykey "\\xff\\xf0\\x00"\nOK\n\n> BITPOS mykey 0\n(integer) 12\n```\n\n### Bitfield Commands [#bitfield-commands]\n\n- `BITFIELD key SET type offset value`: set value.\n- `BITFIELD key GET type offset`: get value.\n- `BITFIELD key INCRBY type offset increment`: increment value.\n\n```md\nBITFIELD mystring SET i8 #0 100 SET i8 #1 200\nBITFIELD mystring INCRBY i8 #0 10\n```\n\n### Transaction Commands [#transaction-commands]\n\n- `MULTI`: start transaction.\n- `EXEC`: execute transaction.\n- `DISCARD`: discard transaction.\n- `WATCH key`: watch key.\n- `UNWATCH`: unwatch key.\n\n### Replication Commands [#replication-commands]\n\n主从复制:\n\n- `REPLICAOF NO ONE`: master instance.\n- `REPLICAOF host port`: slave instance.\n- `INFO`: get info.\n\n```bash\n> REPLICAOF NO ONE\n"OK"\n\n> REPLICAOF 127.0.0.1 6799\n"OK"\n```\n\n### Sentinel Commands [#sentinel-commands]\n\n```bash\n> ROLE\n1) "sentinel"\n2) 1) "resque-master"\n   2) "html-fragments-master"\n   3) "stats-master"\n   4) "metadata-master"\n```\n':null}var a=e=>[{content:`Redis Commands`,id:`redis-commands`},{content:`Basic Commands`,id:`basic-commands`},{content:"`SET key value`."},{content:"`SET key value EX seconds`: set key with expire time."},{content:"`SET key value NX`: only set key not exists."},{content:"`DEL key`."},{content:"`GET key`."},{content:"`EXISTS key`."},{content:"`KEYS pattern`: `KEYS *message*`."},{content:"`EXPIRE key seconds`."},{content:"`TTL key`: `-1` for no expire time."},{content:"`FLUSHALL`."},{content:"`FLUSHDB`."},{content:`List Commands`,id:`list-commands`},{content:"`LPUSH key element`: add head value."},{content:"`RPUSH key element`: add tail value."},{content:"`LPOP key [count]`: remove and return head value."},{content:"`RPOP key [count]`: remove and return tail value."},{content:"`LRANGE key start stop`: get elements."},{content:"`LRANGE key 0 -1`: get all elements."},{content:"`LTRIM key start stop`: trim list to range."},{content:"`LLEN key`: get length."},{content:`Set Commands`,id:`set-commands`},{content:"`SADD key member`: add value."},{content:"`SREM key member`: remove value."},{content:"`SPOP key [count]`: remove and return random value."},{content:"`SMEMBERS key`: get all values."},{content:"`SRANDMEMBER key [count]`: get random value."},{content:"`SISMEMBER key member`: check value."},{content:"`SCARD key`: get length."},{content:`SortedSet Commands`,id:`sortedset-commands`},{content:"`ZADD key score member`: add value with score."},{content:"`ZREM key member`: remove value."},{content:"`ZSCORE key member`: get score."},{content:"`ZRANK key member`: get rank."},{content:"`ZREVRANK key member`: get reverse rank."},{content:"`ZRANGE key start stop`: get values."},{content:"`ZRANGE key start stop WITHSCORES`: get values with scores."},{content:"`ZCARD key`: get length."},{content:`Hash Commands`,id:`hash-commands`},{content:"`HSET key field value`: set field and value."},{content:"`HDEL key field`: delete field."},{content:"`HGET key field`: get field value."},{content:"`HKEYS key`: get all fields."},{content:"`HVALS key`: get all values."},{content:"`HGETALL key`: get all fields and values."},{content:"`HEXISTS key field`: check field."},{content:"`HLEN key`: get length."},{content:`Pub/Sub Commands`,id:`pubsub-commands`},{content:"`SUBSCRIBE channel`: subscribe channel."},{content:"`PUBLISH channel message`: publish message to channel."},{content:"`UNSUBSCRIBE channel`: unsubscribe channel."},{content:`Stream Commands`,id:`stream-commands`},{content:"`XADD key id field value`: add value."},{content:"`XDEL key id`: delete value."},{content:"`XRANGE key start end`: get values."},{content:"`XRANGE key - +`: get all values."},{content:"`XREAD COUNT count BLOCK milliseconds STREAMS key id`: read values."},{content:"`XLEN key`: get length."},{content:`Stream group:`},{content:"`XGROUP CREATE key group id`: create group."},{content:"`XGROUP CREATECONSUMER key group consumer`: create consumer."},{content:"`XREADGROUP GROUP group consumer COUNT count BLOCK milliseconds STREAMS key id`: read values."},{content:"`XINFO GROUPS key`: get groups info."},{content:`Geospatial Commands`,id:`geospatial-commands`},{content:"`GEOADD key longitude latitude member`: add value."},{content:"`GEOPOS key member`: get value."},{content:"`GEODIST key member1 member2`: get distance."},{content:"`GEOSEARCH key FROMMEMBER member BYRADIUS radius`: search by radius."},{content:"`GEORADIUS key longitude latitude radius`: search by radius."},{content:"`GEORADIUSBYMEMBER key member radius`: search by radius."},{content:`HyperLogLog Commands`,id:`hyperloglog-commands`},{content:`使用随机数来统计数量 (基数), 牺牲精度换取性能:`},{content:"`PFADD key element`: add value."},{content:"`PFCOUNT key`: get count."},{content:"`PFMERGE destkey [sourcekey [sourcekey ...]]`: merge."},{content:`Bitmap Commands`,id:`bitmap-commands`},{content:"`SETBIT key offset value`: set value."},{content:"`GETBIT key offset`: get value."},{content:"`BITCOUNT key`: get count."},{content:"`BITPOS key bit`: get first position."},{content:`Bitfield Commands`,id:`bitfield-commands`},{content:"`BITFIELD key SET type offset value`: set value."},{content:"`BITFIELD key GET type offset`: get value."},{content:"`BITFIELD key INCRBY type offset increment`: increment value."},{content:`Transaction Commands`,id:`transaction-commands`},{content:"`MULTI`: start transaction."},{content:"`EXEC`: execute transaction."},{content:"`DISCARD`: discard transaction."},{content:"`WATCH key`: watch key."},{content:"`UNWATCH`: unwatch key."},{content:`Replication Commands`,id:`replication-commands`},{content:`主从复制:`},{content:"`REPLICAOF NO ONE`: master instance."},{content:"`REPLICAOF host port`: slave instance."},{content:"`INFO`: get info."},{content:`Sentinel Commands`,id:`sentinel-commands`}],o=e=>[{depth:2,url:`#redis-commands`,title:n.jsx(n.Fragment,{children:`Redis Commands`})},{depth:3,url:`#basic-commands`,title:n.jsx(n.Fragment,{children:`Basic Commands`})},{depth:3,url:`#list-commands`,title:n.jsx(n.Fragment,{children:`List Commands`})},{depth:3,url:`#set-commands`,title:n.jsx(n.Fragment,{children:`Set Commands`})},{depth:3,url:`#sortedset-commands`,title:n.jsx(n.Fragment,{children:`SortedSet Commands`})},{depth:3,url:`#hash-commands`,title:n.jsx(n.Fragment,{children:`Hash Commands`})},{depth:3,url:`#pubsub-commands`,title:n.jsx(n.Fragment,{children:`Pub/Sub Commands`})},{depth:3,url:`#stream-commands`,title:n.jsx(n.Fragment,{children:`Stream Commands`})},{depth:3,url:`#geospatial-commands`,title:n.jsx(n.Fragment,{children:`Geospatial Commands`})},{depth:3,url:`#hyperloglog-commands`,title:n.jsx(n.Fragment,{children:`HyperLogLog Commands`})},{depth:3,url:`#bitmap-commands`,title:n.jsx(n.Fragment,{children:`Bitmap Commands`})},{depth:3,url:`#bitfield-commands`,title:n.jsx(n.Fragment,{children:`Bitfield Commands`})},{depth:3,url:`#transaction-commands`,title:n.jsx(n.Fragment,{children:`Transaction Commands`})},{depth:3,url:`#replication-commands`,title:n.jsx(n.Fragment,{children:`Replication Commands`})},{depth:3,url:`#sentinel-commands`,title:n.jsx(n.Fragment,{children:`Sentinel Commands`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`redis-commands`,children:`Redis Commands`}),`
`,n.jsx(t.h3,{id:`basic-commands`,children:`Basic Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SET key value`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SET key value EX seconds`}),`: set key with expire time.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SET key value NX`}),`: only set key not exists.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`DEL key`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GET key`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`EXISTS key`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`KEYS pattern`}),`: `,n.jsx(t.code,{children:`KEYS *message*`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`EXPIRE key seconds`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`TTL key`}),`: `,n.jsx(t.code,{children:`-1`}),` for no expire time.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FLUSHALL`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FLUSHDB`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`list-commands`,children:`List Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LPUSH key element`}),`: add head value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RPUSH key element`}),`: add tail value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LPOP key [count]`}),`: remove and return head value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RPOP key [count]`}),`: remove and return tail value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LRANGE key start stop`}),`: get elements.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LRANGE key 0 -1`}),`: get all elements.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LTRIM key start stop`}),`: trim list to range.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`LLEN key`}),`: get length.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`set-commands`,children:`Set Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SADD key member`}),`: add value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SREM key member`}),`: remove value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SPOP key [count]`}),`: remove and return random value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SMEMBERS key`}),`: get all values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SRANDMEMBER key [count]`}),`: get random value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SISMEMBER key member`}),`: check value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SCARD key`}),`: get length.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`sortedset-commands`,children:`SortedSet Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZADD key score member`}),`: add value with score.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZREM key member`}),`: remove value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZSCORE key member`}),`: get score.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZRANK key member`}),`: get rank.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZREVRANK key member`}),`: get reverse rank.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZRANGE key start stop`}),`: get values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZRANGE key start stop WITHSCORES`}),`: get values with scores.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ZCARD key`}),`: get length.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`hash-commands`,children:`Hash Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HSET key field value`}),`: set field and value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HDEL key field`}),`: delete field.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HGET key field`}),`: get field value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HKEYS key`}),`: get all fields.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HVALS key`}),`: get all values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HGETALL key`}),`: get all fields and values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HEXISTS key field`}),`: check field.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`HLEN key`}),`: get length.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`pubsub-commands`,children:`Pub/Sub Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SUBSCRIBE channel`}),`: subscribe channel.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PUBLISH channel message`}),`: publish message to channel.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`UNSUBSCRIBE channel`}),`: unsubscribe channel.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`stream-commands`,children:`Stream Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XADD key id field value`}),`: add value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XDEL key id`}),`: delete value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XRANGE key start end`}),`: get values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XRANGE key - +`}),`: get all values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XREAD COUNT count BLOCK milliseconds STREAMS key id`}),`: read values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XLEN key`}),`: get length.`]}),`
`]}),`
`,n.jsx(t.p,{children:`Stream group:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XGROUP CREATE key group id`}),`: create group.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XGROUP CREATECONSUMER key group consumer`}),`: create consumer.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XREADGROUP GROUP group consumer COUNT count BLOCK milliseconds STREAMS key id`}),`: read values.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`XINFO GROUPS key`}),`: get groups info.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`geospatial-commands`,children:`Geospatial Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEOADD key longitude latitude member`}),`: add value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEOPOS key member`}),`: get value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEODIST key member1 member2`}),`: get distance.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEOSEARCH key FROMMEMBER member BYRADIUS radius`}),`: search by radius.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEORADIUS key longitude latitude radius`}),`: search by radius.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GEORADIUSBYMEMBER key member radius`}),`: search by radius.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`hyperloglog-commands`,children:`HyperLogLog Commands`}),`
`,n.jsx(t.p,{children:`使用随机数来统计数量 (基数), 牺牲精度换取性能:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PFADD key element`}),`: add value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PFCOUNT key`}),`: get count.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PFMERGE destkey [sourcekey [sourcekey ...]]`}),`: merge.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`bitmap-commands`,children:`Bitmap Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`SETBIT key offset value`}),`: set value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`GETBIT key offset`}),`: get value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BITCOUNT key`}),`: get count.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BITPOS key bit`}),`: get first position.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SET </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mykey </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;\\xff\\xf0\\x00&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OK</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">BITPOS </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mykey </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">integer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`bitfield-commands`,children:`Bitfield Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BITFIELD key SET type offset value`}),`: set value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BITFIELD key GET type offset`}),`: get value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`BITFIELD key INCRBY type offset increment`}),`: increment value.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BITFIELD mystring SET i8 #0 100 SET i8 #1 200</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BITFIELD mystring INCRBY i8 #0 10</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`transaction-commands`,children:`Transaction Commands`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`MULTI`}),`: start transaction.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`EXEC`}),`: execute transaction.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`DISCARD`}),`: discard transaction.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`WATCH key`}),`: watch key.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`UNWATCH`}),`: unwatch key.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`replication-commands`,children:`Replication Commands`}),`
`,n.jsx(t.p,{children:`主从复制:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`REPLICAOF NO ONE`}),`: master instance.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`REPLICAOF host port`}),`: slave instance.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`INFO`}),`: get info.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">REPLICAOF </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NO ONE</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;OK&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">REPLICAOF </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">127.0.0.1 6799</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;OK&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`sentinel-commands`,children:`Sentinel Commands`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ROLE</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sentinel&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;resque-master&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">   2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;html-fragments-master&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">   3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;stats-master&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">   4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;metadata-master&quot;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};