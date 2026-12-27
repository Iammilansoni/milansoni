import {gsap} from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

export function choreograph(page:HTMLElement,progress:{value:number}){
 gsap.registerPlugin(ScrollTrigger)
 const media=gsap.matchMedia()
 media.add("(prefers-reduced-motion: no-preference)",()=>{
  const small=matchMedia("(max-width: 760px)").matches
  const select=gsap.utils.selector(page)
  const hero=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:page,start:"top top",end:()=>"+="+innerHeight,scrub:true}})
  hero.to(progress,{value:1},0).to(select(".render"),{yPercent:small?9:38,xPercent:small?3:11,scale:.84,opacity:.26},0)
  const lines=select(".type-break div")
  const lean=gsap.quickTo(lines,"skewX",{duration:.34,ease:"power2.out"})
  const reset=gsap.delayedCall(.12,()=>lean(0)).pause()
  const travel=small?19:43
  gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:select(".type-break")[0],start:"top bottom",end:"bottom top",scrub:true,onUpdate:self=>{
   if(!small){lean(gsap.utils.clamp(-3,3,self.getVelocity()/700));reset.restart(true)}
  }}}).fromTo(lines[0],{x:-(travel+3)+"vw"},{x:"-3vw"},0)
  .fromTo(lines[1],{x:"-5vw"},{x:-(travel+5)+"vw"},0)
 },page)
 return ()=>media.revert()
}
