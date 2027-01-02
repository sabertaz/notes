# SQL (/cs/database/sql)

:::note

Data-intensive applications may not use `DBMS` or query language at all,
e.g. Hadoop, all operations on data stores in files.

:::

## CRUD [#crud]

增删查改:

```sql
-- 插入
INSERT INTO table_name (column_name) VALUES (sql_value);

-- 删除
DELETE FROM table_name WHERE column_name = sql_value;

-- 查询
SELECT * FROM table_name WHERE column_name = sql_value;

-- 更新
UPDATE table_name SET column1 = value1 WHERE column2 = value2;
```

## Table [#table]

```sql
-- 添加列
ALTER TABLE table_name ADD COLUMN column_name;

-- 删除列
ALTER TABLE table_name DROP COLUMN column_name;

-- 修改列
ALTER TABLE table_name MODIFY COLUMN column_name;

-- 重命名列
ALTER TABLE table_name RENAME COLUMN column_name TO new_column_name;

-- 重命名表
ALTER TABLE table_name RENAME TO new_table_name;
```

## Where [#where]

- `=`
- `<>`
- `>`
- `>=`
- `<`
- `<=`
- `NOT`
- `AND`
- `OR`
- `IN (collection)`
- `BETWEEN value1 AND value2`
- `LIKE '%王_'`
- `REGEXP 'regexp'`
- `IS NULL`
- `IS NOT NULL`

## Order [#order]

排序:

```sql
ORDER BY column_name [ASC|DESC]
```

## Group [#group]

分组:

```sql
GROUP BY column_name [HAVING condition]
```

## Aggregation [#aggregation]

聚合函数:

```sql
AVG(column_name)

COUNT(column_name)

MAX(column_name)

MIN(column_name)

SUM(column_name)
```

## Limit [#limit]

限制数量:

```sql
LIMIT [offset,] length
```

## Distinct [#distinct]

去重:

```sql
DISTINCT column_name
```

## Set [#set]

并集:

```sql
query UNION query
```

交集:

```sql
query INTERSECT query
```

差集:

```sql
query EXCEPT query
```

## Join [#join]

表关联:

```sql
-- 内连接
INNER JOIN table_name ON condition

-- 左连接
LEFT JOIN table_name ON condition

-- 右连接
RIGHT JOIN table_name ON condition

-- 外连接
OUTER JOIN table_name ON condition
```

