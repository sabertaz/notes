import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Kubernetes`,tags:[`Programming`,`DevOps`,`Container`,`Kubernetes`]};function i(e){return t()?`## Installation [#installation]

\`\`\`bash
# 查看帮助
kubectl --help

# 查看API版本
kubectl api-versions

# 查看集群信息
kubectl cluster-info
\`\`\`

## Create [#create]

\`\`\`bash
# 创建并运行一个指定的镜像
kubectl run NAME --image=image [params...]
# e.g. 创建并运行一个名字为nginx的Pod
kubectl run nginx --image=nginx

# 根据YAML配置文件或者标准输入创建资源
kubectl create RESOURCE
# e.g.
# 根据nginx.yaml配置文件创建资源
kubectl create -f nginx.yaml
# 根据URL创建资源
kubectl create -f https://k8s.io/examples/application/deployment.yaml
# 根据目录下的所有配置文件创建资源
kubectl create -f ./dir

# 通过文件名或标准输入配置资源
kubectl apply -f (-k DIRECTORY | -f FILENAME | stdin)
# e.g.
# 根据nginx.yaml配置文件创建资源
kubectl apply -f nginx.yaml
\`\`\`

## Get [#get]

\`\`\`bash
# 查看集群中某一类型的资源
kubectl get RESOURCE
# 其中，RESOURCE可以是以下类型：
kubectl get pods / po         # 查看Pod
kubectl get svc               # 查看Service
kubectl get deploy            # 查看Deployment
kubectl get rs                # 查看ReplicaSet
kubectl get cm                # 查看ConfigMap
kubectl get secret            # 查看Secret
kubectl get ing               # 查看Ingress
kubectl get pv                # 查看PersistentVolume
kubectl get pvc               # 查看PersistentVolumeClaim
kubectl get ns                # 查看Namespace
kubectl get node              # 查看Node
kubectl get all               # 查看所有资源

# 后面还可以加上 -o wide 参数来查看更多信息
kubectl get pods -o wide

# 查看某一类型资源的详细信息
kubectl describe RESOURCE NAME
# e.g. 查看名字为nginx的Pod的详细信息
kubectl describe pod nginx
\`\`\`

## Update [#update]

\`\`\`bash
# 更新某个资源的标签
kubectl label RESOURCE NAME KEY_1=VALUE_1 ... KEY_N=VALUE_N
# e.g. 更新名字为nginx的Pod的标签
kubectl label pod nginx app=nginx

# 设置某个资源的副本数
kubectl scale --replicas=COUNT RESOURCE NAME
# e.g. 设置名字为nginx的Deployment的副本数为3
kubectl scale --replicas=3 deployment/nginx

# 根据配置文件或者标准输入替换某个资源
kubectl replace -f FILENAME
# e.g. 根据nginx.yaml配置文件替换名字为nginx的Deployment
kubectl replace -f nginx.yaml
\`\`\`

## Delete [#delete]

\`\`\`bash
# 删除某个资源
kubectl delete RESOURCE NAME
# e.g. 删除名字为nginx的Pod
kubectl delete pod nginx

# 删除某个资源的所有实例
kubectl delete RESOURCE --all
# e.g. 删除所有Pod
kubectl delete pod --all

# 根据YAML配置文件删除资源
kubectl delete -f FILENAME
# e.g. 根据nginx.yaml配置文件删除资源
kubectl delete -f nginx.yaml
\`\`\`

## Log [#log]

\`\`\`bash
# 进入某个Pod的容器中
kubectl exec [-it] POD [-c CONTAINER] -- COMMAND [args...]
# e.g. 进入名字为nginx的Pod的容器中，并执行/bin/bash命令
kubectl exec -it nginx -- /bin/bash

# 查看某个Pod的日志
kubectl logs [-f] [-p] [-c CONTAINER] POD [-n NAMESPACE]
# e.g. 查看名字为nginx的Pod的日志
kubectl logs nginx

# 将某个Pod的端口转发到本地
kubectl port-forward POD [LOCAL_PORT:]REMOTE_PORT [...[LOCAL_PORT_N:]REMOTE_PORT_N]
# e.g. 将名字为nginx的Pod的80端口转发到本地的8080端口
kubectl port-forward nginx 8080:80

# 连接到现有的某个Pod（将某个Pod的标准输入输出转发到本地）
kubectl attach POD -c CONTAINER
# e.g. 将名字为nginx的Pod的标准输入输出转发到本地
kubectl attach nginx

# 运行某个Pod的命令
kubectl run NAME --image=image -- COMMAND [args...]
# e.g. 运行名字为nginx的Pod
kubectl run nginx --image=nginx -- /bin/bash
\`\`\`

## Dashboard [#dashboard]

\`\`\`bash
# 在master节点上安装portainer，并将其暴露在NodePort 30777上
kubectl apply -n portainer -f https://downloads.portainer.io/ce2-19/portainer.yaml
\`\`\`
`:null}var a=e=>[{content:`Installation`,id:`installation`},{content:`Create`,id:`create`},{content:`Get`,id:`get`},{content:`Update`,id:`update`},{content:`Delete`,id:`delete`},{content:`Log`,id:`log`},{content:`Dashboard`,id:`dashboard`}],o=e=>[{depth:2,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:2,url:`#create`,title:n.jsx(n.Fragment,{children:`Create`})},{depth:2,url:`#get`,title:n.jsx(n.Fragment,{children:`Get`})},{depth:2,url:`#update`,title:n.jsx(n.Fragment,{children:`Update`})},{depth:2,url:`#delete`,title:n.jsx(n.Fragment,{children:`Delete`})},{depth:2,url:`#log`,title:n.jsx(n.Fragment,{children:`Log`})},{depth:2,url:`#dashboard`,title:n.jsx(n.Fragment,{children:`Dashboard`})}];function s(e){let t={code:`code`,h2:`h2`,pre:`pre`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看帮助</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--help</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看API版本</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">api-versions</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看集群信息</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cluster-info</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`create`,children:`Create`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 创建并运行一个指定的镜像</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run NAME --image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">image </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">params...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 创建并运行一个名字为nginx的Pod</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run nginx --image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据YAML配置文件或者标准输入创建资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create RESOURCE</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据nginx.yaml配置文件创建资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create -f nginx.yaml</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据URL创建资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create -f https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//k8s.io/examples/application/deployment.yaml</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据目录下的所有配置文件创建资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create -f ./dir</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 通过文件名或标准输入配置资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-k DIRECTORY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">-f </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FILENAME </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stdin</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据nginx.yaml配置文件创建资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -f nginx.yaml</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`get`,children:`Get`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看集群中某一类型的资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get RESOURCE</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 其中，RESOURCE可以是以下类型：</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get pods </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">po         </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Pod</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get svc               </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get deploy            </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Deployment</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get rs                </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看ReplicaSet</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get cm                </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看ConfigMap</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get secret            </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Secret</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get ing               </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Ingress</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get pv                </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看PersistentVolume</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get pvc               </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看PersistentVolumeClaim</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get ns                </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Namespace</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get node              </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看Node</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get all               </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看所有资源</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 后面还可以加上 -o wide 参数来查看更多信息</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get pods -o wide</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看某一类型资源的详细信息</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">describe RESOURCE NAME</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 查看名字为nginx的Pod的详细信息</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">describe pod nginx</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`update`,children:`Update`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 更新某个资源的标签</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label RESOURCE NAME KEY_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">VALUE_1 ... KEY_N</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">VALUE_N</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 更新名字为nginx的Pod的标签</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label pod nginx app</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 设置某个资源的副本数</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">scale --replicas</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">COUNT RESOURCE NAME</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 设置名字为nginx的Deployment的副本数为3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">scale --replicas</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">deployment/nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据配置文件或者标准输入替换某个资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">replace -f FILENAME</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 根据nginx.yaml配置文件替换名字为nginx的Deployment</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">replace -f nginx.yaml</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`delete`,children:`Delete`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 删除某个资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete RESOURCE NAME</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 删除名字为nginx的Pod</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete pod nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 删除某个资源的所有实例</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete RESOURCE --all</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 删除所有Pod</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete pod --all</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 根据YAML配置文件删除资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete -f FILENAME</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 根据nginx.yaml配置文件删除资源</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delete -f nginx.yaml</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`log`,children:`Log`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 进入某个Pod的容器中</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exec </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-it</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">POD </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c CONTAINER</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- COMMAND </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 进入名字为nginx的Pod的容器中，并执行/bin/bash命令</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exec -it nginx -- /bin/bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看某个Pod的日志</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">logs </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c CONTAINER</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">POD </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n NAMESPACE</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 查看名字为nginx的Pod的日志</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">logs nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 将某个Pod的端口转发到本地</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">port-forward POD </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LOCAL_PORT</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">REMOTE_PORT </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LOCAL_PORT_N</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">REMOTE_PORT_N</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 将名字为nginx的Pod的80端口转发到本地的8080端口</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">port-forward nginx </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8080</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 连接到现有的某个Pod（将某个Pod的标准输入输出转发到本地）</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">attach POD -c CONTAINER</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 将名字为nginx的Pod的标准输入输出转发到本地</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">attach nginx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 运行某个Pod的命令</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run NAME --image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">image -- COMMAND </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># e.g. 运行名字为nginx的Pod</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run nginx --image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nginx -- /bin/bash</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dashboard`,children:`Dashboard`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 在master节点上安装portainer，并将其暴露在NodePort 30777上</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">kubectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -n portainer -f https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//downloads.portainer.io/ce2-19/portainer.yaml</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};