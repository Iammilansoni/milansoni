import {useEffect,useState,useRef} from "react"
import {Pause,Play} from "lucide-react"
import {useReducedMotion} from "framer-motion"

export function WebGLBackground({progress}:{progress:{value:number}}){
 const canvas=useRef<HTMLCanvasElement>(null), paused=useRef(false)
 const [stopped,stop]=useState(false)
 const [live,setLive]=useState(false)
 const reduce=useReducedMotion()
 useEffect(()=>{
   const el=canvas.current!
   if(reduce || matchMedia("(prefers-reduced-motion:reduce)").matches)return
   let dispose:(()=>void)|undefined
   let cancelled=false
   const fallback=()=>setLive(false)
   const timer=setTimeout(()=>{
    import("./instrument").then(({mountInstrument})=>{
     if(cancelled)return
     dispose=mountInstrument(el,progress,paused)
     setLive(true)
    }).catch(fallback)
   },450)
   el.addEventListener("webglcontextlost",fallback)
   return ()=>{cancelled=true;clearTimeout(timer);dispose?.();delete el.dataset.ready;el.removeEventListener("webglcontextlost",fallback)}
 },[progress,reduce])
 return <figure className="instrument">
   <div className="render">
    <img src="/core.webp" srcSet="/core-small.webp 720w, /core.webp 1384w" sizes="(max-width:760px) 95vw, 54vw" fetchPriority="high" alt="Exploded view of a layered computational core" width="1400" height="1400"/>
    <canvas ref={canvas} aria-hidden="true"/>
   </div>
   <figcaption className="figure-key micro"><span>Fig. 01</span><i/>Computational core
   {live&&!reduce&&<button aria-label={stopped?"Resume motion":"Pause motion"} onClick={()=>{
    paused.current=!paused.current;stop(paused.current);canvas.current?.dispatchEvent(new Event("resume"))
   }}>{stopped?<Play size={12}/>:<Pause size={12}/>}</button>}</figcaption>
 </figure>
}