![Inner Join](<data:image/webp;base64,UklGRg4MAABXRUJQVlA4WAoAAAAgAAAA1wAAgwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggIAoAANAwAJ0BKtgAhAA+kUCaSqWjoiGk0oyIsBIJZW78e+8q7FrhsVfdeFBaq4kdYvgH10JXz4ZkU9qf8D2Sfwn+18B9r3/P9w73V9mPQC9ofqv+n/r34yfKZMmyAO+88IugB+gv+P+QH8A+Nn/U/zH5Ie6f6B/6v+C+BL+b/07/hf2/+3e9p7I/129mr9di+JmoA4tvklaueJ3pbSPf4yKbvr+Ei1/Xh2pqaPo5OeOPaipSI1ToporBbvDOvK3/6Latv+7E3Z6+rNbM/cZC7Br94Ui+3fPba7h/+NJt/tdk05XMheKIvCpeoGDf5mlqxQTrDeRtn7XbppoqwWIVCXg1D01VMy/e9HuR+1KSud42rcxoz3tg4mw2kKcDg36NnD/voJr7K8aJwrIjp7BMvH+PBYdrOBY+JihFwvgKECUqZGj2sXRoLyficU4yC7NmY6OBeRs9bWuhdOlS0Eg4jo2FSqD3jlc2oWKi30W+ONlR3xWehdTKqmgjekwoo6+xPT8Di+0qkrQvq/rnjn6M/ZZwAAD+/KBOiqCR7sz5PwpAwhsnDqVxyC60+om50mw5ZAcD4wlRC2IV2T9wNN9i2sDuZXML0zZyDD0EvibJivhDEGp14Bar6Ro5oLRPhNdWB2fhSjMGX12R4OCCYVEvrB0nMzIuUJqWcurdm2Xxftaim1NFXoz4vvo+m1hu3edv2PW0cDCLNiyj1w6avyWvdJKYBtzJnESvnUq7xwCOJakIrINwB1GF+ECPhfEh5P/xCyjVWMUoRh1VoiDXWCu59n7VBvo/YwqwNozJXlgHvaPoMhqxmd+nBIpI5+gmQQ6OqJ2rBLkmE0m+shqjkSuD4RSrTsO/cwE8PDF78IFXF8h9sJYAnwaehF0vN2K2LNWBKhr0z1XjUK/+AhIzLus4/OtWW1Zr9P2qHB86dAOawjcULOS4dWqJh2APZZABwRE3geMFg91d8QGJv1pnoE/OUMkVhw0d1DPPBdvXxfsGAvQM/51LMniLcJUed0JEqitZMpm4QuoUvuYOWQzK4jLwKIPX2fGAKcuRBdiof+YHvm3HcXap95pgZDeFP5AxFF6tqTJ8uezJLx9ZD+1AOJFNy6jMz/yOF5pGBfe/1vLwR3VBy6t4+hK88prUUNM8e8CEINpv+PL14AAYshv4ikjCOQnwxutLb8gkxOfxUGFg0YB4yb0pil5nnVuO/x+4uExZkXgttUXZYh5OPn/Lp2WH/qjU+3zs/oFwyUUa30mgSfl9IxYPUwpkWVplbWTgvsS/5TjWJ0QXZbG98amlNQJNOv/q1GzawsDxLuxYg4KGGgIL5R8wMC0e92qMguSt0AmnJvnSRm7X2xSvqHW4vtJDv1+KoNqos+sc1E9ZLd6MX5qHTvzAZCHnHNTWvGjvspykGJzjyPtIntliKDt8bvwgakonHyqS3HVf+NGHmX/aDmitaSQXNyoyCDdfNfCxh/pq9HM/YtSzIfNk+zS4pl8dh95Q5ElxBQ0l244kX2XqWfk4EaMSv16wG10oX9zVw8C7Lua8fQqfq33dLG1T0x0qGD9P25gFOa2pwnjLsn4ntGmy9+3HNEmWdIlanxk2qu0nJMyLVE2J7snLT3DLuvUMD6PVgkik5abCA0ME8V2gsQPydn1MPKhBDgEq8INsh6nb5m6EG0DzayuclbwvnkwmX/E9z1EN6akKREkFd9HLVmER/BEL0mAM+kEphgMS3D4yBygKo0LyYmgiXFrzIjyxcuYgMte3UBoD6d/frKS2H6B6x1DiYGwQj9VNrr6VdTYpq5HT3ZO7JPQ9P9cGQCW/tVMA2WlJ+pNHQ9/d4Kps+l5OnnLYtlfO0l4ferxlQ9pKQtAChqrftIaJzsRpevkpcw/f3YzSh18+4dE4WVCfrU6ZayhO5tpDYtaa1luqV7eUEgGS0uLjyfDJET3dmOvo0joWrah99/XT3o14tt1P+/qrtLLLgY/x1eNa1TR0p4a4YXmVGhdZhnjL3Ht/6Q9WLF+UcfdXVbIoelPcDXS6DOEmi8PyvvLIfy47C7iAwE4g1hjHMzrExzgEnC7qr5DKJte52cxCsSH2phzV/mEJKyVbn9vUM84JNt+1Co4dbq/1JX6+zIJXI/irSUrlcfwnosh4lgNjBncKuzaUysNA9RqUUIftkIjvh4PqiGw73OCZ9TmjQaCSTJ+xk8lMxbi2B9457WYoD2ME/4jaIc/b0/mpHFSlfW9kpvtb33vxFcQA0f8qpnHNiT2Kj6e6/bn7Xz36ABsKWyWQ+kNJpbR/gOBgdtJ5zdbA+faQgTS5kdInLg6OUXHRWxHAKAPcKc/+tkYiwMoQT1cqMbnxDjbmdtKUx4vDqbsITxt1WofY4rhvPEX69S4YoB+oPNIGLK2g+KuGpaHjGwm7U9oIVG29EveW2QCmZ6b76x8CTLZdcwKi0tiAqPp+ZiA08ATEq23sVLzbnt1V2WHGs6td2BKTqPUzWz+/WkOE2xFpt8rywz3noDVOPF9xHNs89IqiMlgCxuxyzcBBSDFY5n9HuBs+CtBQIDIDQwD024z5HUWZpyeLW9yWzMiCsHI1nwUbnvAQDmx89B6qvVchTUf0gb5eVtJ+s54R6SzuJE0W2YsOUgEfjU03Mbd3ds2W8VyRsEJam8LSr4qaCS3RFcUunALtp+EdBhzKp/bpTchuqyZkbl1qYWOmVNwigyYBP50msfTyM/jSU3+F7TPPA2QIkj2IHkIJhPXM05b1gCIMhhDZvHdm5HmuenkE+Axq5WqtJKbFRO98daxr8fjOxKhF/lfHFGJTSQPQRz513ZYHoPe4Bg6WpWCu7WbsjJyuXL3VYKfwppBEThRWG3vml6xClJZlUASn9HEhgDhFIgffCmSjUXzXbhr9Z5G71OW4V3xXMV12uZk0mLobyYogNt9rEUg2wi6z4C1XBbWMtH37bm5/0468ANHOJQjNbGSkk3hE6oE3Sqdl+NMI5qAP54M4sXqDUcu4kYNM+diXNOtAvTvrx34WcpbTfzgwdO+wCPd5OhyzghW7BQw3dmHRv+/Wsbm+F3jpHG22Wgic0+rhEZ2rdJYOMU1o+PdafHAP5M6nBGuBcdvvFadbrip6thmbrLioSa9R8Eing5Mpqpm1dOTAqju9QJM49TKzc3oZWboKW5Qjzf90Ob2TNYw3fKrg5wvyCOoY6UtqjqQcUgV+fXty25D8SOe4qRbALM6XqOYxbVkBpTJPo4ZVZ7c2qT9xwGnTJ6J9wJLEL669vUF+2tYqP8E7p7i8js7UAUr8to77l0rO38mwQcViHdDGgRGPinf+ILw7WrtjQ0uIV2H8bwSAgsuShO3gWbSf34uyEjp3L446RlMNgp/pcGjvMkKmygFzRV5mF9HpYMZb/N7U3/L/wwG/Q5Md68oiz8Z+93pPaPvpDyG8xPG2QQ4EXBeg6SFaEFjciJaBVpfv/irdKwkv7bQAAAAAAA==> "Inner Join")

