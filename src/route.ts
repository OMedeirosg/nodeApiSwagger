
import z, { email } from "zod";
import { FastifyTypedInstance } from "./types";
import { randomUUID } from "node:crypto";


interface Users {
    id: string;
    name: string;
    lastName: string;
    email: string;
}

const users: Users[] = []

export async function routes(app: FastifyTypedInstance) {
    app.get("/users", {
        schema: {
            description: "List a user",
            tags: ["users"],
            response: {
                200: z.array(z.object({
                    id: z.string(),
                    name: z.string(),
                    lastName: z.string(),
                    email: email(),
                }))
            }
        }
    }, () => {
        return users
    })



    app.post("/users", {
        schema: {
            description: "Create a user",
            tags: ["users"],
            summary: "Create a user",
            body: z.object({
                name: z.string(),
                lastName: z.string(),
                email: email(),
            }),
            response: {
                201: z.string().describe("User created with success"),
            }
        }
    }, async (request, reply) => {
        const { name, lastName, email } = request.body

        users.push({
            id: randomUUID(),
            name,
            lastName,
            email
        })


        return reply.status(201).send()
    }
    )
}