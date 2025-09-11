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

    const users = await prisma.user.findMany({})
    console.log(users);

    // const updated = await prisma.user.updateManyAndReturn({where: {id: {gt: 2}}, data: {profilePhoto: null}});

    // console.log(updated);

    const deleted = await prisma.user.deleteMany({where:{id: {gt: 3}}});
    console.log(deleted);
}

main();