![Left Join](<data:image/webp;base64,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> "Left Join")

![Right Join](<data:image/webp;base64,UklGRg4MAABXRUJQVlA4WAoAAAAgAAAA1wAAgwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggIAoAAHAxAJ0BKtgAhAA+kUKbSyWjoiGlckr4sBIJY278e+8RzVrp8pvdePMPTDwXre+j9mfD3sB7jd/O0v6o/uP637pv43/W+APxw/m/ExvIoAPy7+mf5/7e/k9mI5AHfUeEJQA/OH+9+0D47v93/O/k77tvon/r/4z4Ff53/V/+Z/cP8H72nsd/ZT2Yv19J9DcT73foRI6nQEZe6jnIyKbu7qS2T+GBlT3HiiQCF18tLshRNXdjxbnyeAZPMfhhRApP/6Bi7rlNRW7SR1KNEz8SDv/BVbh02qzJkWW8TzvIQjV7C77TthAxvFWAGZOuyyRblFLC02wIICf4YiaQQI8owuUcRGxdc3GYLzr6vDwJHkG/QiuZbd+Asq9w5+76JqD3iJWrbakFJxxqbQ35nLWy74cFS/3CA+8XxEZ2v4ZSVM0eSZZ595sEeRIkEvasv4RUHS2DP2LhmPHe2dfuoA8WCIX89lcHodb3yCvNbPmRYDtu7Y+jz3AG91k8njJYh2SENFDYc6ka3bZZ3F5A3QsmBtYWMg2gAP78KVkLSPX67PbAINpubWxAQUCavRRFAdnDtdsFSN5dGniiBEjBONPQLmy2X+yM5NzK6EDbpTk+Nu18ZbmN50/qZT8D4qEDV5F4slfhU48+5Roxw0EaPOfGpivLMRtIrPQFUTw8jnzx0BuHI/IIZTng+vF5ug6cmB2PvaJTYr8Y5zhSSmYoPA2xl9ad2bse/o0+SKJGvFSKTXvnAl8NEfBiscP2l0MRBqCI8yE0J1XmKfPPc5SONIzu3VXKWZuroYzWhYl+KRJmL1zcV7EfGC1fIn92c4vye7fY7804g/mwZmOjWVp/xXnVANks/Ck1rHfS/sZ5NGhE+vEXWjfbKdnCT86dobcjuCBropP5fglFCtAVNHBjA8XWgJ4B1M8YCUm3ahvLHbx67ehF8y91m0yYUgH8A2XM9Qlg89zfr4Hv86nBAGTcgQgajhD/TyOM169pCTPxfs4/7VXf3pNPMqX0IC6/hm7To4HG/RPi8LwmBEe96ejrf+ydv6rmEmg72L+B80UtZEdZT9wZqHVjpl0JO6y4Znpz1ay/gMQokmg8z6gsNV3L1eCeDitUI4IvyquO43ZDb10CdmToi7ZKfrF8LSMXfdViUDTDZr8UJ7yJ6O32zP3XXfokxv9VBY1xjCH+EdJ00GzJkQjSjvrrzJRfnHKxTyos7Qku7jsFqvuXM5sP65Ro7G16WOelzRbPMZ11wq6cgLkQDL2Sg6tXzdZQYjP2E9ZyxOkAvfM4PNcsthHXblwfR4IdfF+6qDLsg6qaOBBLffY2zMsOvEds3P5bxPIQ3feEtOm/24sb3EprPpUeY8f4shwh+na9XO6i3J7LMEYDsHMbMI/5rZpDQGE+tW91J7ya4JRs4eKoKVg4myalpgaIPpWzDVCqdSwSPiBqVVA+IWbpJdrGCyUvr3mQIDQAdC+wWZY8poAOzN+mKFDl2SMFJ9s5f3SiHy0WD1rJYYbW1dhSFTpmc40QPQjYXS5MEQZNvKDA/y8gzrrA4ear/78KNfJvD7NHlpNIzSXTs2p/DOiMRQBfF2Brzta/xQj3ml8ukuQhcWTp4DRLRG/bJO3LRtztyJMU8gdT2iuRNozqk8+hFbQ+A6AlgNostbJtGZC/6U6CcVuO4zaj0BcK/CsqRPd7t+GenuyBpFMDRrdAGfRUTfYeu0vqcoYSXh63cIpHE9iOEZ471NB4NPM+H7HVPVPHoxsdvLtvD+OIvoi5cAP0OgAUy7oqPbVJ0StL1eyLiqyd0LKr/8s+ROZgZ2YaMO9793p+IGaH4U7nO324af+8bcpLVLQCCpSRH4DS8ZiEFUwxJ29gwrIwcMViTWShF4zL9mOgztD5r7eS5jR0oD4gAtzgX4F60/lvzW84A0nIMzp4qNX5nR8WWyBxn4+b1GlpJ1rLQvjIrpqWpmNXXf/9wGBWddRwgQpFX1+rUiH5Z2UFvpjyxRtg1wPbaqOGjex0r3QwbzjoZs/Athv/+CvfC4GDjYw9yD3sy/mm01/6/czpL0WVKwTIq/aXaN0AGDSPL//MKWolilPmny3haagQkE+6/5+2HlRnkuNx4WE//NNs6kWJ/rfMWaOGCcrOAsW97AvI5lu3sux2x50LgpAhh4JBdl+agimALwbDbhACldR/uJLXQrqam4S1QiL7dH/cCIa07BuCKaQAIjOfRkJrZ3P8ZxsRo+pB9CplwsOGEIShcArrAsK5BN1UQv9VVS7Z9q4OVMu4b3zqoG/26IQjaa9cir9z/LZ38aRjMHzlCgd67gUPoeEhHdcXyG/lys9qOTS/2Sw3QFXpExePh/qmEiUAUjOUNGupnleNEm1sRG4ulK20LtDGmxsux1N056rXnzXlZ1rmn6gSJV14+fPunVuZNnmzYSKSAkrDyOJK/eHOYxJHt6HAF4TwzU+xa041Bjy+ASci9QMU+tl7PBegdYfvvFQFaqYx6ho/OSpb/oeoG0MCADKsorQ9CuMW3FU2okxKYTWNA43KSksqxznrovH5vJ+YFBf+VlgNNmWVVvz1iejpUA1GJyO2xwFfB27Vgar4ZQXGei7l4Xip0RAfckHkgR4Rv5NxqmAWRlrGG+Hp+ydoG9FrVhUnf1AS8NvFr/4GF3sX7DDLEjWDfB62tRze+G5rdCNWUa5XoIhzGrhAJmSq81fSAsyrwH0EJ3f31vXvw/DYhNNjk2XrslG7cG4qLNFSt8exepP3y9C+qw4PUVnPeTF5lPHtPZcfBw8vgN5VrchjEP+ndoO0fDKm2cjV61Jub3vqQ3M2S+Xugms7o75Q6tbYAqjy2FPS+SY+xaOrog/5sBfp+AixgAwBdROMlROQVOgNuiQUo6+l6NnCz2D3IMvqpOYd+9/HPCCaPKUPvhDtHjdui3gSNBJVeNs3apwntzL4pffpKFUKCmmvim7xT/7DZE3VG+oSsMf1rWYRpEm4bTcs+KBpfHHWZOPCuRmpYbkPnOXVxRbcNCSo7OBxrO/i/IfKdVohDjrIHSfhbN/nc7FeWAmLKRSTaHtiBdHiqR31BpHwjlwKYH8q9Mc2U3Dv3qph9BY2we/ABvg0ij5OtiueUv8DNzVbx/OslAldm9tK+8+wXqZQwiKXHELWhOS9nTq+Mt+TXVbnbLD9xmPPJOm9REiK7N1nvA+PRgV+JNtz8t2Dio8eUEfCugO09Ab/gPPoss0EnDvtmx6wmV9jT04iwj81A3k+R601BjGlEFBb3mKVqPWsj/IWa80NnGw1UdgBTaIs2S94HQDDaQ2dELKAexb2Acpzj38m7rHxZA7PvrEMn75J/sRjfpOnYC3Ct942BMRoPgLx+QEELpz2JPtHXrDfmlX0Wi9VY9yiOHco+j/rniyqduXMqv9LUUDS3Rck1icv0/rUiEpwRXdbxoJDuCGwwF8tgXxuGkoVDucd/EAFt5zEAAAAAA==> "Right Join")

![Full Join](<data:image/webp;base64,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> "Full Join")

## Index [#index]

索引:

```sql
CREATE [UNIQUE|FULLTEXT|SPATIAL] INDEX index ON table_name (column1, column2, ...);

DROP INDEX index ON table_name;

SHOW INDEX FROM table_name;

ALTER TABLE table_name ADD INDEX index (column1, column2, ...);
```

## Export and Import [#export-and-import]

```bash
mysqldump -u <user> -p<password> <database> > sync.sql
mysql -u <user> -p<password> <database> < sync.sql
```

## View [#view]

视图:

- Logical layer: hiding data from users
- Modularity and reuse of query

```sql
CREATE VIEW view AS query;

DROP VIEW view;

ALTER VIEW view AS query;
```

```sql
DROP VIEW IF EXISTS Standings;
DROP VIEW IF EXISTS Count;
DROP VIEW IF EXISTS Wins;
DROP TABLE IF EXISTS Matches;
DROP TABLE IF EXISTS Players;

-- Players Table
CREATE TABLE Players (
  id SERIAL primary key,
  name varchar(255)
);

-- Matches Table
CREATE TABLE Matches (
  id SERIAL primary key,
  player int references Players(id),
  opponent int references Players(id),
  result int
);

-- Wins View shows number of wins for each Player
CREATE VIEW Wins AS
  SELECT Players.id, COUNT(Matches.opponent) AS n
  FROM Players
  LEFT JOIN (SELECT * FROM Matches WHERE result>0) as Matches
  ON Players.id = Matches.player
  GROUP BY Players.id;

-- Count View shows number of matches for each Player
CREATE VIEW Count AS
  SELECT Players.id, Count(Matches.opponent) AS n
  FROM Players
  LEFT JOIN Matches
  ON Players.id = Matches.player
  GROUP BY Players.id;

-- Standings View shows number of wins and matches for each Player
CREATE VIEW Standings AS
  SELECT Players.id,Players.name,Wins.n as wins,Count.n as matches
  FROM Players,Count,Wins
  WHERE Players.id = Wins.id and Wins.id = Count.id;
```

Owing to views are logical layer, it's senseless to modify data on views:

```sql
CREATE TRIGGER TriggerName
INSTEAD OF DELETE/UPDATE OF/INSERT ON ViewName
[ referencing-variables ]
[ FOR EACH ROW ]
WHEN ( Condition )
[ BEGIN ]
Action
[ END ];
```

- `SELECT` (no `DISTINCT`) on single table `T`
- No `GROUP BY/HAVING` or aggregation
- Attributes can't be `NULL` or default values
- Sub-queries can't refer to table `T`

## MySQL [#mysql]

### Container [#container]

Setup in [Docker](https://github.com/dromara/RuoYi-Vue-Plus/blob/5.X/script/docker/docker-compose.yml):

```yaml
services:
  mysql:
    image: mysql:8.0.33
    container_name: mysql
    restart: unless-stopped
    environment:
      # 时区上海
      TZ: Asia/Shanghai
      # root 密码
      MYSQL_ROOT_PASSWORD: 123456
      # 初始化数据库
      MYSQL_DATABASE: ry-vue
    ports:
      - '3306:3306'
    volumes:
      # 配置挂载
      - ./docker/mysql/conf:/etc/mysql/conf.d/
      - ./docker/mysql/conf/ry.cnf:/etc/mysql/conf.d/ry.cnf:ro
      # 数据挂载
      - ./docker/mysql/data:/var/lib/mysql/
      # 日志挂载
      - ./docker/mysql/logs:/var/log/mysql
      # 数据库初始化
      - ./docker/mysql/init:/docker-entrypoint-initdb.d
      # 数据库脚本
      - ./docker/mysql/sql:/opt/mysql/sql
    privileged: true
    command:
      # 将mysql8.0默认密码策略 修改为 原先 策略 (mysql8.0对其默认策略做了更改 会导致密码无法匹配)
      --default-authentication-plugin=mysql_native_password
      --character-set-server=utf8mb4
      --collation-server=utf8mb4_general_ci
      --explicit_defaults_for_timestamp=true
      --lower_case_table_names=1
```

[允许外部连接](https://cloud.tencent.com/developer/article/2356690):

```bash
mysql -uroot -proot
GRANT ALL PRIVILEGES ON *.* TO 'root'@'%' IDENTIFIED BY 'root' WITH GRANT OPTION;
FLUSH PRIVILEGES;
chmod 644 /etc/mysql/conf.d/mysql.cnf
mysql -h 127.0.0.1 -P 3306 -uroot -proot
```

### Infrastructure [#infrastructure]

![MySQL Server Layer](</notes/assets/mysql-server-layer-C3Bh3BZy.webp> "MySQL Server Layer")

![MySQL Infrastructure](</notes/assets/mysql-infrastructure-C-psmOSl.webp> "MySQL Infrastructure")