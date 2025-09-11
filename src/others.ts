import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function doDBQuery() {
    // const insertUsers = await prisma.user.createMany({
    //     data: [
    //         {
    //             name: "Tom",
    //             email: "tom@gmail.com",
    //         },
    //         {
    //             name: "Cruise",
    //             email: "cruise@gmail.com",
    //         },
    //         {
    //             name: "hanks",
    //             email: "hanks@gmail.com",
    //         },
    //         {
    //             name: "brady",
    //             email: "brady@gmail.com",
    //         },
    //         {
    //             name: "johnny",
    //             email: "johnny@gmail.com",
    //         },
    //     ],
    // });
    // console.log(insertUsers);

    const allUsers = await prisma.user.findMany({
        where: { email: { contains: ".com", mode: "insensitive" } },
        orderBy: { name: "desc" },
    });
    console.log(allUsers);
}

doDBQuery();
