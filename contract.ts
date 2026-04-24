import z from "zod"
import {oc, type InferContractRouterInputs, type InferContractRouterOutputs} from "@orpc/contract";

export const PlanetId = z.number().int().min(1).brand<"PlanetId", "inout">()
export type PlanetId = z.infer<typeof PlanetId>

export const PlanetSchema = z.object({
    id: PlanetId,
    name: z.string(),
    date: z.custom<Temporal.PlainDateTime>(files => files instanceof Temporal.PlainDateTime)
})

export const listPlanetContract = oc
    .output(z.array(PlanetSchema))

export const findPlanetContract = oc
    .input(PlanetSchema.pick({ id: true }))
    .output(PlanetSchema)

export const createPlanetContract = oc
    .input(PlanetSchema.omit({ id: true }))
    .output(PlanetSchema)

export const contract = {
    planet: {
        list: listPlanetContract,
        find: findPlanetContract,
        create: createPlanetContract,
    },
}

export type Inputs = InferContractRouterInputs<typeof contract>
export type Outputs = InferContractRouterOutputs<typeof contract>