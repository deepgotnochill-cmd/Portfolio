declare module '@display' {export const display:{variable:string}; export const siteFonts:string}
declare module 'lenis' {
 export default class Lenis {
  constructor(options:{lerp:number,autoRaf:boolean,anchors:{offset:number},prevent:(node:HTMLElement)=>boolean})
  raf(time:number):void
  destroy():void
 }
}