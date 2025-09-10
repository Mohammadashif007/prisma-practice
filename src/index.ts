import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
    // const result = await prisma.user.create({
    //     data: {
    //         name: "doe",
    //         email: "doe@gamil.com",
    //     },
    // });
    // console.log(result);

    // const users = await prisma.user.findUniqueOrThrow({where: {id: 4}})
    // console.log(users);

    const updateuser = await prisma.user.update({
        where: { id: 2 },
        data: { name: "Wafi", email: "wafi@gamil.com" },
    });
    console.log(updateuser);
}

main();
