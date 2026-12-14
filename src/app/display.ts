import {Anton,Instrument_Serif,Inter,JetBrains_Mono} from 'next/font/google'
export const display=Instrument_Serif({subsets:['latin'],style:['normal','italic'],weight:'400',variable:'--instrument',display:'swap'})


const poster=Anton({subsets:['latin'],weight:'400',variable:'--anton',display:'swap'})
const body=Inter({subsets:['latin'],variable:'--inter'})
const labels=JetBrains_Mono({subsets:['latin'],variable:'--jet'})
export const archiveFonts=[poster.variable,body.variable,labels.variable].join(' ')
