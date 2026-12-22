"""Run from .tmp/live after preparing the driver, daemon and SkyBench bundle."""
import glob,json,os,pathlib,subprocess as sp,sys,time
from pathlib import Path
from agent import execute
from standalone import execute_pi
root=Path.cwd()
server=(root/'../../evals/live/server.mjs').resolve()
driver=(root/'CuaDriver.app/Contents/MacOS/cua-driver').resolve()
socket='/tmp/opensky-live-821.sock'
native=sorted(glob.glob(os.path.expanduser('~/.codex/plugins/cache/openai-bundled/unified-computer-use/*/.mcp.json')))[-1]
tasks={'choice':('Choose Mango.','Mango'),'form':('Type Cedar in Project, then click Save.','Cedar'),'route':('Select Madrid, then choose Afternoon in the next view.','Madrid Afternoon')}
model='gpt-6.1-sol'
run=root/sys.argv[1]
run.mkdir()
def run_one(task,arm):
    if '"CGSSessionScreenIsLocked"=Yes' in sp.check_output(["ioreg", "-n", "Root", "-d1"], text=True):
        raise RuntimeError("Unlock the macOS desktop before running SkyBench")
    name=task+'-'+arm
    receipt=run/(name+'.txt')
    trace=run/(name+'.trace')
    app=sp.Popen(['SkyBench.app/Contents/MacOS/SkyBench',task,str(receipt)])
    try:
        time.sleep(.65)
        win,=json.loads(sp.check_output([driver,'--socket',socket,'call','list_windows','{"app":"SkyBench"}']))['windows']
        assert win['pid']==app.pid
        env=dict(ARM=arm,TRACE=str(trace),NATIVE=native,SOCKET=socket,DRIVER=str(driver),FIX_PID=str(app.pid),FIX_WINDOW=str(win['window_id']))
        j=json.dumps
        config='mcp_servers={desktop={command="node",args=['+j(str(server))+'],required=true,env={'+','.join(k+'='+j(v) for k,v in env.items())+'}}}'
        prompt='Use only the desktop MCP tools. Only operate the already open SkyBench test app. '+tasks[task][0]+' Verify the Submitted status in the UI, then reply only with the submitted value. Use text accessibility observations only, no screenshots. For JS use only direct awaited calls on cua and app, with simple literals and variable declarations. No shell, network, other apps or files.'
        if arm in ('pi','standalone'):
            prompt=prompt.replace('For JS use only direct awaited calls on cua and app, with simple literals and variable declarations.', 'Use Pi code mode with only the opensky MCP tools.')
        hint = arm == 'standalone' and os.getenv("SKYBENCH_BATCH_HINT") == "1"
        if hint:
            prompt += (" Combine known actions and the next observe in one code-mode call. "
                       "Check isError after each call and stop on failure. "
                       "Refresh before another click. Return only structuredContent.state from reads.")
        start=time.monotonic()
        with (run/(name+'.jsonl')).open('w') as out,(run/(name+'.err')).open('w') as err:
            if arm == 'standalone':
                rc,final,usages,count=execute_pi(server,env,model,prompt,out,err)
            else:
                rc,final,usages=execute(config,model,prompt,out,err)
        elapsed=time.monotonic()-start
        logs=[json.loads(x) for x in trace.read_text().splitlines()] if trace.exists() else []
        actual=receipt.read_text() if receipt.exists() else ''
        calls=[l for l in logs if 'call' in l]
        row=dict(task=task,arm=arm,success=actual==tasks[task][1],actual=actual,answer=final[:180],wall_s=round(elapsed,3),calls=count if arm=='standalone' else len(calls),usage=usages[-1]["total"] if usages else None,turns=len(usages),rc=rc,errors=sum(bool(l.get('error')) for l in logs))
        row['model']=model
        if arm=='standalone':
            row.pop('errors')
            row['batch_hint']=hint
        print(json.dumps(row),flush=True)
        with (run/'results.jsonl').open('a') as f:f.write(json.dumps(row)+'\n')
    finally:
        app.terminate()
        app.wait(timeout=5)
arms=['sky','raw','native']
if any(a.endswith('-pi') for a in sys.argv[2:]): arms.append('pi')
if any(a.endswith('-standalone') for a in sys.argv[2:]): arms.append('standalone')
for i,t in enumerate(tasks):
    for a in arms[i:]+arms[:i]:
        if len(sys.argv)==2 or t+'-'+a in sys.argv[2:]:run_one(t,a)
