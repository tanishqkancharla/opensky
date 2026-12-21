"""Ephemeral Codex thread. Record per-model-step usage and approve scoped fixture calls only."""
import json,subprocess as sp,signal,time
def execute(config,model,prompt,out,err):
    args=['codex','app-server']
    for c in [config,'features.plugins=false','features.apps=false','features.shell_tool=false','features.multi_agent=false','web_search="disabled"','model_reasoning_effort="low"']:
        args+=['-c',c]
    cwd='/tmp/opensky-live-821-work'
    server=sp.Popen(args,cwd=cwd,stdin=sp.PIPE,stdout=sp.PIPE,stderr=err,text=True)
    def send(**kw):
        server.stdin.write(json.dumps(kw)+'\n')
        server.stdin.flush()
    def timeout(*_):raise TimeoutError()
    signal.signal(signal.SIGALRM,timeout)
    signal.alarm(120)
    try:
        send(id=1,method='initialize',params=dict(clientInfo=dict(name='opensky_bench',version='1.0'),capabilities=dict(experimentalApi=True)))
        active={}
        usage=[]
        answer=''
        thread=None
        for line in server.stdout:
            m=json.loads(line)
            kind=m.get('method')
            p=m.get('params',{})
            mid=m.get('id')
            if kind in ['thread/tokenUsage/updated','item/started','item/completed','turn/completed','error','mcpServer/elicitation/request'] or 'error' in m:
                out.write(line);out.flush()
            if mid is not None and not kind:
                if 'error' in m:raise RuntimeError(m['error'])
                if mid==1:
                    send(method='initialized',params={})
                    send(id=2,method='thread/start',params=dict(cwd=cwd,ephemeral=True,model=model,approvalPolicy='on-request',sandbox='read-only',developerInstructions='Only use the desktop MCP server on the SkyBench fixture. No other tools.'))
                elif mid==2:
                    thread=m['result']['thread']['id']
                    assert m['result']['model']==model
                    send(id=3,method='turn/start',params=dict(threadId=thread,input=[dict(type='text',text=prompt)],effort='low'))
            elif kind=='mcpServer/elicitation/request':
                meta=p.get('_meta',{})
                tool=meta.get('tool_name')
                schema=p.get('requestedSchema',{})
                allow=(p.get('serverName')=='desktop' and p.get('threadId')==thread and p.get('mode')=='form'
                    and meta.get('codex_approval_kind')=='mcp_tool_call' and not schema.get('properties') and not schema.get('required')
                    and any(c['server']=='desktop' and c['tool']==tool and c['arguments']==meta.get('tool_params') for c in active.values()))
                if (p.get('serverName')=='desktop' and p.get('threadId')==thread and p.get('mode')=='form'
                    and not schema.get('properties') and not schema.get('required') and meta.get('riskLevel')=='low'
                    and meta.get('connector_id')=='computer-use' and meta.get('tool_params')=={'app':'local.opensky.SkyBench'}
                    and any(c['server']=='desktop' and c['tool']=='js' for c in active.values())):
                    allow=True
                send(id=mid,result=dict(action='accept' if allow else 'decline',content={} if allow else None))
            elif mid is not None:
                send(id=mid,error={'code':-32601,'message':'Outside fixture scope'})
            elif kind=='item/started' and p['item']['type']=='mcpToolCall':
                active[p['item']['id']]=p['item']
            elif kind=='item/completed':
                item=p['item']
                active.pop(item['id'],None)
                if item['type']=='agentMessage':answer=item['text']
            elif kind=='thread/tokenUsage/updated':usage.append(p['tokenUsage'])
            elif kind=='model/rerouted':raise RuntimeError('model changed')
            elif kind=='turn/completed':
                return p['turn']['status'],answer,usage
        raise RuntimeError('lost Codex server')
    finally:
        signal.alarm(0)
        server.stdin.close()
        try:server.wait(timeout=3)
        except sp.TimeoutExpired:server.terminate();server.wait(timeout=5)
