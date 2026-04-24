import { implement } from '@orpc/server'
import {contract, PlanetId} from "./contract.js"

const os = implement(contract)

const router = os.router({ // <-- Essential for full contract enforcement
    planet: {
        list: os.planet.list.handler(({}) =>{
            return [
                {
                    id: 1 as PlanetId,
                    name: "mercury",
                    date: Temporal.Now.plainDateTimeISO()
                },
                {
                    id: 3 as PlanetId,
                    name: "venus",
                    date: Temporal.Now.plainDateTimeISO()
                }
            ]
        }),
        find: os.planet.find.handler(({input}) =>{
            console.log(input.id)
            const planetId = input.id
            return {
                id: planetId,
                name: "earth",
                date: Temporal.Now.plainDateTimeISO()
            }
        }),
        create: os.planet.create.handler(({input}) =>{
            console.log(input)
            return {
                id: 9 as PlanetId,
                name: "pluto",
                date: Temporal.Now.plainDateTimeISO()
            }
        }),
    },
})