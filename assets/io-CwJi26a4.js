import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`I/O`,tags:[`Language`,`Haskell`,`I/O`]};function i(e){return t()?`## ByteString [#bytestring]

- \`Data.ByteString\`
- \`Data.ByteString.Lazy\`

lazy byteStrings 像装了一堆大小为 64K 的 strict byteStrings 的 list

\`\`\`haskell
import qualified Data.ByteString.Lazy as B
import qualified Data.ByteString as S
\`\`\`

- pack/unpack
- fromChunks/toChunks
- cons/empty/head/tail/init/null/length/map/reverse/foldl/foldr/concat/takeWhile/filter

## File [#file]

- \`hPutStr\`
- \`hPutStrLn\`

### Handle [#handle]

- \`data IOMode = ReadMode | WriteMode | AppendMode | ReadWriteMode\`
- \`openFile :: FilePath(String) -> IOMode -> IO Handle\`
- \`hGetContents :: Handle -> IO String\`
- \`hClose :: Handle -> IO ()\`

- \`hGetChar\`
- \`hGetLine\`

\`\`\`haskell
import System.IO

main = do
    handle <- openFile "girlfriend.txt" ReadMode
    contents <- hGetContents handle
    putStr contents
    hClose handle
\`\`\`

### With [#with]

\`withFile :: FilePath -> IOMode -> (Handle -> IO a) -> IO a\`

\`\`\`haskell
import System.IO

main = do
    withFile "girlfriend.txt" ReadMode (\\handle -> do
            contents <- hGetContents handle
            putStr contents)
\`\`\`

### Read [#read]

\`\`\`haskell
contents <- readFile "girlfriend.txt"
\`\`\`

### Write [#write]

\`writefile :: FilePath -> String -> IO ()\` - WriteMode, not AppendMode

### Append [#append]

### Directory [#directory]

- \`removeFile\`.
- \`renameFile\`.

## Input [#input]

### Char [#char]

\`getChar :: IO Char\`:

\`\`\`haskell
main = do
    c <- getChar
    if c /= ' '
        then do
            putChar c
            main
        else return ()
\`\`\`

### Contents [#contents]

\`getContents :: IO String\` (lazy I/O),
内容暂存在文件, 需要使用时读取至内存区:

\`\`\`haskell
import Data.Char

main = do
    contents <- getContents
    putStr (map toUpper contents)
\`\`\`

## Output [#output]

### String [#string]

\`putChar\`/\`putStr\`/\`putStrLn\`:

\`\`\`haskell
putStr :: String -> IO ()
putStr [] = return ()
putStr (x:xs) = do
    putChar x
    putStr xs
\`\`\`

### Print [#print]

print = putStrLn . show

## Action [#action]

\`name <- IO action\`: 将 action 绑定至名字上,IO String -> String

\`\`\`haskell
name <- getLine
name <- return String

name <- putStrLn String
\`\`\`

在一个\`do block\`中,最后一个\`action\`不能绑定任何名字,它会被绑定成为\`do block\`的结果值.

\`\`\`haskell
main = do
    foo <- putStrLn "Hello, what's your name?"
    name <- getLine
    putStrLn ("Hey " ++ name ++ ", you rock!")
\`\`\`

### Return [#return]

- return 功能:将 pure value 包成 I/O actions,不会终止函数/程序
- return 作用:
  - if condition then I/O action else I/O action
  - 改变\`do block形成的I/O action\`的结果值: otherIOAction -> return pureValue

> e.g. return "haha" - String -> IO String

\`\`\`haskell
main = do
    line <- getLine
    if null line
        then return ()
        else do
            putStrLn $ reverseWords line
            main

reverseWords :: String -> String
reverseWords = unwords . map reverse . words
\`\`\`

### When [#when]

Control.Monad.when :: (Applicative f) => Bool -> f () -> f ()

\`when bool表达式 I/O-Action\` - 真时返回 Action,假时\`return ()\`

\`\`\`haskell
import Control.Monad

main = do
    c <- getChar
    when (c /= ' ') $ do
        putChar c
        main
\`\`\`

### Sequence [#sequence]

sequence :: \`[IO a]\` -> IO \`[a]\`

\`\`\`haskell
main = do
    rs <- sequence [getLine, getLine, getLine]
    print rs
\`\`\`

### Map [#map]

mapM, Control.Monad.forM:

= sequence . map

\`\`\`haskell
ghci> mapM print [1,2,3]
1
2
3
[(),(),()]
ghci> mapM_ print [1,2,3]
1
2
3
\`\`\`

### Control [#control]

接受一个 I/O action 并回传一个永远作同一件事的 I/O action

以下代码实现了循环结构:

\`\`\`haskell
import Control.Monad
import Data.Char

main = forever $ do
    putStr "Give me some input: "
    l <- getLine
    putStrLn $ map toUpper l
\`\`\`

### hSetBuffering [#hsetbuffering]

\`data BufferMode = NoBuffering | LineBuffering | BlockBuffering (Maybe Int)\`
\`hSetBuffering :: Handle -> BufferMode -> IO ()\`

\`\`\`haskell
main = do
    withFile "something.txt" ReadMode (\\handle -> do
        hSetBuffering handle $ BlockBuffering (Just 2048)
        contents <- hGetContents handle
        putStr contents)
\`\`\`

### hFlush [#hflush]

## Command Line [#command-line]

> System.Environment

- getArgs: \`getArgs :: IO [String]\`
- getProgName: \`getProgName :: IO String\`

\`\`\`haskell
import System.Environment
import Data.List

main = do
    args <- getArgs
    progName <- getProgName
    mapM putStrLn args
    putStrLn progName
\`\`\`

\`\`\`haskell
import System.Environment
import System.Directory
import System.IO
import Data.List

dispatch :: [(String, [String] -> IO ())]
dispatch =  [ ("add", add)
            , ("view", view)
            , ("remove", remove)
            ]

main = do
    (command:args) <- getArgs
    let (Just action) = lookup command dispatch
    action args

add :: [String] -> IO ()
add [fileName, todoItem] = appendFile fileName (todoItem ++ "\\n")

view :: [String] -> IO ()
view [fileName] = do
    contents <- readFile fileName
    let todoTasks = lines contents
        numberedTasks = zipWith (\\n line -> show n ++ " - " ++ line) [0..] todoTasks
    putStr $ unlines numberedTasks

remove :: [String] -> IO ()
remove [fileName, numberString] = do
    handle <- openFile fileName ReadMode
    (tempName, tempHandle) <- openTempFile "." "temp"
    contents <- hGetContents handle
    let number = read numberString
        todoTasks = lines contents
        newTodoItems = delete (todoTasks !! number) todoTasks
    hPutStr tempHandle $ unlines newTodoItems
    hClose handle
    hClose tempHandle
    removeFile fileName
    renameFile tempName fileName
\`\`\`

## Lines [#lines]

\`lines :: String -> [String]\` - 按换行符将段落切割成句子

## Interact [#interact]

- arguments: String -> String 的函数
- return: 一个 I/O action
- function: I/O action 会读取输入，调用提供的函数，然后把函数的结果打印出来

\`\`\`haskell
main = interact shortLinesOnly

shortLinesOnly :: String -> String
shortLinesOnly input =
    let allLines = lines input
        shortLines = filter (\\line -> length line < 10) allLines
        result = unlines shortLines
    in result
\`\`\`

\`\`\`haskell
main = interact $ unlines . filter ((<10) . length) . lines
\`\`\`

\`\`\`haskell
respondPalindromes = unlines . map (\\xs ->
    if isPalindrome xs then "palindrome" else "not a palindrome") . lines
        where isPalindrome xs = xs == reverse xs
\`\`\`
`:null}var a=e=>[{content:`ByteString`,id:`bytestring`},{content:"`Data.ByteString`"},{content:"`Data.ByteString.Lazy`"},{content:`lazy byteStrings 像装了一堆大小为 64K 的 strict byteStrings 的 list`},{content:`pack/unpack`},{content:`fromChunks/toChunks`},{content:`cons/empty/head/tail/init/null/length/map/reverse/foldl/foldr/concat/takeWhile/filter`},{content:`File`,id:`file`},{content:"`hPutStr`"},{content:"`hPutStrLn`"},{content:`Handle`,id:`handle`},{content:"`data IOMode = ReadMode | WriteMode | AppendMode | ReadWriteMode`"},{content:"`openFile :: FilePath(String) -> IOMode -> IO Handle`"},{content:"`hGetContents :: Handle -> IO String`"},{content:"`hClose :: Handle -> IO ()`"},{content:"`hGetChar`"},{content:"`hGetLine`"},{content:`With`,id:`with`},{content:"`withFile :: FilePath -> IOMode -> (Handle -> IO a) -> IO a`"},{content:`Read`,id:`read`},{content:`Write`,id:`write`},{content:"`writefile :: FilePath -> String -> IO ()` - WriteMode, not AppendMode"},{content:`Append`,id:`append`},{content:`Directory`,id:`directory`},{content:"`removeFile`."},{content:"`renameFile`."},{content:`Input`,id:`input`},{content:`Char`,id:`char`},{content:"`getChar :: IO Char`:"},{content:`Contents`,id:`contents`},{content:"`getContents :: IO String` (lazy I/O),\n内容暂存在文件, 需要使用时读取至内存区:"},{content:`Output`,id:`output`},{content:`String`,id:`string`},{content:"`putChar`/`putStr`/`putStrLn`:"},{content:`Print`,id:`print`},{content:`print = putStrLn . show`},{content:`Action`,id:`action`},{content:"`name <- IO action`: 将 action 绑定至名字上,IO String -> String"},{content:"在一个`do block`中,最后一个`action`不能绑定任何名字,它会被绑定成为`do block`的结果值."},{content:`Return`,id:`return`},{content:`return 功能:将 pure value 包成 I/O actions,不会终止函数/程序`},{content:`return 作用:`},{content:`if condition then I/O action else I/O action`},{content:"改变`do block形成的I/O action`的结果值: otherIOAction -> return pureValue"},{content:`> e.g. return "haha" - String -> IO String`},{content:`When`,id:`when`},{content:`Control.Monad.when :: (Applicative f) => Bool -> f () -> f ()`},{content:"`when bool表达式 I/O-Action` - 真时返回 Action,假时`return ()`"},{content:`Sequence`,id:`sequence`},{content:"sequence :: `[IO a]` -> IO `[a]`"},{content:`Map`,id:`map`},{content:`mapM, Control.Monad.forM:`},{content:`= sequence . map`},{content:`Control`,id:`control`},{content:`接受一个 I/O action 并回传一个永远作同一件事的 I/O action`},{content:`以下代码实现了循环结构:`},{content:`hSetBuffering`,id:`hsetbuffering`},{content:"`data BufferMode = NoBuffering | LineBuffering | BlockBuffering (Maybe Int)`\n`hSetBuffering :: Handle -> BufferMode -> IO ()`"},{content:`hFlush`,id:`hflush`},{content:`Command Line`,id:`command-line`},{content:`> System.Environment`},{content:"getArgs: `getArgs :: IO [String]`"},{content:"getProgName: `getProgName :: IO String`"},{content:`Lines`,id:`lines`},{content:"`lines :: String -> [String]` - 按换行符将段落切割成句子"},{content:`Interact`,id:`interact`},{content:`arguments: String -> String 的函数`},{content:`return: 一个 I/O action`},{content:`function: I/O action 会读取输入，调用提供的函数，然后把函数的结果打印出来`}],o=e=>[{depth:2,url:`#bytestring`,title:n.jsx(n.Fragment,{children:`ByteString`})},{depth:2,url:`#file`,title:n.jsx(n.Fragment,{children:`File`})},{depth:3,url:`#handle`,title:n.jsx(n.Fragment,{children:`Handle`})},{depth:3,url:`#with`,title:n.jsx(n.Fragment,{children:`With`})},{depth:3,url:`#read`,title:n.jsx(n.Fragment,{children:`Read`})},{depth:3,url:`#write`,title:n.jsx(n.Fragment,{children:`Write`})},{depth:3,url:`#append`,title:n.jsx(n.Fragment,{children:`Append`})},{depth:3,url:`#directory`,title:n.jsx(n.Fragment,{children:`Directory`})},{depth:2,url:`#input`,title:n.jsx(n.Fragment,{children:`Input`})},{depth:3,url:`#char`,title:n.jsx(n.Fragment,{children:`Char`})},{depth:3,url:`#contents`,title:n.jsx(n.Fragment,{children:`Contents`})},{depth:2,url:`#output`,title:n.jsx(n.Fragment,{children:`Output`})},{depth:3,url:`#string`,title:n.jsx(n.Fragment,{children:`String`})},{depth:3,url:`#print`,title:n.jsx(n.Fragment,{children:`Print`})},{depth:2,url:`#action`,title:n.jsx(n.Fragment,{children:`Action`})},{depth:3,url:`#return`,title:n.jsx(n.Fragment,{children:`Return`})},{depth:3,url:`#when`,title:n.jsx(n.Fragment,{children:`When`})},{depth:3,url:`#sequence`,title:n.jsx(n.Fragment,{children:`Sequence`})},{depth:3,url:`#map`,title:n.jsx(n.Fragment,{children:`Map`})},{depth:3,url:`#control`,title:n.jsx(n.Fragment,{children:`Control`})},{depth:3,url:`#hsetbuffering`,title:n.jsx(n.Fragment,{children:`hSetBuffering`})},{depth:3,url:`#hflush`,title:n.jsx(n.Fragment,{children:`hFlush`})},{depth:2,url:`#command-line`,title:n.jsx(n.Fragment,{children:`Command Line`})},{depth:2,url:`#lines`,title:n.jsx(n.Fragment,{children:`Lines`})},{depth:2,url:`#interact`,title:n.jsx(n.Fragment,{children:`Interact`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`bytestring`,children:`ByteString`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`Data.ByteString`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`Data.ByteString.Lazy`})}),`
`]}),`
`,n.jsx(t.p,{children:`lazy byteStrings 像装了一堆大小为 64K 的 strict byteStrings 的 list`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import qualified </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ByteString</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Lazy </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import qualified </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ByteString </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`pack/unpack`}),`
`,n.jsx(t.li,{children:`fromChunks/toChunks`}),`
`,n.jsx(t.li,{children:`cons/empty/head/tail/init/null/length/map/reverse/foldl/foldr/concat/takeWhile/filter`}),`
`]}),`
`,n.jsx(t.h2,{id:`file`,children:`File`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`hPutStr`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`hPutStrLn`})}),`
`]}),`
`,n.jsx(t.h3,{id:`handle`,children:`Handle`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`data IOMode = ReadMode | WriteMode | AppendMode | ReadWriteMode`})}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`openFile :: FilePath(String) -> IOMode -> IO Handle`})}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`hGetContents :: Handle -> IO String`})}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`hClose :: Handle -> IO ()`})}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`hGetChar`})}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`hGetLine`})}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">openFile </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;girlfriend.txt&quot; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ReadMode</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hGetContents handle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">contents</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    hClose </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`with`,children:`With`}),`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`withFile :: FilePath -> IOMode -> (Handle -> IO a) -> IO a`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    withFile </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;girlfriend.txt&quot; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ReadMode </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hGetContents handle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            putStr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">contents</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`read`,children:`Read`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">readFile </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;girlfriend.txt&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`write`,children:`Write`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`writefile :: FilePath -> String -> IO ()`}),` - WriteMode, not AppendMode`]}),`
`,n.jsx(t.h3,{id:`append`,children:`Append`}),`
`,n.jsx(t.h3,{id:`directory`,children:`Directory`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`removeFile`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`renameFile`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`input`,children:`Input`}),`
`,n.jsx(t.h3,{id:`char`,children:`Char`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`getChar :: IO Char`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getChar</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        then do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            putChar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            main</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`contents`,children:`Contents`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`getContents :: IO String`}),` (lazy I/O),
内容暂存在文件, 需要使用时读取至内存区:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Char</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getContents</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStr </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">toUpper contents</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`output`,children:`Output`}),`
`,n.jsx(t.h3,{id:`string`,children:`String`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`putChar`}),`/`,n.jsx(t.code,{children:`putStr`}),`/`,n.jsx(t.code,{children:`putStrLn`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">putStr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">putStr </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">putStr </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putChar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`print`,children:`Print`}),`
`,n.jsx(t.p,{children:`print = putStrLn . show`}),`
`,n.jsx(t.h2,{id:`action`,children:`Action`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`name <- IO action`}),`: 将 action 绑定至名字上,IO String -> String`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">String</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">putStrLn </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">String</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`在一个`,n.jsx(t.code,{children:`do block`}),`中,最后一个`,n.jsx(t.code,{children:`action`}),`不能绑定任何名字,它会被绑定成为`,n.jsx(t.code,{children:`do block`}),`的结果值.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    foo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">putStrLn </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hello, what&#x27;s your name?&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStrLn </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hey &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;, you rock!&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`return`,children:`Return`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`return 功能`,`:将`,` pure value 包成 I/O actions,不会终止函数/程序`]}),`
`,n.jsxs(t.li,{children:[`return 作用:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`if condition then I/O action else I/O action`}),`
`,n.jsxs(t.li,{children:[`改变`,n.jsx(t.code,{children:`do block形成的I/O action`}),`的结果值: otherIOAction -> return pureValue`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`e.g. return "haha" - String -> IO String`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    line </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">null </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        then </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            putStrLn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reverseWords line</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            main</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reverseWords </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reverseWords </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unwords </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reverse </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">words</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`when`,children:`When`}),`
`,n.jsx(t.p,{children:`Control.Monad.when :: (Applicative f) => Bool -> f () -> f ()`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`when bool表达式 I/O-Action`}),` - 真时返回 Action,假时`,n.jsx(t.code,{children:`return ()`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Control</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getChar</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    when </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        putChar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        main</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`sequence`,children:`Sequence`}),`
`,n.jsxs(t.p,{children:[`sequence :: `,n.jsx(t.code,{children:`[IO a]`}),` -> IO `,n.jsx(t.code,{children:`[a]`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    rs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sequence </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    print </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rs</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`map`,children:`Map`}),`
`,n.jsx(t.p,{children:`mapM, Control.Monad.forM:`}),`
`,n.jsx(t.p,{children:`= sequence . map`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mapM </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ghci</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mapM_ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`control`,children:`Control`}),`
`,n.jsx(t.p,{children:`接受一个 I/O action 并回传一个永远作同一件事的 I/O action`}),`
`,n.jsx(t.p,{children:`以下代码实现了循环结构:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Control</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Monad</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Char</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">forever </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStr </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Give me some input: &quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    l </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getLine</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStrLn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">toUpper l</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`hsetbuffering`,children:`hSetBuffering`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`data BufferMode = NoBuffering | LineBuffering | BlockBuffering (Maybe Int)`}),`
`,n.jsx(t.code,{children:`hSetBuffering :: Handle -> BufferMode -> IO ()`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    withFile </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;something.txt&quot; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ReadMode </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        hSetBuffering </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">BlockBuffering </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2048</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hGetContents handle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        putStr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">contents</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`hflush`,children:`hFlush`}),`
`,n.jsx(t.h2,{id:`command-line`,children:`Command Line`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`System.Environment`}),`
`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`getArgs: `,n.jsx(t.code,{children:`getArgs :: IO [String]`})]}),`
`,n.jsxs(t.li,{children:[`getProgName: `,n.jsx(t.code,{children:`getProgName :: IO String`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Environment</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">List</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    args </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getArgs</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    progName </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getProgName</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    mapM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">putStrLn args</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStrLn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">progName</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Environment</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Directory</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Data</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">List</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dispatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dispatch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ (</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;add&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            , </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;view&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">view</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            , </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;remove&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remove</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            ]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">getArgs</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">Just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lookup command dispatch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    action </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fileName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todoItem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">appendFile </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fileName </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todoItem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">view </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fileName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">readFile fileName</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">todoTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines contents</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        numberedTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zipWith </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n line </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">show </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; - &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) [</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">..</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todoTasks</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    putStr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unlines numberedTasks</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">remove </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IO </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">remove </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fileName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">numberString</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">openFile fileName </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ReadMode</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tempName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tempHandle</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">openTempFile </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;.&quot; &quot;temp&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    contents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hGetContents handle</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">numberString</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        todoTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines contents</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        newTodoItems </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">delete </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todoTasks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!! </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">todoTasks</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    hPutStr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tempHandle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unlines newTodoItems</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    hClose </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    hClose </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tempHandle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    removeFile </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fileName</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    renameFile </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tempName fileName</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lines`,children:`Lines`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`lines :: String -> [String]`}),` - 按换行符将段落切割成句子`]}),`
`,n.jsx(t.h2,{id:`interact`,children:`Interact`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`arguments: String -> String 的函数`}),`
`,n.jsx(t.li,{children:`return: 一个 I/O action`}),`
`,n.jsx(t.li,{children:`function: I/O action 会读取输入，调用提供的函数，然后把函数的结果打印出来`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interact shortLinesOnly</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shortLinesOnly </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shortLinesOnly </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">allLines </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines input</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        shortLines </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">filter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">allLines</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unlines shortLines</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interact </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unlines </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">filter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">respondPalindromes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unlines </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">\\</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">isPalindrome xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;palindrome&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;not a palindrome&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lines</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        where </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isPalindrome </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reverse xs</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};