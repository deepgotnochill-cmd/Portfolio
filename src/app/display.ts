import {Anton,Instrument_Serif,Inter,JetBrains_Mono} from 'next/font/google'
export const display=Instrument_Serif({subsets:['latin'],style:['normal','italic'],weight:'400',variable:'--instrument',display:'swap'})

export const sans=Inter({subsets:['latin'],variable:'--sans',display:'swap'})
export const mono=JetBrains_Mono({subsets:['latin'],variable:'--mono',display:'swap'})
const poster=Anton({subsets:['latin'],weight:'400',variable:'--anton',display:'swap'})
const body=Inter({subsets:['latin'],variable:'--inter',display:'swap'})
const labels=JetBrains_Mono({subsets:['latin'],variable:'--jet',display:'swap'})
export const archiveFonts=[poster.variable,body.variable,labels.variable,sans.variable,mono.variable].join(' ')
