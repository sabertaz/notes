import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Class`,tags:[`Language`,`Haskell`,`Class`]};function i(e){return t()?`\`\`\`haskell
ghci> :t (==)
(==) :: (Eq a) => a -> a -> Bool

ghci> :t fromIntegral
fromIntegral :: (Integral a, Num b) => a -> b
ghci> :info typeClassName
\`\`\`

## => [#]

=> 左部: 类约束(Class Constraint)
=> 右部: 函数类型(参数/返回值类型),其中参数类型同属 Class

## Eq [#eq]

- 功能: 成员类型可判断相等性
- 成员: 大部分基本类型(不包含函数类型)
- 方法: == 与 /= 函数

\`\`\`haskell
class Eq a where
    (==) :: a -> a -> Bool
    (/=) :: a -> a -> Bool
    x == y = not (x /= y)
    x /= y = not (x == y)
\`\`\`

## Ord [#ord]

Ord 成员必为 Eq 成员: class (Eq a) => Ord a where

- 功能: 成员类型可排序
- 成员: 大部分基本类型(不包含函数类型)
- 方法:
  - \`<\` \`>\` \`<=\` \`>=\` 函数
  - compare 函数 (Ord a) => a -> a -> Ordering

## Show [#show]

- 功能: 成员类型可用字符串表示
- 成员: 大部分基本类型(不包含函数类型)
- 方法: show 函数 (Show a) => a -> String

:::tip

结合 Read, 可用于字符串与数值之间的转化

:::

## Read [#read]

- 功能: 可以将字串转为 Read 某成员类型
- 成员: 大部分基本类型(不包含函数类型)
- 方法: read 函数 (Read a) => String -> a

:::tip

结合 Show, 可用于字符串与数值之间的转化

:::

## Enum [#enum]

- 功能: 连续性(可枚举), 其成员类型可用于**Range**中
- 成员: () Bool Char Ordering Int Integer Float Double

\`\`\`haskell
[Thursday .. Sunday]
\`\`\`

\`\`\`haskell
ghci> succ Monday
Tuesday
ghci> pred Saturday
Friday
\`\`\`

## Bounded [#bounded]

- 功能: 成员类型具有上下限
- 方法: minBound/maxBound 函数 (Bounded a) => a _无参多态常量/定义_

\`\`\`haskell
ghci> minBound :: Day
Monday
ghci> maxBound :: Day
Sunday
\`\`\`

## Num [#num]

- 功能: 成员类型具有数字特征.
- 成员: 实数 整数 (\`Int\`/\`Integer\`/\`Float\`/\`Double\`).
- 方法: \`+\`/\`-\`/\`*\`/\`abs\` 函数.
- 实例: 所有数字都是多态常量/定义(可视为函数).

\`\`\`haskell
ghci> :t 20
20 :: (Num t) => t
\`\`\`

## Integral [#integral]

- 功能: 成员类型具有数字特征
- 成员: 整型 - Int Integer

## Floating [#floating]

- 功能: 成员类型具有数字特征
- 成员: 浮点型 - Float Double

| TypeClass   | Method Feature          |
| :---------- | :---------------------- |
| Functor     | f a + (a -> b) -> f b   |
| Applicative | f a + f (a -> b) -> f b |
| Monad       | m a + (a -> m b) -> m b |

## _Functor_ [#functor]

- 成员: Maybe a, [], Either a, IO
  - 成员 kind 必须为 \`* -> *\`
  - f _一元类型构造符(type constructor)_
- 必须遵守准则:
  - fmap id = id
  - fmap (f . g) F = fmap f (fmap g F)

\`\`\`haskell
ghci> :info Functor
class Functor (f :: * -> *) where
    fmap :: (a -> b) -> f a -> f b
    ($) :: a -> f b -> f a
\`\`\`

\`\`\`haskell
instance Functor [] where
    fmap = map

instance Functor Maybe where
    fmap f (Just x) = Just (f x)
    fmap f Nothing = Nothing

instance Functor (Either a) where
    fmap f (Right x) = Right (f x)
    fmap f (Left x) = Left x

instance Functor IO where
    fmap f action = do
        result <- action
        return (f result)
\`\`\`

## Control Applicative [#control-applicative]

- 成员: \`f :: * -> *\` _一元类型构造符 (Type Constructor)_.
- \`<*>\`: 参数为 2 个 functor 实例, 其中一个包含一个函数.

\`\`\`haskell
(<$>) :: (Functor f) => (a -> b) -> f a -> f b
f <$> x = fmap f x
\`\`\`

- 作用: 可以用单一一个函数操作多个 functor

\`\`\`haskell
class (Functor f) => Applicative f where
    pure :: a -> f a
    (<*>) :: f (a -> b) -> f a -> f b
\`\`\`

### Maybe [#maybe]

\`\`\`haskell
instance Applicative Maybe where
    pure = Just
    Nothing <*> _ = Nothing
    (Just f) <*> something = fmap f something
\`\`\`

### Collection \`[]\` [#collection-]

\`\`\`haskell
instance Applicative [] where
    pure x = [x]
    fs <*> xs = [f x | f <- fs, x <- xs]
\`\`\`

### I/O [#io]

\`\`\`haskell
instance Applicative IO where
    pure = return
    a <*> b = do
        f <- a
        x <- b
        return (f x)
\`\`\`

### ZipList [#ziplist]

\`\`\`haskell
instance Applicative ZipList where
        pure x = ZipList (repeat x)
        ZipList fs <*> ZipList xs = ZipList (zipWith (\\f x -> f x) fs xs)
\`\`\`

### Multi Functor [#multi-functor]

\`\`\`haskell
ghci> pure (+) <*> Just 3 <*> Just 5
Just 8
ghci> pure (+) <*> Just 3 <*> Nothing
Nothing
ghci> pure (+) <*> Nothing <*> Just 5
Nothing
\`\`\`

\`\`\`haskell
ghci> (*) <$> [2,5,10] <*> [8,10,11]
[16,20,22,40,50,55,80,100,110]
\`\`\`

\`\`\`haskell
myAction :: IO String
myAction = (++) <$> getLine <*> getLine
\`\`\`

\`\`\`haskell
ghci> getZipList $ max <$> ZipList [1,2,3,4,5,3] <*> ZipList [5,3,1,2]
[5,3,3,4]
\`\`\`

### 高度封装函数 [#高度封装函数]

\`liftA2\`, 对两个 applicative 运用二元函数:

\`\`\`haskell
liftA2 :: (Applicative f) => (a -> b -> c) -> f a -> f b -> f c
liftA2 f a b = f <$> a <*> b

ghci> liftA2 (:) (Just 3) (Just [4])
Just [3,4]
ghci> (:) <$> Just 3 <*> Just [4]
Just [3,4]
\`\`\`

## Control Monad [#control-monad]

- 成员: 类型构造符(type constructor)

\`\`\`haskell
class Monad m where
    return :: a -> m a

{- bind -}(>>=) :: m a -> (a -> m b) -> m b

    (>>) :: m a -> m b -> m b
    x >> y = x >>= _ -> y

    fail :: String -> m a
    fail msg = error msg
\`\`\`

- 特性: 允许返回值之间具有弹性交互

\`\`\`haskell
{- 当出现异常后,之后所有的值都变为Nothing -}
ghci> return (0,0) >>= landRight 2 >>= landLeft 2 >>= landRight 2
Just (2,4)
ghci> return (0,0) >>= landLeft 1 >>= landRight 4
  \\ >>= landLeft (-1) >>= landRight (-2)
Nothing
\`\`\`

Monad Laws:

- return 满足 Left identity: \`return x >>= f 等于 f x\`
- return 满足 right identity: \`m >>= return 等于 m\`
- Associativity: 结合律 \`(m >>= f) >>= g 等于 m >>= (\\x -> f x >>= g)\`

\`\`\`haskell
ghci> return 3 >>= (\\x -> Just (x+100000))
Just 100003
ghci> (\\x -> Just (x+100000)) 3
Just 100003

ghci> Just "move on up" >>= (\\x -> return x)
Just "move on up"
ghci> [1,2,3,4] >>= (\\x -> return x)
[1,2,3,4]
ghci> putStrLn "Wah!" >>= (\\x -> return x)
Wah!

(<=<) :: (Monad m) => (b -> m c) -> (a -> m b) -> (a -> m c)
f <=< g = (\\x -> g x >>= f)
ghci> let f x = [x,-x]
ghci> let g x = [x*3,x*2]
ghci> let h = f <=< g
ghci> h 3
[9,-9,6,-6]
\`\`\`

### Maybe Monad [#maybe-monad]

具有失败可能性的 context 封装,灵活处理异常(返回值为 Nothing)

\`\`\`haskell
applyMaybe :: Maybe a -> (a -> Maybe b) -> Maybe b
applyMaybe Nothing f  = Nothing
applyMaybe (Just x) f = f x
\`\`\`

\`\`\`haskell
instance Monad Maybe where
    return x = Just x
    Nothing >>= f = Nothing
    Just x >>= f  = f x
    fail _ = Nothing
\`\`\`

do 表示法:

- 在 do expression 中，每一行都是一个 monadic value
- 检查返回值，使用 \`<-\`

\`\`\`haskell
foo :: Maybe String
foo = do
    x <- Just 3
    y <- Just "!"
    Just (show x ++ y)

foo :: Maybe String
foo = Just 3   >>= (\\x ->
      Just "!" >>= (\\y ->
      Just (show x ++ y)))

routine :: Maybe Pole
routine = do
    start <- return (0,0)
    first <- landLeft 2 start
    Nothing
    second <- landRight 2 first
    landLeft 1 second
\`\`\`

### List Monad [#list-monad]

- non-determinism(不确定性)

\`\`\`haskell
ghci> (*) <$> [1,2,3] <*> [10,100,1000]
[10,100,1000,20,200,2000,30,300,3000]
\`\`\`

- 实现

\`\`\`haskell
instance Monad [] where
    return x = [x]
    xs >>= f = concat (map f xs)
    fail _ = []
\`\`\`

- 返回值交互: 下例中 n 与 return (n, ch) 进行交互
  - list comprehension 与 do 表示法 均是 >>= 的语法糖
- list comprehension: \`<-\` 与 条件表达式
- do 表示法: \`<-\` 与 guard 函数

\`\`\`haskell
ghci> [1,2] >>= \\n -> ['a','b'] >>= \\ch -> return (n,ch)
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]

{- do 表示法 -}
listOfTuples :: [(Int,Char)]
listOfTuples = do
    n <- [1,2]
    ch <- ['a','b']
    return (n,ch)

sevensOnly :: [Int]
sevensOnly = do
    x <- [1..50]
    guard ('7' \`elem\` show x)
    return x

{- list comprehension -}
ghci> [ (n,ch) | n <- [1,2], ch <- ['a','b'] ]
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]
\`\`\`

### MonadPlus [#monadplus]

使 Monad 具有 Monoid 的性质(二元封闭运算)

\`\`\`haskell
instance MonadPlus [] where
    mzero = []
    mplus = (++)
\`\`\`

### Monad Algorithms [#monad-algorithms]

#### 马走日 [#马走日]

- 计算出可移动位置

\`\`\`haskell
moveKnight :: KnightPos -> [KnightPos]
moveKnight (c,r) = do
    (c',r') <- [(c+2,r-1),(c+2,r+1),(c-2,r-1),(c-2,r+1)
                ,(c+1,r-2),(c+1,r+2),(c-1,r-2),(c-1,r+2)
                ]
    guard (c' \`elem\` [1..8] && r' \`elem\` [1..8])
    return (c',r')
\`\`\`

- 利用 >>= 向后传递多个可交互的位置

\`\`\`haskell
in3 start = return start >>= moveKnight >>= moveKnight >>= moveKnight

in3 :: KnightPos -> [KnightPos]
in3 start = do
    first <- moveKnight start
    second <- moveKnight first
    moveKnight second
\`\`\`

- 最后完成完整函数: 产生所有三步的可能位置，检查其中一个位置是否在里面

\`\`\`haskell
canReachIn3 :: KnightPos -> KnightPos -> Bool
canReachIn3 start end = end \`elem\` in3 start
\`\`\`

## Foldable [#foldable]

\`\`\`haskell
import qualified Data.Foldable as F

foldMap :: (Monoid m, Foldable t) => (a -> m) -> t a -> m
\`\`\`

\`\`\`haskell
instance F.Foldable Tree where
    foldMap f Empty = mempty
    foldMap f (Node x l r) = F.foldMap f l \`mappend\`
                                f x           \`mappend\`
                                F.foldMap f r
\`\`\`

## Data Monoid [#data-monoid]

- 成员: 必须为具体类型 (**不可是类型构造符 (Type Constructor)**).
- 准则 (Monoid Law):
  - _结合律_ \`a·(b·c) = (a·b)·c\`.
  - 无需满足 \`a mappend b == b mappend a\`.

\`\`\`haskell
class Monoid m where
    mempty :: m             -- identity
    mappend :: m -> m -> m
    mconcat :: [m] -> m
    mconcat = foldr mappend mempty
\`\`\`

- 实例

\`\`\`haskell
instance Monoid [a] where
    mempty = []
    mappend = (++)
\`\`\`

\`\`\`haskell
newtype Product a =  Product { getProduct :: a }
    deriving (Eq, Ord, Read, Show, Bounded)

instance Num a => Monoid (Product a) where
    mempty = Product 1
    Product x \`mappend\` Product y = Product (x * y)

ghci> getProduct $ Product 3 \`mappend\` Product 4 \`mappend\` Product 2
24
\`\`\`

\`\`\`haskell
newtype Any = Any { getAny :: Bool }
    deriving (Eq, Ord, Read, Show, Bounded)

instance Monoid Any where
    mempty = Any False
    Any x \`mappend\` Any y = Any (x || y)

ghci> getAny . mconcat . map Any $ [False, False, False, True]
True
\`\`\`

\`\`\`haskell
newtype All = All { getAll :: Bool }
    deriving (Eq, Ord, Read, Show, Bounded)

instance Monoid All where
    mempty = All True
    All x \`mappend\` All y = All (x && y)

ghci> getAll . mconcat . map All $ [True, True, False]
False
\`\`\`

\`\`\`haskell
instance Monoid Ordering where
    mempty = EQ
    LT \`mappend\` _ = LT
    EQ \`mappend\` y = y
    GT \`mappend\` _ = GT
\`\`\`

:::tip

\`\`\`haskell
-- mappend 在左边不等于 EQ 的情况下都会回传左边的值。相反地则回传右边的值
-- 可代替多个 if/else 语句
import Data.Monoid

lengthCompare :: String -> String -> Ordering
lengthCompare x y = (length x \`compare\` length y) \`mappend\`
                    (vowels x \`compare\` vowels y) \`mappend\`
                    (x \`compare\` y)
    where vowels = length . filter (\`elem\` "aeiou")
\`\`\`

:::

\`\`\`haskell
instance Monoid a => Monoid (Maybe a) where
    mempty = Nothing
    Nothing \`mappend\` m = m
    m \`mappend\` Nothing = m
    Just m1 \`mappend\` Just m2 = Just (m1 \`mappend\` m2)

instance Monoid (First a) where
    mempty = First Nothing
    First (Just x) \`mappend\` _ = First (Just x)
    First Nothing \`mappend\` x = x

ghci> getFirst $ First (Just 'a') \`mappend\` First Nothing
Just 'a'
\`\`\`

## Customization [#customization]

- 创建新类: _可以只有声明没有实现_

\`\`\`haskell
class ClassName where
    defining code
\`\`\`

- 创建已有类的实例: _必须实现所有已声明函数_
  - 作用等同于 deriving(自由度更大)
  - 可以重写函数,去除默认函数处理,达到特定目的

\`\`\`haskell
- 先创建新类型
data TrafficLight = Red | Yellow | Green

instance Eq TrafficLight where
    Red == Red = True
    Green == Green = True
    Yellow == Yellow = True
    _ == _ = False

instance Show TrafficLight where
    show Red = "Red light"
    show Yellow = "Yellow light"
    show Green = "Green light"
\`\`\`

- 创建新类和实现实例时,使用 class constraint
  - 可达到**类似于**继承的效果
  - 可达到限制类型的效果

\`\`\`haskell
class (Eq a) => Num a where
    ...

instance (Eq m) => Eq (Maybe m) where
    Just x == Just y = x == y
    Nothing == Nothing = True
    _ == _ = False
\`\`\`
`:null}var a=e=>[{content:`=>`,id:``},{content:`=> 左部: 类约束(Class Constraint)
=> 右部: 函数类型(参数/返回值类型),其中参数类型同属 Class`},{content:`Eq`,id:`eq`},{content:`功能: 成员类型可判断相等性`},{content:`成员: 大部分基本类型(不包含函数类型)`},{content:`方法: == 与 /= 函数`},{content:`Ord`,id:`ord`},{content:`Ord 成员必为 Eq 成员: class (Eq a) => Ord a where`},{content:`功能: 成员类型可排序`},{content:`成员: 大部分基本类型(不包含函数类型)`},{content:`方法:`},{content:"`<` `>` `<=` `>=` 函数"},{content:`compare 函数 (Ord a) => a -> a -> Ordering`},{content:`Show`,id:`show`},{content:`功能: 成员类型可用字符串表示`},{content:`成员: 大部分基本类型(不包含函数类型)`},{content:`方法: show 函数 (Show a) => a -> String`},{content:`结合 Read, 可用于字符串与数值之间的转化`},{content:`Read`,id:`read`},{content:`功能: 可以将字串转为 Read 某成员类型`},{content:`成员: 大部分基本类型(不包含函数类型)`},{content:`方法: read 函数 (Read a) => String -> a`},{content:`结合 Show, 可用于字符串与数值之间的转化`},{content:`Enum`,id:`enum`},{content:`功能: 连续性(可枚举), 其成员类型可用于**Range**中`},{content:`成员: () Bool Char Ordering Int Integer Float Double`},{content:`Bounded`,id:`bounded`},{content:`功能: 成员类型具有上下限`},{content:`方法: minBound/maxBound 函数 (Bounded a) => a _无参多态常量/定义_`},{content:`Num`,id:`num`},{content:`功能: 成员类型具有数字特征.`},{content:"成员: 实数 整数 (`Int`/`Integer`/`Float`/`Double`)."},{content:"方法: `+`/`-`/`*`/`abs` 函数."},{content:`实例: 所有数字都是多态常量/定义(可视为函数).`},{content:`Integral`,id:`integral`},{content:`功能: 成员类型具有数字特征`},{content:`成员: 整型 - Int Integer`},{content:`Floating`,id:`floating`},{content:`功能: 成员类型具有数字特征`},{content:`成员: 浮点型 - Float Double`},{content:`| TypeClass | Method Feature        |
| --------- | --------------------- |
| Functor   | f a + (a -> b) -> f b |`,table:`table-0`},{content:`| TypeClass   | Method Feature          |
| ----------- | ----------------------- |
| Applicative | f a + f (a -> b) -> f b |`,table:`table-0`},{content:`| TypeClass | Method Feature          |
| --------- | ----------------------- |
| Monad     | m a + (a -> m b) -> m b |`,table:`table-0`},{content:`_Functor_`,id:`functor`},{content:`成员: Maybe a, [], Either a, IO`},{content:"成员 kind 必须为 `* -> *`"},{content:`f _一元类型构造符(type constructor)_`},{content:`必须遵守准则:`},{content:`fmap id = id`},{content:`fmap (f . g) F = fmap f (fmap g F)`},{content:`Control Applicative`,id:`control-applicative`},{content:"成员: `f :: * -> *` _一元类型构造符 (Type Constructor)_."},{content:"`<*>`: 参数为 2 个 functor 实例, 其中一个包含一个函数."},{content:`作用: 可以用单一一个函数操作多个 functor`},{content:`Maybe`,id:`maybe`},{content:"Collection `[]`",id:`collection-`},{content:`I/O`,id:`io`},{content:`ZipList`,id:`ziplist`},{content:`Multi Functor`,id:`multi-functor`},{content:`高度封装函数`,id:`高度封装函数`},{content:"`liftA2`, 对两个 applicative 运用二元函数:"},{content:`Control Monad`,id:`control-monad`},{content:`成员: 类型构造符(type constructor)`},{content:`特性: 允许返回值之间具有弹性交互`},{content:`Monad Laws:`},{content:"return 满足 Left identity: `return x >>= f 等于 f x`"},{content:"return 满足 right identity: `m >>= return 等于 m`"},{content:"Associativity: 结合律 `(m >>= f) >>= g 等于 m >>= (\\x -> f x >>= g)`"},{content:`Maybe Monad`,id:`maybe-monad`},{content:`具有失败可能性的 context 封装,灵活处理异常(返回值为 Nothing)`},{content:`do 表示法:`},{content:`在 do expression 中，每一行都是一个 monadic value`},{content:"检查返回值，使用 `<-`"},{content:`List Monad`,id:`list-monad`},{content:`non-determinism(不确定性)`},{content:`实现`},{content:`返回值交互: 下例中 n 与 return (n, ch) 进行交互`},{content:`list comprehension 与 do 表示法 均是 >>= 的语法糖`},{content:"list comprehension: `<-` 与 条件表达式"},{content:"do 表示法: `<-` 与 guard 函数"},{content:`MonadPlus`,id:`monadplus`},{content:`使 Monad 具有 Monoid 的性质(二元封闭运算)`},{content:`Monad Algorithms`,id:`monad-algorithms`},{content:`马走日`,id:`马走日`},{content:`计算出可移动位置`},{content:`利用 >>= 向后传递多个可交互的位置`},{content:`最后完成完整函数: 产生所有三步的可能位置，检查其中一个位置是否在里面`},{content:`Foldable`,id:`foldable`},{content:`Data Monoid`,id:`data-monoid`},{content:`成员: 必须为具体类型 (**不可是类型构造符 (Type Constructor)**).`},{content:`准则 (Monoid Law):`},{content:"_结合律_ `a·(b·c) = (a·b)·c`."},{content:"无需满足 `a mappend b == b mappend a`."},{content:`实例`},{content:`Customization`,id:`customization`},{content:`创建新类: _可以只有声明没有实现_`},{content:`创建已有类的实例: _必须实现所有已声明函数_`},{content:`作用等同于 deriving(自由度更大)`},{content:`可以重写函数,去除默认函数处理,达到特定目的`},{content:`创建新类和实现实例时,使用 class constraint`},{content:`可达到**类似于**继承的效果`},{content:`可达到限制类型的效果`}],o=e=>[{depth:2,url:`#`,title:n.jsx(n.Fragment,{children:`=>`})},{depth:2,url:`#eq`,title:n.jsx(n.Fragment,{children:`Eq`})},{depth:2,url:`#ord`,title:n.jsx(n.Fragment,{children:`Ord`})},{depth:2,url:`#show`,title:n.jsx(n.Fragment,{children:`Show`})},{depth:2,url:`#read`,title:n.jsx(n.Fragment,{children:`Read`})},{depth:2,url:`#enum`,title:n.jsx(n.Fragment,{children:`Enum`})},{depth:2,url:`#bounded`,title:n.jsx(n.Fragment,{children:`Bounded`})},{depth:2,url:`#num`,title:n.jsx(n.Fragment,{children:`Num`})},{depth:2,url:`#integral`,title:n.jsx(n.Fragment,{children:`Integral`})},{depth:2,url:`#floating`,title:n.jsx(n.Fragment,{children:`Floating`})},{depth:2,url:`#functor`,title:n.jsx(n.Fragment,{children:n.jsx(`em`,{children:`Functor`})})},{depth:2,url:`#control-applicative`,title:n.jsx(n.Fragment,{children:`Control Applicative`})},{depth:3,url:`#maybe`,title:n.jsx(n.Fragment,{children:`Maybe`})},{depth:3,url:`#collection-`,title:n.jsxs(n.Fragment,{children:[`Collection `,n.jsx(`code`,{children:`[]`})]})},{depth:3,url:`#io`,title:n.jsx(n.Fragment,{children:`I/O`})},{depth:3,url:`#ziplist`,title:n.jsx(n.Fragment,{children:`ZipList`})},{depth:3,url:`#multi-functor`,title:n.jsx(n.Fragment,{children:`Multi Functor`})},{depth:3,url:`#高度封装函数`,title:n.jsx(n.Fragment,{children:`高度封装函数`})},{depth:2,url:`#control-monad`,title:n.jsx(n.Fragment,{children:`Control Monad`})},{depth:3,url:`#maybe-monad`,title:n.jsx(n.Fragment,{children:`Maybe Monad`})},{depth:3,url:`#list-monad`,title:n.jsx(n.Fragment,{children:`List Monad`})},{depth:3,url:`#monadplus`,title:n.jsx(n.Fragment,{children:`MonadPlus`})},{depth:3,url:`#monad-algorithms`,title:n.jsx(n.Fragment,{children:`Monad Algorithms`})},{depth:4,url:`#马走日`,title:n.jsx(n.Fragment,{children:`马走日`})},{depth:2,url:`#foldable`,title:n.jsx(n.Fragment,{children:`Foldable`})},{depth:2,url:`#data-monoid`,title:n.jsx(n.Fragment,{children:`Data Monoid`})},{depth:2,url:`#customization`,title:n.jsx(n.Fragment,{children:`Customization`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; :</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">==</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">==</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Eq a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t fromIntegral</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fromIntegral </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integral a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Num b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info typeClassName</span></span>`}})})}),`
`,n.jsx(t.h2,{id:``,children:`=>`}),`
`,n.jsx(t.p,{children:`=> 左部: 类约束(Class Constraint)
=> 右部: 函数类型(参数/返回值类型),其中参数类型同属 Class`}),`
`,n.jsx(t.h2,{id:`eq`,children:`Eq`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型可判断相等性`}),`
`,n.jsx(t.li,{children:`成员: 大部分基本类型(不包含函数类型)`}),`
`,n.jsx(t.li,{children:`方法: == 与 /= 函数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Eq </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">==</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">not </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">not </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ord`,children:`Ord`}),`
`,n.jsx(t.p,{children:`Ord 成员必为 Eq 成员: class (Eq a) => Ord a where`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型可排序`}),`
`,n.jsx(t.li,{children:`成员: 大部分基本类型(不包含函数类型)`}),`
`,n.jsxs(t.li,{children:[`方法:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<`}),` `,n.jsx(t.code,{children:`>`}),` `,n.jsx(t.code,{children:`<=`}),` `,n.jsx(t.code,{children:`>=`}),` 函数`]}),`
`,n.jsx(t.li,{children:`compare 函数 (Ord a) => a -> a -> Ordering`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`show`,children:`Show`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型可用字符串表示`}),`
`,n.jsx(t.li,{children:`成员: 大部分基本类型(不包含函数类型)`}),`
`,n.jsx(t.li,{children:`方法: show 函数 (Show a) => a -> String`}),`
`]}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(t.p,{children:`结合 Read, 可用于字符串与数值之间的转化`})})}),`
`,n.jsx(t.h2,{id:`read`,children:`Read`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 可以将字串转为 Read 某成员类型`}),`
`,n.jsx(t.li,{children:`成员: 大部分基本类型(不包含函数类型)`}),`
`,n.jsx(t.li,{children:`方法: read 函数 (Read a) => String -> a`}),`
`]}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(t.p,{children:`结合 Show, 可用于字符串与数值之间的转化`})})}),`
`,n.jsx(t.h2,{id:`enum`,children:`Enum`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`功能: 连续性(可枚举), 其成员类型可用于`,n.jsx(t.strong,{children:`Range`}),`中`]}),`
`,n.jsx(t.li,{children:`成员: () Bool Char Ordering Int Integer Float Double`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Thursday </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.. </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Sunday</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">succ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Monday</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Tuesday</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pred </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Saturday</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Friday</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`bounded`,children:`Bounded`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型具有上下限`}),`
`,n.jsxs(t.li,{children:[`方法: minBound/maxBound 函数 (Bounded a) => a `,n.jsx(t.em,{children:`无参多态常量/定义`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">minBound </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Day</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Monday</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">maxBound </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Day</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Sunday</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`num`,children:`Num`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型具有数字特征.`}),`
`,n.jsxs(t.li,{children:[`成员: 实数 整数 (`,n.jsx(t.code,{children:`Int`}),`/`,n.jsx(t.code,{children:`Integer`}),`/`,n.jsx(t.code,{children:`Float`}),`/`,n.jsx(t.code,{children:`Double`}),`).`]}),`
`,n.jsxs(t.li,{children:[`方法: `,n.jsx(t.code,{children:`+`}),`/`,n.jsx(t.code,{children:`-`}),`/`,n.jsx(t.code,{children:`*`}),`/`,n.jsx(t.code,{children:`abs`}),` 函数.`]}),`
`,n.jsx(t.li,{children:`实例: 所有数字都是多态常量/定义(可视为函数).`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Num t</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">t</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`integral`,children:`Integral`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型具有数字特征`}),`
`,n.jsx(t.li,{children:`成员: 整型 - Int Integer`}),`
`]}),`
`,n.jsx(t.h2,{id:`floating`,children:`Floating`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`功能: 成员类型具有数字特征`}),`
`,n.jsx(t.li,{children:`成员: 浮点型 - Float Double`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`TypeClass`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Method Feature`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Functor`}),n.jsx(t.td,{style:{textAlign:`left`},children:`f a + (a -> b) -> f b`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Applicative`}),n.jsx(t.td,{style:{textAlign:`left`},children:`f a + f (a -> b) -> f b`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Monad`}),n.jsx(t.td,{style:{textAlign:`left`},children:`m a + (a -> m b) -> m b`})]})]})]}),`
`,n.jsx(t.h2,{id:`functor`,children:n.jsx(t.em,{children:`Functor`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`成员: Maybe a, [], Either a, IO`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`成员 kind 必须为 `,n.jsx(t.code,{children:`* -> *`})]}),`
`,n.jsxs(t.li,{children:[`f `,n.jsx(t.em,{children:`一元类型构造符(type constructor)`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`必须遵守准则:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`fmap id = id`}),`
`,n.jsx(t.li,{children:`fmap (f . g) F = fmap f (fmap g F)`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Functor</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: * -&gt; *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f b</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Maybe </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Either </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Right </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Right </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Left </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Left </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">IO </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f action </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f result</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`control-applicative`,children:`Control Applicative`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`成员: `,n.jsx(t.code,{children:`f :: * -> *`}),` `,n.jsx(t.em,{children:`一元类型构造符 (Type Constructor)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<*>`}),`: 参数为 2 个 functor 实例, 其中一个包含一个函数.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`作用: 可以用单一一个函数操作多个 functor`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Functor </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Applicative </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    pure </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f b</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`maybe`,children:`Maybe`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Applicative </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Maybe </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    pure </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">something </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fmap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f something</span></span>`}})})}),`
`,n.jsxs(t.h3,{id:`collection-`,children:[`Collection `,n.jsx(t.code,{children:`[]`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Applicative </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    pure </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`io`,children:`I/O`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Applicative </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">IO </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    pure </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`ziplist`,children:`ZipList`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Applicative </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        pure </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repeat x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">        ZipList </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zipWith </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fs xs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`multi-functor`,children:`Multi Functor`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pure </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pure </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pure </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">11</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">22</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">40</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">55</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">110</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">myAction </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO String</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">myAction </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getZipList </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">max </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ZipList </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`高度封装函数`,children:`高度封装函数`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`liftA2`}),`, 对两个 applicative 运用二元函数:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">liftA2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Applicative f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f c</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">liftA2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f a b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">liftA2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) (</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) (</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`control-monad`,children:`Control Monad`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`成员: 类型构造符(type constructor)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m a</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">{- bind -}</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m b</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fail </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m a</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fail </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`特性: 允许返回值之间具有弹性交互`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">{- 当出现异常后,之后所有的值都变为Nothing -}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landRight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landLeft </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landRight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landLeft </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landRight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  \\ &gt;&gt;= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">landLeft </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">landRight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Monad Laws:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`return 满足 Left identity: `,n.jsx(t.code,{children:`return x >>= f 等于 f x`})]}),`
`,n.jsxs(t.li,{children:[`return 满足 right identity: `,n.jsx(t.code,{children:`m >>= return 等于 m`})]}),`
`,n.jsxs(t.li,{children:[`Associativity: 结合律 `,n.jsx(t.code,{children:`(m >>= f) >>= g 等于 m >>= (\\x -> f x >>= g)`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100000</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100003</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100000</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100003</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;move on up&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;move on up&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">putStrLn </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Wah!&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Wah</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;=&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;=&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">g </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">h </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;=&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">h </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`maybe-monad`,children:`Maybe Monad`}),`
`,n.jsx(t.p,{children:`具有失败可能性的 context 封装,灵活处理异常(返回值为 Nothing)`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">applyMaybe </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">applyMaybe </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">applyMaybe </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Maybe </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f x</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fail </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>`}})})}),`
`,n.jsx(t.p,{children:`do 表示法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在 do expression 中，每一行都是一个 monadic value`}),`
`,n.jsxs(t.li,{children:[`检查返回值，使用 `,n.jsx(t.code,{children:`<-`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe String</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;!&quot;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">show </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe String</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3   </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">      Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;!&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">      Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">show </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">routine </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Maybe Pole</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">routine </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    first </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landLeft </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Nothing</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    second </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">landRight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">first</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    landLeft </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">second</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`list-monad`,children:`List Monad`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`non-determinism(不确定性)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;$&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;*&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1000</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">300</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3000</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实现`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">concat </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f xs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    fail </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`返回值交互: 下例中 n 与 return (n, ch) 进行交互`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`list comprehension 与 do 表示法 均是 >>= 的语法糖`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`list comprehension: `,n.jsx(t.code,{children:`<-`}),` 与 条件表达式`]}),`
`,n.jsxs(t.li,{children:[`do 表示法: `,n.jsx(t.code,{children:`<-`}),` 与 guard 函数`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= \\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= \\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">{- do 表示法 -}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">listOfTuples </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Char</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">listOfTuples </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    ch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sevensOnly </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sevensOnly </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    guard </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;7&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">elem</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">show </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">{- list comprehension -}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] ]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;b&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`monadplus`,children:`MonadPlus`}),`
`,n.jsx(t.p,{children:`使 Monad 具有 Monoid 的性质(二元封闭运算)`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">MonadPlus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mzero </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mplus </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`monad-algorithms`,children:`Monad Algorithms`}),`
`,n.jsx(t.h4,{id:`马走日`,children:`马走日`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`计算出可移动位置`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">moveKnight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">moveKnight </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                ,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">                ]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    guard </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">elem</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">elem</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`利用 >>= 向后传递多个可交互的位置`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">in3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moveKnight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moveKnight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moveKnight</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">in3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">in3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    first </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moveKnight start</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    second </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moveKnight first</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    moveKnight </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">second</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`最后完成完整函数: 产生所有三步的可能位置，检查其中一个位置是否在里面`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">canReachIn3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">KnightPos </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">canReachIn3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start end </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">end </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">elem</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">in3 start</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`foldable`,children:`Foldable`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import qualified </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Foldable </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">F</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foldMap </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Foldable t</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">t a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Foldable Tree </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    foldMap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Empty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mempty</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    foldMap </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Node </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x l r</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foldMap f l </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                                f </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x           </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">                                F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foldMap f r</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`data-monoid`,children:`Data Monoid`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`成员: 必须为具体类型 (`,n.jsx(t.strong,{children:`不可是类型构造符 (Type Constructor)`}),`).`]}),`
`,n.jsxs(t.li,{children:[`准则 (Monoid Law):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.em,{children:`结合律`}),` `,n.jsx(t.code,{children:`a·(b·c) = (a·b)·c`}),`.`]}),`
`,n.jsxs(t.li,{children:[`无需满足 `,n.jsx(t.code,{children:`a mappend b == b mappend a`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m             </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">-- identity</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mappend </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mconcat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mconcat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foldr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mappend mempty</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实例`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mappend </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">newtype </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Product </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=  </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getProduct </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    deriving </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Eq</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Ord</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Read</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Show</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Bounded</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Num </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Monoid </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Product </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getProduct </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Product </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">newtype </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Any </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getAny </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    deriving </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Eq</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Ord</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Read</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Show</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Bounded</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Any </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getAny </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mconcat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Any </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">newtype </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">All </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getAll </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bool </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    deriving </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Eq</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Ord</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Read</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Show</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Bounded</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    All </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getAll </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mconcat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">All </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Ordering </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">EQ</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    LT </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">LT</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    EQ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    GT </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">GT</span></span>'}})})}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">-- mappend 在左边不等于 EQ 的情况下都会回传左边的值。相反地则回传右边的值</span></span>\n<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">-- 可代替多个 if/else 语句</span></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lengthCompare </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Ordering</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lengthCompare </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compare</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span></span>\n<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">                    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vowels x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compare</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vowels y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span></span>\n<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">                    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compare</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    where </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vowels </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">filter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">elem</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;aeiou&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>'}})})})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Monoid </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Maybe </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Nothing </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    m </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monoid </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mempty </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First Nothing</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    First </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    First Nothing </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getFirst </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">`</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mappend</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">` </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">First Nothing</span></span>\n<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`customization`,children:`Customization`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`创建新类: `,n.jsx(t.em,{children:`可以只有声明没有实现`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ClassName </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    defining </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">code</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`创建已有类的实例: `,n.jsx(t.em,{children:`必须实现所有已声明函数`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`作用等同于 deriving(自由度更大)`}),`
`,n.jsx(t.li,{children:`可以重写函数,去除默认函数处理,达到特定目的`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">先创建新类型</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">data </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TrafficLight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Red </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Yellow </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Green</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Eq </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">TrafficLight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Red </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Red </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Green </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Green </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Yellow </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Yellow </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    _ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Show </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">TrafficLight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    show </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Red </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Red light&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    show </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Yellow </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Yellow light&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    show </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Green </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Green light&quot;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`创建新类和实现实例时,使用 class constraint`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`可达到`,n.jsx(t.strong,{children:`类似于`}),`继承的效果`]}),`
`,n.jsx(t.li,{children:`可达到限制类型的效果`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Eq </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Num </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ...</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">instance </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Eq </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Eq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Maybe </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Nothing </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">True</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    _ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">False</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};